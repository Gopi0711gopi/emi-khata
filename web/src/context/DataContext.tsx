import React, { createContext, useContext, useState, useEffect } from "react";

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  loanAmount: number;
  emiAmount: number;
  startDate: string;
  remainingAmount: number;
  status: "active" | "completed";
}

export interface EMI {
  id: string;
  customerId: string;
  emiDate: string;
  amount: number;
  status: "paid" | "pending" | "overdue";
  paymentDate?: string;
  paymentMode?: "cash" | "upi";
}

interface DataContextType {
  customers: Customer[];
  emis: EMI[];
  addCustomer: (customer: Omit<Customer, "id" | "remainingAmount" | "status">) => void;
  updateCustomer: (id: string, customer: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;
  getCustomer: (id: string) => Customer | undefined;
  getCustomerEMIs: (customerId: string) => EMI[];
  getEMI: (emiId: string) => EMI | undefined;
  markEMIPaid: (emiId: string, paymentMode: "cash" | "upi") => void;
  getTodaysEMIs: () => EMI[];
  getDashboardStats: () => {
    totalLoanGiven: number;
    totalEMICollected: number;
    pendingAmount: number;
  };
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Generate EMI schedule for Saturdays and Sundays
function generateEMISchedule(
  customerId: string,
  startDate: string,
  emiAmount: number,
  loanAmount: number
): EMI[] {
  const emis: EMI[] = [];
  const start = new Date(startDate);
  let totalCollected = 0;
  let emiId = 1;

  while (totalCollected < loanAmount) {
    const dayOfWeek = start.getDay();
    
    // 0 = Sunday, 6 = Saturday
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      const emiDateStr = start.toISOString().split("T")[0];
      const today = new Date().toISOString().split("T")[0];
      
      let status: "paid" | "pending" | "overdue" = "pending";
      if (emiDateStr < today) {
        status = "overdue";
      }
      
      emis.push({
        id: `${customerId}-emi-${emiId++}`,
        customerId,
        emiDate: emiDateStr,
        amount: emiAmount,
        status,
      });
      
      totalCollected += emiAmount;
    }
    
    start.setDate(start.getDate() + 1);
    
    // Safety check: don't generate more than 2 years of EMIs
    if (emis.length > 200) break;
  }

  return emis;
}

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem("emi-khata-customers");
    return saved ? JSON.parse(saved) : [];
  });

  const [emis, setEMIs] = useState<EMI[]>(() => {
    const saved = localStorage.getItem("emi-khata-emis");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("emi-khata-customers", JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem("emi-khata-emis", JSON.stringify(emis));
  }, [emis]);

  const addCustomer = (customerData: Omit<Customer, "id" | "remainingAmount" | "status">) => {
    const id = `customer-${Date.now()}`;
    const newCustomer: Customer = {
      ...customerData,
      id,
      remainingAmount: customerData.loanAmount,
      status: "active",
    };

    setCustomers((prev) => [...prev, newCustomer]);

    // Generate EMI schedule
    const newEMIs = generateEMISchedule(
      id,
      customerData.startDate,
      customerData.emiAmount,
      customerData.loanAmount
    );
    setEMIs((prev) => [...prev, ...newEMIs]);
  };

  const updateCustomer = (id: string, updates: Partial<Customer>) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  };

  const deleteCustomer = (id: string) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    setEMIs((prev) => prev.filter((e) => e.customerId !== id));
  };

  const getCustomer = (id: string) => {
    return customers.find((c) => c.id === id);
  };

  const getCustomerEMIs = (customerId: string) => {
    return emis.filter((e) => e.customerId === customerId);
  };

  const getEMI = (emiId: string) => {
    return emis.find((e) => e.id === emiId);
  };

  const markEMIPaid = (emiId: string, paymentMode: "cash" | "upi") => {
    const emi = emis.find((e) => e.id === emiId);
    if (!emi) return;

    // Update EMI status
    setEMIs((prev) =>
      prev.map((e) =>
        e.id === emiId
          ? {
              ...e,
              status: "paid" as const,
              paymentDate: new Date().toISOString().split("T")[0],
              paymentMode,
            }
          : e
      )
    );

    // Update customer remaining amount
    const customer = customers.find((c) => c.id === emi.customerId);
    if (customer) {
      const newRemaining = customer.remainingAmount - emi.amount;
      updateCustomer(customer.id, {
        remainingAmount: Math.max(0, newRemaining),
        status: newRemaining <= 0 ? "completed" : "active",
      });
    }
  };

  const getTodaysEMIs = () => {
    const today = new Date().toISOString().split("T")[0];
    return emis.filter((e) => e.emiDate === today && e.status !== "paid");
  };

  const getDashboardStats = () => {
    const totalLoanGiven = customers.reduce((sum, c) => sum + c.loanAmount, 0);
    const totalEMICollected = customers.reduce(
      (sum, c) => sum + (c.loanAmount - c.remainingAmount),
      0
    );
    const pendingAmount = customers.reduce((sum, c) => sum + c.remainingAmount, 0);

    return { totalLoanGiven, totalEMICollected, pendingAmount };
  };

  return (
    <DataContext.Provider
      value={{
        customers,
        emis,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        getCustomer,
        getCustomerEMIs,
        getEMI,
        markEMIPaid,
        getTodaysEMIs,
        getDashboardStats,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within DataProvider");
  }
  return context;
}
