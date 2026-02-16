import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { Badge } from '../ui/badge';
import { Info } from 'lucide-react';

interface PaymentSummaryProps {
  amount: number;
  labourName?: string;
  jobTitle?: string;
  hours?: number;
  rate?: number;
  platformFee?: number;
  gst?: number;
  discount?: number;
  currency?: string;
}

export const PaymentSummary: React.FC<PaymentSummaryProps> = ({
  amount,
  labourName,
  jobTitle,
  hours,
  rate,
  platformFee = 0,
  gst = 0,
  discount = 0,
  currency = '₹'
}) => {
  const subtotal = amount;
  const calculatedPlatformFee = platformFee || (subtotal * 0.05); // 5% platform fee
  const calculatedGst = gst || (calculatedPlatformFee * 0.18); // 18% GST on platform fee
  const totalAmount = subtotal + calculatedPlatformFee + calculatedGst - discount;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Payment Summary
          <Info className="w-4 h-4 text-gray-400" />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Job Details */}
        {(labourName || jobTitle) && (
          <div className="p-3 bg-gray-50 rounded-lg">
            {labourName && (
              <p className="font-medium text-gray-900">{labourName}</p>
            )}
            {jobTitle && (
              <p className="text-sm text-gray-600">{jobTitle}</p>
            )}
            {hours && rate && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-xs">
                  {hours} hours × {currency}{rate}/hr
                </Badge>
              </div>
            )}
          </div>
        )}

        {/* Amount Breakdown */}
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">Amount</span>
            <span className="font-medium">{currency}{subtotal.toFixed(2)}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Platform Fee (5%)</span>
            <span className="font-medium">{currency}{calculatedPlatformFee.toFixed(2)}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">GST (18%)</span>
            <span className="font-medium">{currency}{calculatedGst.toFixed(2)}</span>
          </div>
          
          {discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Discount</span>
              <span className="font-medium">-{currency}{discount.toFixed(2)}</span>
            </div>
          )}
        </div>

        <Separator />

        {/* Total */}
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold">Total Amount</span>
          <span className="text-2xl font-bold" style={{ color: '#2563EB' }}>
            {currency}{totalAmount.toFixed(2)}
          </span>
        </div>

        {/* Security Info */}
        <div className="p-3 bg-blue-50 rounded-lg">
          <p className="text-xs text-blue-700">
            💰 Your payment is secured and will be held until job completion. 
            Labour will receive payment after you confirm the work is completed.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
