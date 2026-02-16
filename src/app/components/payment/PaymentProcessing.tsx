import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Progress } from '../ui/progress';
import { Loader2, Lock, Shield, CheckCircle } from 'lucide-react';

interface PaymentProcessingProps {
  onComplete: (success: boolean) => void;
  amount: number;
  currency?: string;
}

const steps = [
  { label: 'Verifying payment details', duration: 1000 },
  { label: 'Processing transaction', duration: 1500 },
  { label: 'Confirming with bank', duration: 2000 },
  { label: 'Finalizing payment', duration: 1000 }
];

export const PaymentProcessing: React.FC<PaymentProcessingProps> = ({
  onComplete,
  amount,
  currency = '₹'
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (currentStep < steps.length) {
      const stepDuration = steps[currentStep].duration;
      const progressIncrement = 100 / steps.length;
      
      const timer = setTimeout(() => {
        setCurrentStep(currentStep + 1);
        setProgress((currentStep + 1) * progressIncrement);
      }, stepDuration);

      return () => clearTimeout(timer);
    } else {
      // Simulate 95% success rate
      const success = Math.random() > 0.05;
      setTimeout(() => onComplete(success), 500);
    }
  }, [currentStep, onComplete]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-8 pb-8">
          <div className="text-center space-y-6">
            {/* Animated Icon */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center">
                  <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <Lock className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>

            {/* Amount */}
            <div>
              <p className="text-gray-600 mb-1">Processing payment of</p>
              <p className="text-3xl font-bold" style={{ color: '#2563EB' }}>
                {currency}{amount.toFixed(2)}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <Progress value={progress} className="h-2" />
              <p className="text-sm text-gray-600">
                {currentStep < steps.length ? steps[currentStep].label : 'Completing...'}
              </p>
            </div>

            {/* Security Info */}
            <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <Shield className="w-3 h-3" />
                <span>Secure</span>
              </div>
              <div className="flex items-center gap-1">
                <Lock className="w-3 h-3" />
                <span>Encrypted</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                <span>PCI Compliant</span>
              </div>
            </div>

            <p className="text-xs text-gray-500">
              Please do not close this window or press back button
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
