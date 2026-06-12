import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { Text, FAB, Searchbar, Card, Avatar, ActivityIndicator, useTheme } from 'react-native-paper';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { databaseService } from '../services/databaseService';
import { Customer } from '../types/types';

export default function CustomersScreen() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigation = useNavigation<any>();
    const theme = useTheme();

    const loadCustomers = async () => {
        try {
            const data = await databaseService.getCustomers();
            setCustomers(data);
            setFilteredCustomers(data);
        } catch (error) {
            console.error('Failed to load customers:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadCustomers();
        }, [])
    );

    const onRefresh = () => {
        setRefreshing(true);
        loadCustomers();
    };

    const onChangeSearch = (query: string) => {
        setSearchQuery(query);
        if (!query) {
            setFilteredCustomers(customers);
            return;
        }
        const lower = query.toLowerCase();
        const filtered = customers.filter(
            (c) =>
                c.name.toLowerCase().includes(lower) ||
                c.phone.includes(lower)
        );
        setFilteredCustomers(filtered);
    };

    const renderItem = ({ item }: { item: Customer }) => (
        <Card
            style={styles.card}
            onPress={() => navigation.navigate('CustomerDetail', { customerId: item.id })}
        >
            <Card.Title
                title={item.name}
                subtitle={item.phone}
                left={(props) => (
                    <Avatar.Text
                        {...props}
                        label={item.name.substring(0, 1).toUpperCase()}
                        style={{ backgroundColor: theme.colors.primary }}
                        color={theme.colors.onPrimary}
                    />
                )}
            />
        </Card>
    );

    if (loading && !refreshing) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Searchbar
                placeholder="Search customers"
                onChangeText={onChangeSearch}
                value={searchQuery}
                style={styles.searchBar}
            />
            <FlatList
                data={filteredCustomers}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.list}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No customers found</Text>
                    </View>
                }
            />
            <FAB
                icon="plus"
                style={[styles.fab, { backgroundColor: theme.colors.primary }]}
                color={theme.colors.onPrimary}
                onPress={() => navigation.navigate('AddCustomer')}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchBar: {
        margin: 16,
        elevation: 2,
    },
    list: {
        paddingHorizontal: 16,
        paddingBottom: 80,
    },
    card: {
        marginBottom: 12,
        elevation: 2,
    },
    fab: {
        position: 'absolute',
        margin: 16,
        right: 0,
        bottom: 0,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 50
    },
    emptyText: {
        fontSize: 16,
        color: 'gray'
    }
});
