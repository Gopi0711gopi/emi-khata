import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, Button, Divider, ActivityIndicator, useTheme, List, Chip } from 'react-native-paper';
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import { databaseService } from '../services/databaseService';
import { Customer, Loan } from '../types/types';

export default function CustomerDetailScreen() {
    const [customer, setCustomer] = useState<Customer | null>(null);
    const [loans, setLoans] = useState<Loan[]>([]);
    const [loading, setLoading] = useState(true);

    const route = useRoute<any>();
    const navigation = useNavigation<any>();
    const theme = useTheme();

    const { customerId } = route.params;

    const loadData = async () => {
        try {
            setLoading(true);
            const cust = await databaseService.getCustomer(customerId);
            const custLoans = await databaseService.getCustomerLoans(customerId);

            setCustomer(cust);
            setLoans(custLoans);
        } catch (error) {
            console.error('Error loading customer details:', error);
            Alert.alert('Error', 'Failed to load details');
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            loadData();
        }, [customerId])
    );

    if (loading) {
        return <View style={styles.center}><ActivityIndicator size="large" /></View>;
    }

    if (!customer) {
        return <View style={styles.center}><Text>Customer not found</Text></View>;
    }

    const activeLoan = loans.find(l => l.status === 'active');

    return (
        <ScrollView style={styles.container}>
            <Card style={styles.card}>
                <Card.Title
                    title={customer.name}
                    subtitle={customer.phone}
                    left={(props) => <List.Icon {...props} icon="account" />}
                />
                <Card.Content>
                    {!!customer.address && <Text style={styles.address}>Address: {customer.address}</Text>}
                    <Text style={styles.date}>Joined: {new Date(customer.created_at).toDateString()}</Text>
                </Card.Content>
            </Card>

            <Text style={styles.sectionTitle}>Loans</Text>

            {loans.map((loan) => {
                const paidAmount = loan.paid_installments * loan.emi_amount;
                const pendingAmount = loan.amount - paidAmount;
                const progress = loan.paid_installments / loan.total_installments;

                return (
                    <Card key={loan.id} style={styles.loanCard}>
                        <Card.Content>
                            <View style={styles.loanHeader}>
                                <Text style={styles.loanAmount}>₹{loan.amount.toLocaleString()}</Text>
                                <Chip mode="flat" textStyle={{ color: 'white' }} style={{ backgroundColor: loan.status === 'active' ? theme.colors.primary : 'gray' }}>
                                    {loan.status.toUpperCase()}
                                </Chip>
                            </View>

                            <Divider style={styles.divider} />

                            <View style={styles.statRow}>
                                <View>
                                    <Text style={styles.label}>EMI Amount</Text>
                                    <Text style={styles.value}>₹{loan.emi_amount}</Text>
                                </View>
                                <View>
                                    <Text style={styles.label}>Installments</Text>
                                    <Text style={styles.value}>{loan.paid_installments} / {loan.total_installments}</Text>
                                </View>
                            </View>

                            <View style={styles.statRow}>
                                <View>
                                    <Text style={styles.label}>Paid Amount</Text>
                                    <Text style={[styles.value, { color: 'green' }]}>₹{paidAmount.toLocaleString()}</Text>
                                </View>
                                <View>
                                    <Text style={styles.label}>Pending</Text>
                                    <Text style={[styles.value, { color: 'orange' }]}>₹{pendingAmount.toLocaleString()}</Text>
                                </View>
                            </View>

                        </Card.Content>
                        {loan.status === 'active' && (
                            <Card.Actions>
                                <Button
                                    mode="contained"
                                    onPress={() => navigation.navigate('EMIPayment', { loanId: loan.id, customerName: customer.name })}
                                >
                                    Pay EMI
                                </Button>
                            </Card.Actions>
                        )}
                    </Card>
                );
            })}

            {loans.length === 0 && (
                <Text style={styles.emptyText}>No loans records found.</Text>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 16,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        marginBottom: 20,
        elevation: 2,
    },
    address: {
        marginBottom: 4,
        color: '#555'
    },
    date: {
        color: '#777',
        fontSize: 12
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        marginLeft: 4
    },
    loanCard: {
        marginBottom: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#2196F3', // Primary color
    },
    loanHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8
    },
    loanAmount: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    divider: {
        marginVertical: 12
    },
    statRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12
    },
    label: {
        fontSize: 12,
        color: 'gray'
    },
    value: {
        fontSize: 16,
        fontWeight: '500'
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
        color: 'gray'
    }
});
