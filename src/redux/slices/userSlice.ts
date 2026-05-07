import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import ApiRequest from '../../api/ApiRequest';



export const fetchUsers = createAsyncThunk('fetchUsers', async (page = 1, { rejectWithValue }) => {
    try {
        const response = await ApiRequest.get(
            `/users?_page=${page}&_limit=5`,
        );
        return {
            users: response.data,
            page,
        };
    }
    catch (error: any) {
        return rejectWithValue(error.response.data)
    }
})

const initialState = {
    users: [],
    loading: false,
    error: null,
    page: 1,
    refreshing: false,
};

const userSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        setRefresing: state => {
            state.refreshing = true
        },
        setError: (state, action) => {
            state.error = action.payload
        },
        resetUsers: state => {
            state.users = []
            state.page = 1
        }

    },
    extraReducers: builder => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                const { users, page } = action.payload;

                state.loading = false;
                state.refreshing = false;
                if (page === 1) {
                    state.users = users;
                }
                else {
                    state.users = [
                        ...state.users,
                        ...users,
                    ];
                }
                state.page = page;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.error = action.payload
                state.loading = false
            }
            )

    }
})

export const { setError, setRefresing, resetUsers } = userSlice.actions
export default userSlice.reducer;