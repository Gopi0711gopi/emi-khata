import React from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Text, Card, Title } from 'react-native-paper';
import { PieChart } from 'react-native-chart-kit';
import { useFocusEffect } from '@react-navigation/native';
import { databaseService } from '../services/databaseService';

const screenWidth = Dimensions.get('window').width;

export default function ReportsScreen() {
    const [stats, setStats] = React.useState({
        totalLoanAmount: 0,
        totalCollected: 0,
        totalCustomers: 0
    });

    useFocusEffect(
        React.useCallback(() => {
            databaseService.getDashboardStats().then(setStats);
        }, [])
    );

    const pending = stats.totalLoanAmount - stats.totalCollected;

    const data = [
        {
            name: 'Collected',
            population: stats.totalCollected,
            color: '#4CAF50',
            legendFontColor: '#7F7F7F',
            legendFontSize: 15,
        },
        {
            name: 'Pending',
            population: Math.max(0, pending),
            color: '#FF9800',
            legendFontColor: '#7F7F7F',
            legendFontSize: 15,
        },
    ];

    const chartConfig = {
        backgroundGradientFrom: '#1E2923',
        backgroundGradientFromOpacity: 0,
        backgroundGradientTo: '#08130D',
        backgroundGradientToOpacity: 0.5,
        color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
        strokeWidth: 2,
        barPercentage: 0.5,
        useShadowColorFromDataset: false,
    };

    return (
        <ScrollView style={styles.container}>
            <Title style={styles.title}>Financial Overview</Title>

            <Card style={styles.card}>
                <Card.Content>
                    <PieChart
                        data={data}
                        width={screenWidth - 60}
                        height={220}
                        chartConfig={chartConfig}
                        accessor={'population'}
                        backgroundColor={'transparent'}
                        paddingLeft={'15'}
                        center={[10, 0]}
                        absolute
                    />
                </Card.Content>
            </Card>

            <View style={styles.statsRow}>
                <View style={[styles.statBox, { borderColor: '#4CAF50' }]}>
                    <Text style={styles.statLabel}>Total Collected</Text>
                    <Text style={styles.statValue}>₹{stats.totalCollected.toLocaleString()}</Text>
                </View>
                <View style={[styles.statBox, { borderColor: '#FF9800' }]}>
                    <Text style={styles.statLabel}>Total Pending</Text>
                    <Text style={styles.statValue}>₹{pending.toLocaleString()}</Text>
                </View>
            </View>

            <View style={styles.infoBox}>
                <Text style={styles.infoText}>
                    Total Capital Deployed: ₹{stats.totalLoanAmount.toLocaleString()}
                </Text>
                <Text style={styles.infoText}>
                    Active Customers: {stats.totalCustomers}
                </Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center'
    },
    card: {
        marginBottom: 20,
        alignItems: 'center',
        padding: 10
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20
    },
    statBox: {
        width: '48%',
        borderWidth: 1,
        borderRadius: 10,
        padding: 15,
        alignItems: 'center'
    },
    statLabel: {
        fontSize: 12,
        color: '#666',
        marginBottom: 5
    },
    statValue: {
        fontSize: 18,
        fontWeight: 'bold'
    },
    infoBox: {
        backgroundColor: '#f5f5f5',
        padding: 20,
        borderRadius: 10
    },
    infoText: {
        fontSize: 16,
        marginBottom: 10,
        color: '#333'
    }
});
