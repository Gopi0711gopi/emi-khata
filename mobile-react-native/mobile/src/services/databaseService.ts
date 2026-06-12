import SQLite from 'react-native-sqlite-storage';
import { Customer, Loan, Payment } from '../types/types';

class DatabaseService {
  private db: SQLite.SQLiteDatabase | null = null;

  async init() {
    try {
      this.db = await SQLite.openDatabase({
        name: 'emi_khata.db',
        location: 'default',
      });
      
      await this.createTables();
      console.log('Database initialized successfully');
    } catch (error) {
      console.error('Database initialization failed:', error);
    }
  }

  private async createTables() {
    if (!this.db) return;

    const queries = [
      `CREATE TABLE IF NOT EXISTS customers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        phone TEXT UNIQUE NOT NULL,
        address TEXT,
        photo TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      
      `CREATE TABLE IF NOT EXISTS loans (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_id INTEGER NOT NULL,
        amount REAL NOT NULL,
        emi_amount REAL NOT NULL,
        total_installments INTEGER NOT NULL,
        paid_installments INTEGER DEFAULT 0,
        start_date DATE NOT NULL,
        status TEXT DEFAULT 'active',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (customer_id) REFERENCES customers (id)
      )`,
      
      `CREATE TABLE IF NOT EXISTS payments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loan_id INTEGER NOT NULL,
        amount REAL NOT NULL,
        payment_date DATE NOT NULL,
        installment_number INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (loan_id) REFERENCES loans (id)
      )`
    ];

    for (const query of queries) {
      await this.db.executeSql(query);
    }
  }

  // Customer operations
  async createCustomer(customer: Omit<Customer, 'id' | 'created_at'>): Promise<Customer> {
    if (!this.db) throw new Error('Database not initialized');
    
    const [result] = await this.db.executeSql(
      'INSERT INTO customers (name, phone, address, photo) VALUES (?, ?, ?, ?)',
      [customer.name, customer.phone, customer.address || '', customer.photo || '']
    );
    
    return {
      id: result.insertId,
      ...customer,
      created_at: new Date().toISOString(),
    };
  }

  async getCustomers(): Promise<Customer[]> {
    if (!this.db) throw new Error('Database not initialized');
    
    const [result] = await this.db.executeSql(
      'SELECT * FROM customers ORDER BY created_at DESC'
    );
    
    const customers: Customer[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      customers.push(result.rows.item(i));
    }
    
    return customers;
  }

  async getCustomer(id: number): Promise<Customer | null> {
    if (!this.db) throw new Error('Database not initialized');
    
    const [result] = await this.db.executeSql(
      'SELECT * FROM customers WHERE id = ?',
      [id]
    );
    
    return result.rows.length > 0 ? result.rows.item(0) : null;
  }

  // Loan operations
  async createLoan(loan: Omit<Loan, 'id' | 'created_at' | 'paid_installments' | 'status'>): Promise<Loan> {
    if (!this.db) throw new Error('Database not initialized');
    
    const [result] = await this.db.executeSql(
      'INSERT INTO loans (customer_id, amount, emi_amount, total_installments, start_date) VALUES (?, ?, ?, ?, ?)',
      [loan.customer_id, loan.amount, loan.emi_amount, loan.total_installments, loan.start_date]
    );
    
    return {
      id: result.insertId,
      ...loan,
      paid_installments: 0,
      status: 'active',
      created_at: new Date().toISOString(),
    };
  }

  async getCustomerLoans(customerId: number): Promise<Loan[]> {
    if (!this.db) throw new Error('Database not initialized');
    
    const [result] = await this.db.executeSql(
      'SELECT * FROM loans WHERE customer_id = ? ORDER BY created_at DESC',
      [customerId]
    );
    
    const loans: Loan[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      loans.push(result.rows.item(i));
    }
    
    return loans;
  }

  // Payment operations
  async addPayment(payment: Omit<Payment, 'id' | 'created_at'>): Promise<Payment> {
    if (!this.db) throw new Error('Database not initialized');
    
    await this.db.transaction(async (tx) => {
      // Add payment
      const [paymentResult] = await tx.executeSql(
        'INSERT INTO payments (loan_id, amount, payment_date, installment_number) VALUES (?, ?, ?, ?)',
        [payment.loan_id, payment.amount, payment.payment_date, payment.installment_number]
      );
      
      // Update loan paid installments
      await tx.executeSql(
        'UPDATE loans SET paid_installments = paid_installments + 1 WHERE id = ?',
        [payment.loan_id]
      );
    });
    
    return {
      id: Date.now(), // Temporary ID
      ...payment,
      created_at: new Date().toISOString(),
    };
  }

  async getDashboardStats() {
    if (!this.db) throw new Error('Database not initialized');
    
    const [customersResult] = await this.db.executeSql('SELECT COUNT(*) as total FROM customers');
    const [loansResult] = await this.db.executeSql('SELECT SUM(amount) as total FROM loans WHERE status = "active"');
    const [paymentsResult] = await this.db.executeSql('SELECT SUM(amount) as total FROM payments');
    
    return {
      totalCustomers: customersResult.rows.item(0).total,
      totalLoanAmount: loansResult.rows.item(0).total || 0,
      totalCollected: paymentsResult.rows.item(0).total || 0,
    };
  }
}

export const databaseService = new DatabaseService();
