const sqlite3 = require('sqlite3').verbose();
const path = require('path');

class Database {
  constructor() {
    this.db = new sqlite3.Database(path.join(__dirname, '../data/emi_khata.db'));
    this.init();
  }

  init() {
    this.db.serialize(() => {
      // Customers table
      this.db.run(`
        CREATE TABLE IF NOT EXISTS customers (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          phone TEXT UNIQUE NOT NULL,
          address TEXT,
          photo TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Loans table
      this.db.run(`
        CREATE TABLE IF NOT EXISTS loans (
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
        )
      `);

      // Payments table
      this.db.run(`
        CREATE TABLE IF NOT EXISTS payments (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          loan_id INTEGER NOT NULL,
          amount REAL NOT NULL,
          payment_date DATE NOT NULL,
          installment_number INTEGER NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (loan_id) REFERENCES loans (id)
        )
      `);
    });
  }

  // Customer operations
  createCustomer(customer) {
    return new Promise((resolve, reject) => {
      const { name, phone, address, photo } = customer;
      this.db.run(
        'INSERT INTO customers (name, phone, address, photo) VALUES (?, ?, ?, ?)',
        [name, phone, address, photo],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, ...customer });
        }
      );
    });
  }

  getCustomers() {
    return new Promise((resolve, reject) => {
      this.db.all('SELECT * FROM customers ORDER BY created_at DESC', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  getCustomer(id) {
    return new Promise((resolve, reject) => {
      this.db.get('SELECT * FROM customers WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  // Loan operations
  createLoan(loan) {
    return new Promise((resolve, reject) => {
      const { customer_id, amount, emi_amount, total_installments, start_date } = loan;
      this.db.run(
        'INSERT INTO loans (customer_id, amount, emi_amount, total_installments, start_date) VALUES (?, ?, ?, ?, ?)',
        [customer_id, amount, emi_amount, total_installments, start_date],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, ...loan });
        }
      );
    });
  }

  getCustomerLoans(customerId) {
    return new Promise((resolve, reject) => {
      this.db.all(
        'SELECT * FROM loans WHERE customer_id = ? ORDER BY created_at DESC',
        [customerId],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });
  }

  // Payment operations
  addPayment(payment) {
    return new Promise((resolve, reject) => {
      const { loan_id, amount, payment_date, installment_number } = payment;
      
      this.db.serialize(() => {
        this.db.run('BEGIN TRANSACTION');
        
        // Add payment
        this.db.run(
          'INSERT INTO payments (loan_id, amount, payment_date, installment_number) VALUES (?, ?, ?, ?)',
          [loan_id, amount, payment_date, installment_number],
          function(err) {
            if (err) {
              this.db.run('ROLLBACK');
              reject(err);
              return;
            }
            
            // Update loan paid installments
            this.db.run(
              'UPDATE loans SET paid_installments = paid_installments + 1 WHERE id = ?',
              [loan_id],
              (err) => {
                if (err) {
                  this.db.run('ROLLBACK');
                  reject(err);
                } else {
                  this.db.run('COMMIT');
                  resolve({ id: this.lastID, ...payment });
                }
              }
            );
          }
        );
      });
    });
  }

  getDashboardStats() {
    return new Promise((resolve, reject) => {
      const stats = {};
      
      this.db.serialize(() => {
        this.db.get('SELECT COUNT(*) as total FROM customers', (err, row) => {
          if (err) reject(err);
          stats.totalCustomers = row.total;
        });
        
        this.db.get('SELECT SUM(amount) as total FROM loans WHERE status = "active"', (err, row) => {
          if (err) reject(err);
          stats.totalLoanAmount = row.total || 0;
        });
        
        this.db.get('SELECT SUM(amount) as total FROM payments', (err, row) => {
          if (err) reject(err);
          stats.totalCollected = row.total || 0;
          resolve(stats);
        });
      });
    });
  }
}

module.exports = new Database();
