import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '../../components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Separator } from '../../components/ui/separator';
import { AmountInput } from '../../components/payment/AmountInput';
import { PaymentMethodSelector } from '../../components/payment/PaymentMethodSelector';
import { PaymentSummary } from '../../components/payment/PaymentSummary';
import { PaymentProcessing } from '../../components/payment/PaymentProcessing';
import { PaymentResult } from '../../components/payment/PaymentResult';
import { usePayment } from '../../context/PaymentContext';
import { ArrowLeft, Shield } from 'lucide-react';
import { toast } from 'sonner';

type PaymentStep = 'details' | 'processing' | 'result';

export const PaymentPage: React.FC = () => {
  const navigate = useNavigate();
  const { labourId } = useParams();
  const { selectedLabour, addTransaction } = usePayment();
  
  const [step, setStep] = useState<PaymentStep>('details');
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('card-1');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState('');

  // Mock labour data if not coming from context
  const labour = selectedLabour || {
    id: labourId || '1',
    name: 'Rajesh Kumar',
    labourId: 'LBR-2024-001234',
    phone: '+91 98765 43210',
    primarySkill: 'Plumber',
    rating: 4.8,
    location: 'Downtown',
    distance: '1.2 km',
    profilePhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rajesh',
    verified: true,
    available: true
  };

  const handlePayment = () => {
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount < 10) {
      toast.error('Please enter a valid amount (minimum ₹10)');
      return;
    }

    if (!selectedMethod) {
      toast.error('Please select a payment method');
      return;
    }

    setStep('processing');
  };

  const handlePaymentComplete = (success: boolean) => {
    setPaymentSuccess(success);
    
    if (success) {
      const txnId = `TXN${Date.now()}${Math.floor(Math.random() * 1000)}`;
      setTransactionId(txnId);
      
      // Add transaction to context
      const numAmount = parseFloat(amount);
      const platformFee = numAmount * 0.05;
      const gst = platformFee * 0.18;
      
      addTransaction({
        id: Date.now().toString(),
        type: 'payment',
        status: 'completed',
        amount: numAmount,
        currency: '₹',
        labourName: labour.name,
        jobTitle: 'Quick Payment',
        transactionId: txnId,
        paymentMethod: selectedMethod === 'card-1' ? 'Visa **** 4532' : 'Google Pay',
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        platformFee,
        gst,
        totalAmount: numAmount + platformFee + gst,
        invoice: `INV-${Date.now()}`
      });
      
      toast.success('Payment successful!');
    } else {
      toast.error('Payment failed. Please try again.');
    }
    
    setStep('result');
  };

  const handleDownloadInvoice = () => {
    toast.success('Invoice downloaded successfully!');
  };

  const handleShareReceipt = () => {
    toast.success('Receipt shared successfully!');
  };

  if (step === 'processing') {
    return (
      <DashboardLayout>
        <PaymentProcessing
          amount={parseFloat(amount)}
          currency="₹"
          onComplete={handlePaymentComplete}
        />
      </DashboardLayout>
    );
  }

  if (step === 'result') {
    return (
      <DashboardLayout>
        <PaymentResult
          success={paymentSuccess}
          transactionId={transactionId}
          amount={parseFloat(amount)}
          currency="₹"
          labourName={labour.name}
          dateTime={new Date().toLocaleString()}
          onDownloadInvoice={handleDownloadInvoice}
          onShareReceipt={handleShareReceipt}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Make Payment</h1>
            <p className="text-gray-600">Complete your transaction securely</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Section - Payment Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Labour Details */}
            <Card>
              <CardHeader>
                <CardTitle>Payment To</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4">
                  <img
                    src={labour.profilePhoto}
                    alt={labour.name}
                    className="w-16 h-16 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-lg">{labour.name}</h3>
                      {labour.verified && (
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                          Verified
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{labour.primarySkill}</p>
                    <p className="text-xs text-gray-500 mt-1">{labour.labourId}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Amount Input */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Amount</CardTitle>
              </CardHeader>
              <CardContent>
                <AmountInput
                  value={amount}
                  onChange={setAmount}
                  suggestedAmounts={[500, 1000, 2000, 5000]}
                  min={10}
                  max={50000}
                />
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <PaymentMethodSelector
                  selectedMethod={selectedMethod}
                  onMethodSelect={setSelectedMethod}
                />
              </CardContent>
            </Card>
          </div>

          {/* Right Section - Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 space-y-4">
              {amount && (
                <PaymentSummary
                  amount={parseFloat(amount) || 0}
                  labourName={labour.name}
                  jobTitle="Quick Payment"
                  currency="₹"
                />
              )}

              <Button
                className="w-full text-white h-12 text-lg"
                style={{ backgroundColor: '#10B981' }}
                onClick={handlePayment}
                disabled={!amount || parseFloat(amount) < 10}
              >
                <Shield className="w-5 h-5 mr-2" />
                Pay Now
              </Button>

              <p className="text-xs text-center text-gray-500">
                By proceeding, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
