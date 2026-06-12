import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, HelperText, useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import DatePicker from 'react-native-date-picker';
import { databaseService } from '../services/databaseService';

export default function AddCustomerScreen() {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [loanAmount, setLoanAmount] = useState('');
    const [emiAmount, setEmiAmount] = useState('');
    const [installments, setInstallments] = useState('');

    const [date, setDate] = useState(new Date());
    const [open, setOpen] = useState(false);

    const [loading, setLoading] = useState(false);

    const navigation = useNavigation();
    const theme = useTheme();

    const validate = () => {
        if (!name) return 'Name is required';
        if (!phone) return 'Phone is required';
        if (phone.length < 10) return 'Invalid phone number';
        if (!loanAmount || isNaN(Number(loanAmount))) return 'Valid loan amount required';
        if (!emiAmount || isNaN(Number(emiAmount))) return 'Valid EMI amount required';
        if (!installments || isNaN(Number(installments))) return 'Valid installments required';
        return null;
    };

    const handleSave = async () => {
        const error = validate();
        if (error) {
            Alert.alert('Error', error);
            return;
        }

        setLoading(true);
        try {
            // 1. Create Customer
            const customer = await databaseService.createCustomer({
                name,
                phone,
                address,
            });

            // 2. Create Loan
            await databaseService.createLoan({
                customer_id: customer.id,
                amount: Number(loanAmount),
                emi_amount: Number(emiAmount),
                total_installments: Number(installments),
                start_date: date.toISOString().split('T')[0],
            });

            Alert.alert('Success', 'Customer added successfully', [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]);
        } catch (err) {
            console.error(err);
            Alert.alert('Error', 'Failed to save customer. Phone number might be duplicate.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <TextInput
                mode="outlined"
                label="Customer Name"
                value={name}
                onChangeText={setName}
                style={styles.input}
            />

            <TextInput
                mode="outlined"
                label="Phone Number"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                maxLength={10}
                style={styles.input}
            />

            <TextInput
                mode="outlined"
                label="Address (Optional)"
                value={address}
                onChangeText={setAddress}
                multiline
                style={styles.input}
            />

            <TextInput
                mode="outlined"
                label="Loan Amount (₹)"
                value={loanAmount}
                onChangeText={setLoanAmount}
                keyboardType="numeric"
                style={styles.input}
            />

            <View style={styles.row}>
                <TextInput
                    mode="outlined"
                    label="EMI Amount (₹)"
                    value={emiAmount}
                    onChangeText={setEmiAmount}
                    keyboardType="numeric"
                    style={[styles.input, styles.halfInput]}
                />
                <TextInput
                    mode="outlined"
                    label="Installments"
                    value={installments}
                    onChangeText={setInstallments}
                    keyboardType="numeric"
                    style={[styles.input, styles.halfInput]}
                />
            </View>

            <Button
                mode="outlined"
                onPress={() => setOpen(true)}
                style={styles.dateButton}
            >
                Start Date: {date.toDateString()}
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
                onPress={handleSave}
                loading={loading}
                disabled={loading}
                style={styles.saveButton}
            >
                Save Customer
            </Button>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        padding: 20,
    },
    input: {
        marginBottom: 12,
        backgroundColor: '#fff',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    halfInput: {
        width: '48%'
    },
    dateButton: {
        marginTop: 8,
        marginBottom: 20,
        borderColor: 'gray'
    },
    saveButton: {
        marginTop: 10,
        paddingVertical: 6
    }
});
