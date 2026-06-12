import React, { useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Text, Card, Title, Paragraph, Button, useTheme, Avatar } from 'react-native-paper';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { databaseService } from '../services/databaseService';
import { DashboardStats } from '../types/types';

export default function DashboardScreen() {
  const [stats, setStats] = useState<DashboardStats>({
    totalCustomers: 0,
    totalLoanAmount: 0,
    totalCollected: 0,
  });

  const [refreshing, setRefreshing] = useState(false);
  const theme = useTheme();
  const navigation = useNavigation<any>();

  const loadStats = async () => {
    try {
      const data = await databaseService.getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadStats();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadStats();
  };

  const StatCard = ({ title, value, icon, color, subValue }: any) => (
    <Card style={styles.card}>
      <Card.Content style={styles.cardContent}>
        <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
          <Icon name={icon} size={28} color={color} />
        </View>
        <View>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={[styles.cardValue, { color }]}>{value}</Text>
          {subValue && <Text style={styles.cardSub}>{subValue}</Text>}
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>EMI Khata</Text>
        <Text style={styles.headerDate}>{new Date().toDateString()}</Text>
      </View>

      <View style={styles.grid}>
        <StatCard
          title="Total Loan"
          value={`₹${stats.totalLoanAmount.toLocaleString()}`}
          icon="account-balance-wallet"
          color="#2196F3"
        />
        <StatCard
          title="Collected"
          value={`₹${stats.totalCollected.toLocaleString()}`}
          icon="check-circle"
          color="#4CAF50"
        />
        <StatCard
          title="Pending"
          value={`₹${(stats.totalLoanAmount - stats.totalCollected).toLocaleString()}`}
          icon="pending"
          color="#FF9800"
        />
        <StatCard
          title="Customers"
          value={stats.totalCustomers}
          icon="people"
          color="#9C27B0"
        />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Title>Quick Actions</Title>
        </View>
        <View style={styles.actionGrid}>
          <Button
            mode="contained"
            icon="account-plus"
            style={styles.actionBtn}
            contentStyle={styles.actionBtnContent}
            labelStyle={styles.actionBtnLabel}
            onPress={() => navigation.navigate('Customers', { screen: 'AddCustomer' })}
          >
            Add Customer
          </Button>
          <Button
            mode="contained"
            icon="file-chart"
            style={[styles.actionBtn, { backgroundColor: theme.colors.secondary }]}
            contentStyle={styles.actionBtnContent}
            labelStyle={styles.actionBtnLabel}
            onPress={() => navigation.navigate('Reports')}
          >
            View Reports
          </Button>
          <Button
            mode="contained"
            icon="calculator"
            style={[styles.actionBtn, { backgroundColor: theme.colors.tertiary }]}
            contentStyle={styles.actionBtnContent}
            labelStyle={styles.actionBtnLabel}
            onPress={() => navigation.navigate('Calculator')}
          >
            Calculator
          </Button>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 10
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333'
  },
  headerDate: {
    fontSize: 14,
    color: '#666',
    marginTop: 4
  },
  grid: {
    padding: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },
  card: {
    width: '48%', // Approx half with margin
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2
  },
  cardContent: {
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12
  },
  cardTitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4
  },
  cardValue: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  cardSub: {
    fontSize: 10,
    color: '#999'
  },
  section: {
    padding: 16,
    backgroundColor: '#fff',
    marginTop: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16
  },
  actionGrid: {
    gap: 12
  },
  actionBtn: {
    borderRadius: 8,
    elevation: 0
  },
  actionBtnContent: {
    height: 50,
    justifyContent: 'flex-start'
  },
  actionBtnLabel: {
    fontSize: 16,
    marginLeft: 10
  }
});
