// src/screens/UserDetailScreen.tsx

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
} from 'react-native';

const UserDetailScreen = ({ route }: any) => {


    const { user } = route.params;

    return (
        <ScrollView
            contentContainerStyle={styles.container}>
            <View style={{ alignSelf: "center", height: 200, width: 200, borderRadius: 100, backgroundColor: "lightgrey", padding: 4, marginVertical: 8 }}>
                <Image
                    style={{ height: '100%', width: "100%", borderRadius: 200 }}
                    source={{ uri: "https://api.dicebear.com/7.x/notionists/png?seed=John" }}
                />
            </View>
            <View style={styles.card}>
                <Text style={styles.text}>
                    Username
                </Text>

                <Text style={styles.value}>
                    {user.username}
                </Text>
            </View>
            <View style={styles.card}>
                <Text style={styles.text}>
                    Name
                </Text>

                <Text style={styles.value}>
                    {user.name}

                </Text>
            </View>
            <View style={styles.card}>
                <Text style={styles.text}>
                    Email
                </Text>

                <Text style={styles.value}>
                    {user.email}
                </Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.text}>
                    Phone
                </Text>

                <Text style={styles.value}>
                    {user.phone}
                </Text>
            </View>
            <View style={styles.card}>
                <Text style={styles.text}>
                    Address
                </Text>

                <Text style={styles.value}>
                    {user.address.street}
                </Text>

                <Text style={styles.value}>
                    {user.address.suite}
                </Text>

                <Text style={styles.value}>
                    {user.address.city}
                </Text>

                <Text style={styles.value}>
                    {user.address.zipcode}
                </Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.text}>
                    Company
                </Text>

                <Text style={styles.value}>
                    {user.company.name}
                </Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.text}>
                    Website
                </Text>

                <Text style={styles.value}>
                    {user.website}
                </Text>
            </View>
        </ScrollView>
    );
};

export default UserDetailScreen;


const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        backgroundColor: '#f5f5f5',
        flexGrow: 1,
    },

    card: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 10,
        marginBottom: 14,
        elevation: 3,
    },

    text: {
        fontSize: 14,
        fontWeight: '700',
        marginBottom: 8,
        color: '#5b4d4d',
    },

    value: {
        fontSize: 16,
        marginBottom: 4,
        color: '#000',
    },
});