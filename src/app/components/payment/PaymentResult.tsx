import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { CheckCircle, XCircle, Download, Share2, Home, Receipt } from 'lucide-react';

interface PaymentResultProps {
  success: boolean;
  transactionId?: string;
  amount: number;
  currency?: string;
  labourName?: string;
  dateTime?: string;
  onDownloadInvoice?: () => void;
  onShareReceipt?: () => void;
  redirectPath?: string;
}

export const PaymentResult: React.FC<PaymentResultProps> = ({
  success,
  transactionId,
  amount,
  currency = '₹',
  labourName,
  dateTime,
  onDownloadInvoice,
  onShareReceipt,
  redirectPath = '/employer/dashboard'
}) => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-8 pb-8">
          <div className="text-center space-y-6">
            {/* Success/Failure Icon */}
            <div className="flex justify-center">
              {success ? (
                <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-16 h-16 text-green-600" />
                </div>
              ) : (
                <div className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center">
                  <XCircle className="w-16 h-16 text-red-600" />
                </div>
              )}
            </div>

            {/* Title & Message */}
            <div>
              <h2 className="text-2xl font-bold mb-2">
                {success ? 'Payment Successful! 🎉' : 'Payment Failed'}
              </h2>
              <p className="text-gray-600">
                {success
                  ? 'Your payment has been processed successfully'
                  : 'We couldn\'t process your payment. Please try again.'}
              </p>
            </div>

            {/* Payment Details */}
            {success && (
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount Paid</span>
                  <span className="font-semibold text-xl" style={{ color: '#10B981' }}>
                    {currency}{amount.toFixed(2)}
                  </span>
                </div>
                
                {labourName && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Paid To</span>
                    <span className="font-medium">{labourName}</span>
                  </div>
                )}
                
                {transactionId && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transaction ID</span>
                    <span className="font-mono text-sm">{transactionId}</span>
                  </div>
                )}
                
                {dateTime && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date & Time</span>
                    <span className="text-sm">{dateTime}</span>
                  </div>
                )}
              </div>
            )}

            {/* Error Details */}
            {!success && (
              <div className="bg-red-50 rounded-lg p-4 text-left">
                <p className="text-sm text-red-800">
                  <strong>Reason:</strong> Transaction declined by bank
                </p>
                <p className="text-xs text-red-600 mt-2">
                  Please check your card details or try a different payment method.
                  If the issue persists, contact your bank.
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-3">
              {success ? (
                <>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={onDownloadInvoice}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Invoice
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={onShareReceipt}
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                  <Link to={redirectPath} className="block">
                    <Button className="w-full text-white" style={{ backgroundColor: '#2563EB' }}>
                      <Home className="w-4 h-4 mr-2" />
                      Back to Dashboard
                    </Button>
                  </Link>
                  <Link to="/employer/payments" className="block">
                    <Button variant="link" className="w-full">
                      <Receipt className="w-4 h-4 mr-2" />
                      View All Transactions
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Button
                    className="w-full text-white"
                    style={{ backgroundColor: '#2563EB' }}
                    onClick={() => window.history.back()}
                  >
                    Try Again
                  </Button>
                  <Link to={redirectPath}>
                    <Button variant="outline" className="w-full">
                      Back to Dashboard
                    </Button>
                  </Link>
                </>
              )}
            </div>

            {/* Support */}
            <p className="text-xs text-gray-500">
              Need help? <a href="/contact" className="text-blue-600 hover:underline">Contact Support</a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
