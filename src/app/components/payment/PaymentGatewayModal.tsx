import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface PaymentGatewayModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  currency?: string;
  onSuccess: () => void;
  onFailure: () => void;
}

export const PaymentGatewayModal: React.FC<PaymentGatewayModalProps> = ({
  isOpen,
  onClose,
  amount,
  currency = '₹',
  onSuccess,
  onFailure
}) => {
  const handleSimulate = (success: boolean) => {
    if (success) {
      onSuccess();
    } else {
      onFailure();
    }
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Payment Gateway Simulation</DialogTitle>
          <DialogDescription>
            This is a test environment. Choose payment outcome:
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-600 mb-2">Transaction Amount</p>
            <p className="text-3xl font-bold" style={{ color: '#2563EB' }}>
              {currency}{amount.toFixed(2)}
            </p>
          </div>

          <div className="space-y-3">
            <Button
              className="w-full h-16 text-lg"
              style={{ backgroundColor: '#10B981' }}
              onClick={() => handleSimulate(true)}
            >
              <CheckCircle className="w-6 h-6 mr-3" />
              <div className="text-left">
                <p className="font-bold text-white">Simulate Success</p>
                <p className="text-xs text-green-100">Payment will be processed successfully</p>
              </div>
            </Button>

            <Button
              variant="outline"
              className="w-full h-16 text-lg border-2 border-red-300"
              onClick={() => handleSimulate(false)}
            >
              <XCircle className="w-6 h-6 mr-3 text-red-600" />
              <div className="text-left">
                <p className="font-bold">Simulate Failure</p>
                <p className="text-xs text-gray-600">Payment will be declined</p>
              </div>
            </Button>
          </div>

          <div className="flex items-start gap-2 p-3 bg-yellow-50 rounded-lg">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-yellow-700">
              <p className="font-semibold mb-1">Test Mode Active</p>
              <p>No real money will be charged. This is for demonstration purposes only.</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
