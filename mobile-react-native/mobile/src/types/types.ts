export interface Customer {
  id: number;
  name: string;
  phone: string;
  address?: string;
  photo?: string;
  created_at: string;
}

export interface Loan {
  id: number;
  customer_id: number;
  amount: number;
  emi_amount: number;
  total_installments: number;
  paid_installments: number;
  start_date: string;
  status: 'active' | 'completed' | 'defaulted';
  created_at: string;
}

export interface Payment {
  id: number;
  loan_id: number;
  amount: number;
  payment_date: string;
  installment_number: number;
  created_at: string;
}

export interface DashboardStats {
  totalCustomers: number;
  totalLoanAmount: number;
  totalCollected: number;
}
