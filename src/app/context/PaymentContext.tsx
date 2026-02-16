import React, { createContext, useContext, useState, ReactNode } from 'react';
import { LabourData } from '../components/payment/LabourCard';

export interface Transaction {
  id: string;
  type: 'payment' | 'refund' | 'withdrawal';
  status: 'completed' | 'pending' | 'failed' | 'disputed';
  amount: number;
  currency: string;
  labourName?: string;
  jobTitle?: string;
  transactionId: string;
  paymentMethod: string;
  date: string;
  time: string;
  platformFee: number;
  gst: number;
  totalAmount: number;
  invoice?: string;
}

interface PaymentContextType {
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  getTransactionById: (id: string) => Transaction | undefined;
  selectedLabour: LabourData | null;
  setSelectedLabour: (labour: LabourData | null) => void;
  paymentInProgress: boolean;
  setPaymentInProgress: (inProgress: boolean) => void;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

export const usePayment = () => {
  const context = useContext(PaymentContext);
  if (!context) {
    throw new Error('usePayment must be used within PaymentProvider');
  }
  return context;
};

// Mock transaction data
const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'payment',
    status: 'completed',
    amount: 2500,
    currency: '₹',
    labourName: 'Rajesh Kumar',
    jobTitle: 'Plumbing Repair - Kitchen Sink',
    transactionId: 'TXN2024021501234',
    paymentMethod: 'Visa **** 4532',
    date: '2024-02-15',
    time: '10:30 AM',
    platformFee: 125,
    gst: 22.5,
    totalAmount: 2647.5,
    invoice: 'INV-2024-001234'
  },
  {
    id: '2',
    type: 'payment',
    status: 'completed',
    amount: 1800,
    currency: '₹',
    labourName: 'Mohammed Ali',
    jobTitle: 'Electrical Work - Wiring',
    transactionId: 'TXN2024021401122',
    paymentMethod: 'Google Pay',
    date: '2024-02-14',
    time: '03:15 PM',
    platformFee: 90,
    gst: 16.2,
    totalAmount: 1906.2,
    invoice: 'INV-2024-001223'
  },
  {
    id: '3',
    type: 'payment',
    status: 'pending',
    amount: 3200,
    currency: '₹',
    labourName: 'James Wilson',
    jobTitle: 'Carpentry Work - Cabinet Installation',
    transactionId: 'TXN2024021500987',
    paymentMethod: 'HDFC NetBanking',
    date: '2024-02-15',
    time: '11:45 AM',
    platformFee: 160,
    gst: 28.8,
    totalAmount: 3388.8,
    invoice: 'INV-2024-001235'
  },
  {
    id: '4',
    type: 'refund',
    status: 'completed',
    amount: 1200,
    currency: '₹',
    labourName: 'Sarah Johnson',
    jobTitle: 'Painting Work - Cancelled',
    transactionId: 'REF2024021300654',
    paymentMethod: 'Visa **** 4532',
    date: '2024-02-13',
    time: '02:20 PM',
    platformFee: 0,
    gst: 0,
    totalAmount: 1200,
    invoice: 'REF-2024-000654'
  },
  {
    id: '5',
    type: 'payment',
    status: 'failed',
    amount: 2200,
    currency: '₹',
    labourName: 'David Brown',
    jobTitle: 'Tile Installation',
    transactionId: 'TXN2024021200432',
    paymentMethod: 'Visa **** 4532',
    date: '2024-02-12',
    time: '09:10 AM',
    platformFee: 110,
    gst: 19.8,
    totalAmount: 2329.8,
  },
  {
    id: '6',
    type: 'payment',
    status: 'disputed',
    amount: 4500,
    currency: '₹',
    labourName: 'Michael Chen',
    jobTitle: 'HVAC Maintenance',
    transactionId: 'TXN2024021100876',
    paymentMethod: 'Google Pay',
    date: '2024-02-11',
    time: '04:30 PM',
    platformFee: 225,
    gst: 40.5,
    totalAmount: 4765.5,
    invoice: 'INV-2024-001210'
  }
];

export const PaymentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [selectedLabour, setSelectedLabour] = useState<LabourData | null>(null);
  const [paymentInProgress, setPaymentInProgress] = useState(false);

  const addTransaction = (transaction: Transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const getTransactionById = (id: string) => {
    return transactions.find(t => t.id === id);
  };

  return (
    <PaymentContext.Provider
      value={{
        transactions,
        addTransaction,
        getTransactionById,
        selectedLabour,
        setSelectedLabour,
        paymentInProgress,
        setPaymentInProgress
      }}
    >
      {children}
    </PaymentContext.Provider>
  );
};
