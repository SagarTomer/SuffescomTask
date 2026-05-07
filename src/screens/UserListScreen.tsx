// src/screens/UserListScreen.tsx

import React, { useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
    TouchableOpacity,
    StyleSheet,
    Image,
} from 'react-native';

import { useDispatch, useSelector } from 'react-redux';

import { fetchUsers, resetUsers } from "../redux/slices/userSlice"

const UserListScreen = ({ navigation }: any) => {


    const dispatch = useDispatch();

    const {
        users,
        loading,
        error,
        page,
        refreshing,
    } = useSelector((state: any) => state.users);


    useEffect(() => {
        dispatch(fetchUsers(1));
    }, []);


    const handleLoadMore = () => {
        if (
            loading ||
            refreshing
        ) {
            return;
        }

        dispatch(fetchUsers(page + 1));
    };


    const handleRefresh = () => {
        dispatch(resetUsers());
        dispatch(fetchUsers(1));
    };

    const renderItem = ({ item }: any) => {
        return (
            <TouchableOpacity
                style={styles.card}
                onPress={() =>
                    navigation.navigate('UserDetail', {
                        user: item,
                    })
                }>

                <View style={styles.ImageContainer}>
                    <Image
                        source={{ uri: "https://api.dicebear.com/7.x/notionists/png?seed=John" }}
                        style={styles.Image}
                    />
                </View>
                <View style={styles.TextContainer}>
                    <View style={styles.PlaceholderContainer}>

                        <Text numberOfLines={1} style={styles.name}>
                            Name :-
                        </Text>

                        <Text numberOfLines={1} style={styles.name}>
                            {item.name}
                        </Text>
                    </View>
                    <View style={styles.PlaceholderContainer}>

                        <Text style={styles.text}>
                            E-Mail :-
                        </Text>
                        <Text numberOfLines={1} style={styles.text}>
                            {item.email}
                        </Text>
                    </View>
                    <View style={styles.PlaceholderContainer}>

                        <Text style={styles.text}>
                            Phone :-
                        </Text>
                        <Text numberOfLines={1} style={styles.text}>
                            {item.phone}
                        </Text>
                    </View>

                    <View style={styles.PlaceholderContainer}>

                        <Text style={styles.text}>
                            Website :-
                        </Text>
                        <Text numberOfLines={1} style={styles.text}>
                            {item.website}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };



    if (loading && users.length === 0) {
        return (
            [1, 2, 4].map(() => (
                <View style={styles.skeleton} />
            ))
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={users}
                keyExtractor={item =>
                    item.id.toString()
                }
                renderItem={renderItem}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.3}
                refreshing={refreshing}
                onRefresh={handleRefresh}
                contentContainerStyle={{
                    padding: 16,
                }}
                ListEmptyComponent={
                    !loading ? (
                        <View style={styles.emptyContainer}>
                            <Text>
                                {error
                                    ? "Oops, There is an issue by our Side"
                                    : 'No users found'}
                            </Text>
                        </View>
                    ) : null
                }

            />
        </View>
    );
};

export default UserListScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    skeleton: {
        height: 200,
        backgroundColor: "lightgrey",
        margin: 16,
        borderRadius: 12
    },

    card: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 10,
        marginBottom: 12,
        elevation: 3,
        height: 200,
        flexDirection: "row"

    },

    name: {
        fontSize: 18,
        fontWeight: '600',
        color: '#000',
        maxWidth:'60%'
    },

    text: {
        marginTop: 6,
        color: 'gray',
        fontSize: 14,
        maxWidth: '70%'
    },
    Image: {
        height: "100%",
        width: '100%'
    },
    ImageContainer: {
        height: "100%",
        width: 150,
        backgroundColor: "lightgrey",
        borderRadius: 12,
        padding: 2
    },
    TextContainer: {
        gap: 8,
        marginLeft: 8,
        // backgroundColor: "green"
    },
    PlaceholderContainer: {
        flexDirection: "row",
        gap: 4
    },
    emptyContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center"
    }
});