import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "bn";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    dashboard: "Dashboard",
    customers: "Customers",
    calculator: "Calculator",
    reports: "Reports",
    settings: "Settings",
    
    // Dashboard
    totalLoanGiven: "Total Loan Given",
    totalEMICollected: "Total EMI Collected",
    pendingAmount: "Pending Amount",
    todaysEMI: "Today's EMI",
    viewAll: "View All",
    noEMIToday: "No EMI collections today",
    emiNote: "EMI collected on Saturday & Sunday only",
    
    // Customer List
    customerList: "Customer List",
    searchCustomers: "Search customers...",
    addCustomer: "Add Customer",
    active: "Active",
    completed: "Completed",
    remaining: "Remaining",
    noCustomers: "No customers found",
    
    // Add Customer
    addNewCustomer: "Add New Customer",
    editCustomer: "Edit Customer",
    name: "Name",
    phone: "Phone Number",
    address: "Address",
    loanAmount: "Loan Amount",
    emiAmount: "EMI Amount",
    startDate: "Start Date",
    save: "Save",
    cancel: "Cancel",
    emiScheduleNote: "EMI will be collected every Saturday & Sunday",
    
    // Customer Details
    customerDetails: "Customer Details",
    loanInfo: "Loan Information",
    totalLoan: "Total Loan",
    emiPerDay: "EMI Per Day",
    remainingBalance: "Remaining Balance",
    status: "Status",
    emiHistory: "EMI History",
    paid: "Paid",
    pending: "Pending",
    overdue: "Overdue",
    markAsPaid: "Mark as Paid",
    allEMIPaid: "All EMIs Paid!",
    
    // EMI Payment
    emiPayment: "EMI Payment",
    customer: "Customer",
    emiDate: "EMI Date",
    amount: "Amount",
    confirmPayment: "Confirm Payment",
    paymentMode: "Payment Mode",
    cash: "Cash",
    upi: "UPI",
    paymentSuccess: "Payment recorded successfully",
    
    // Reports
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
    totalCollection: "Total Collection",
    pendingEMIs: "Pending EMIs",
    selectDateRange: "Select Date Range",
    from: "From",
    to: "To",
    generate: "Generate",
    
    // Settings
    language: "Language",
    english: "English",
    bengali: "বাংলা",
    appLock: "App Lock",
    enablePIN: "Enable PIN",
    backup: "Backup & Restore",
    comingSoon: "Coming Soon",
    about: "About",
    version: "Version 1.0",
    theme: "Theme",
    lightMode: "Light Mode",
    darkMode: "Dark Mode",
    autoMode: "Auto (System)",
    appearance: "Appearance",
    
    // Common
    back: "Back",
    delete: "Delete",
    edit: "Edit",
    confirm: "Confirm",
    today: "Today",
    saturday: "Saturday",
    sunday: "Sunday",
    date: "Date",
  },
  bn: {
    // Navigation
    dashboard: "ড্যাশবোর্ড",
    customers: "গ্রাহক",
    calculator: "ক্যালকুলেটর",
    reports: "রিপোর্ট",
    settings: "সেটিংস",
    
    // Dashboard
    totalLoanGiven: "মোট ঋণ দেওয়া",
    totalEMICollected: "মোট EMI সংগৃহীত",
    pendingAmount: "বাকি পরিমাণ",
    todaysEMI: "আজকের EMI",
    viewAll: "সব দেখুন",
    noEMIToday: "আজ কোনো EMI সংগ্রহ নেই",
    emiNote: "শনিবার ও রবিবার EMI সংগ্রহ করা হয়",
    
    // Customer List
    customerList: "গ্রাহক তালিকা",
    searchCustomers: "গ্রাহক খুঁজুন...",
    addCustomer: "গ্রাহক যোগ করুন",
    active: "সক্রিয়",
    completed: "সম্পন্ন",
    remaining: "বাকি",
    noCustomers: "কোনো গ্রাহক পাওয়া যায়নি",
    
    // Add Customer
    addNewCustomer: "নতুন গ্রাহক যোগ করুন",
    editCustomer: "গ্রাহক সম্পাদনা করুন",
    name: "নাম",
    phone: "ফোন নম্বর",
    address: "ঠিকানা",
    loanAmount: "ঋণের পরিমাণ",
    emiAmount: "EMI পরিমাণ",
    startDate: "শুরুর তারিখ",
    save: "সংরক্ষণ করুন",
    cancel: "বাতিল",
    emiScheduleNote: "প্রতি শনিবার ও রবিবার EMI সংগ্রহ করা হবে",
    
    // Customer Details
    customerDetails: "গ্রাহক বিবরণ",
    loanInfo: "ঋণের তথ্য",
    totalLoan: "মোট ঋণ",
    emiPerDay: "প্রতিদিন EMI",
    remainingBalance: "বাকি পরিমাণ",
    status: "অবস্থা",
    emiHistory: "EMI ইতিহাস",
    paid: "পরিশোধিত",
    pending: "বাকি",
    overdue: "সময়োত্তীর্ণ",
    markAsPaid: "পরিশোধিত চিহ্নিত করুন",
    allEMIPaid: "সমস্ত EMI পরিশোধিত!",
    
    // EMI Payment
    emiPayment: "EMI পেমেন্ট",
    customer: "গ্রাহক",
    emiDate: "EMI তারিখ",
    amount: "পরিমাণ",
    confirmPayment: "পেমেন্ট নিশ্চিত করুন",
    paymentMode: "পেমেন্ট মোড",
    cash: "নগদ",
    upi: "UPI",
    paymentSuccess: "পেমেন্ট সফলভাবে রেকর্ড করা হয়েছে",
    
    // Reports
    daily: "দৈনিক",
    weekly: "সাপ্তাহিক",
    monthly: "মাসিক",
    totalCollection: "মোট সংগ্রহ",
    pendingEMIs: "বাকি EMI",
    selectDateRange: "তারিখ পরিসীমা নির্বাচন করুন",
    from: "থেকে",
    to: "পর্যন্ত",
    generate: "তৈরি করুন",
    
    // Settings
    language: "ভাষা",
    english: "English",
    bengali: "বাংলা",
    appLock: "অ্যাপ লক",
    enablePIN: "PIN সক্ষম করুন",
    backup: "ব্যাকআপ এবং পুনরুদ্ধার",
    comingSoon: "শীঘ্রই আসছে",
    about: "সম্পর্কে",
    version: "সংস্করণ ১.০",
    theme: "থিম",
    lightMode: "লাইট মোড",
    darkMode: "ডার্ক মোড",
    autoMode: "অটো (সিস্টেম)",
    appearance: "চেহারা",
    
    // Common
    back: "পিছনে",
    delete: "মুছুন",
    edit: "সম্পাদনা",
    confirm: "নিশ্চিত করুন",
    today: "আজ",
    saturday: "শনিবার",
    sunday: "রবিবার",
    date: "তারিখ",
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("emi-khata-language");
    return (saved as Language) || "en";
  });

  useEffect(() => {
    localStorage.setItem("emi-khata-language", language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}