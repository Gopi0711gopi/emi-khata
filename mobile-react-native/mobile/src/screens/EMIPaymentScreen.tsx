import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button, RadioButton, useTheme } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import DatePicker from 'react-native-date-picker';
import { databaseService } from '../services/databaseService';

export default function EMIPaymentScreen() {
    const route = useRoute<any>();
    const navigation = useNavigation();
    const { loanId, customerName } = route.params;

    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(new Date());
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handlePayment = async () => {
        if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
            Alert.alert('Invalid Amount', 'Please enter a valid amount');
            return;
        }

        setLoading(true);
        try {
            await databaseService.addPayment({
                loan_id: loanId,
                amount: Number(amount),
                payment_date: date.toISOString().split('T')[0],
                installment_number: 1, // Logic to be improved for strict installment tracking if needed
            });

            Alert.alert('Success', 'Payment recorded successfully', [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]);
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to record payment');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Record Payment for {customerName}</Text>

            <View style={styles.form}>
                <TextInput
                    mode="outlined"
                    label="Amount (₹)"
                    value={amount}
                    onChangeText={setAmount}
                    keyboardType="numeric"
                    style={styles.input}
                    autoFocus
                />

                <Button
                    mode="outlined"
                    onPress={() => setOpen(true)}
                    style={styles.dateButton}
                    icon="calendar"
                >
                    Date: {date.toDateString()}
                </Button>

                <DatePicker
                    modal
                    mode="date"
                    open={open}
                    date={date}
                    onConfirm={(date) => {
                        setOpen(false);
                        setDate(date);
                    }}
                    onCancel={() => {
                        setOpen(false);
                    }}
                />

                <Button
                    mode="contained"
                    onPress={handlePayment}
                    loading={loading}
                    disabled={loading}
                    style={styles.payButton}
                    contentStyle={{ height: 50 }}
                >
                    Recieve Payment
                </Button>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center'
    },
    form: {
        gap: 20
    },
    input: {
        backgroundColor: '#fff'
    },
    dateButton: {
        borderColor: 'gray',
        paddingVertical: 5
    },
    payButton: {
        marginTop: 20,
    }
});
