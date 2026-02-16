import React, { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { 
  CreditCard, Wallet, Building2, Smartphone, Plus, Check,
  Lock, Shield, ChevronRight
} from 'lucide-react';

export type PaymentMethodType = 'card' | 'upi' | 'wallet' | 'netbanking';

interface PaymentMethod {
  id: string;
  type: PaymentMethodType;
  name: string;
  details: string;
  icon: React.ComponentType<any>;
  primary?: boolean;
}

interface PaymentMethodSelectorProps {
  selectedMethod: string;
  onMethodSelect: (methodId: string) => void;
  onAddNew?: () => void;
}

const savedMethods: PaymentMethod[] = [
  {
    id: 'card-1',
    type: 'card',
    name: 'Visa Card',
    details: '**** **** **** 4532',
    icon: CreditCard,
    primary: true
  },
  {
    id: 'upi-1',
    type: 'upi',
    name: 'Google Pay',
    details: 'user@okaxis',
    icon: Smartphone,
  }
];

const paymentOptions = [
  { type: 'card' as PaymentMethodType, name: 'Credit/Debit Card', icon: CreditCard },
  { type: 'upi' as PaymentMethodType, name: 'UPI', icon: Smartphone },
  { type: 'wallet' as PaymentMethodType, name: 'Wallet', icon: Wallet },
  { type: 'netbanking' as PaymentMethodType, name: 'Net Banking', icon: Building2 }
];

export const PaymentMethodSelector: React.FC<PaymentMethodSelectorProps> = ({
  selectedMethod,
  onMethodSelect,
  onAddNew
}) => {
  const [showNewMethod, setShowNewMethod] = useState(false);
  const [newMethodType, setNewMethodType] = useState<PaymentMethodType>('card');

  return (
    <div className="space-y-4">
      {/* Security Badge */}
      <div className="flex items-center justify-center gap-2 p-3 bg-green-50 rounded-lg">
        <Shield className="w-5 h-5 text-green-600" />
        <p className="text-sm text-green-700">
          <Lock className="w-3 h-3 inline mr-1" />
          Secure payment • SSL encrypted
        </p>
      </div>

      {/* Saved Payment Methods */}
      {savedMethods.length > 0 && (
        <div>
          <h3 className="font-semibold mb-3">Saved Payment Methods</h3>
          <RadioGroup value={selectedMethod} onValueChange={onMethodSelect}>
            <div className="space-y-2">
              {savedMethods.map((method) => (
                <label
                  key={method.id}
                  className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedMethod === method.id
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <RadioGroupItem value={method.id} id={method.id} />
                  <method.icon className="w-6 h-6 text-gray-600" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{method.name}</p>
                      {method.primary && (
                        <Badge variant="secondary" className="text-xs">Primary</Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{method.details}</p>
                  </div>
                  {selectedMethod === method.id && (
                    <Check className="w-5 h-5 text-blue-600" />
                  )}
                </label>
              ))}
            </div>
          </RadioGroup>
        </div>
      )}

      {/* Add New Payment Method */}
      {!showNewMethod ? (
        <Button
          variant="outline"
          className="w-full"
          onClick={() => setShowNewMethod(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Payment Method
        </Button>
      ) : (
        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4">Add New Payment Method</h3>
            
            {/* Payment Method Type Selection */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              {paymentOptions.map((option) => (
                <button
                  key={option.type}
                  type="button"
                  onClick={() => setNewMethodType(option.type)}
                  className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                    newMethodType === option.type
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <option.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{option.name}</span>
                </button>
              ))}
            </div>

            {/* Card Form */}
            {newMethodType === 'card' && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input id="expiry" placeholder="MM/YY" maxLength={5} />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input id="cvv" type="password" placeholder="123" maxLength={3} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="cardName">Cardholder Name</Label>
                  <Input id="cardName" placeholder="Name on card" />
                </div>
              </div>
            )}

            {/* UPI Form */}
            {newMethodType === 'upi' && (
              <div>
                <Label htmlFor="upiId">UPI ID</Label>
                <Input id="upiId" placeholder="username@bankname" />
              </div>
            )}

            {/* Wallet Selection */}
            {newMethodType === 'wallet' && (
              <div className="space-y-2">
                {['Paytm', 'PhonePe', 'Amazon Pay', 'Mobikwik'].map((wallet) => (
                  <button
                    key={wallet}
                    type="button"
                    className="w-full flex items-center justify-between p-3 rounded-lg border hover:border-blue-600 hover:bg-blue-50 transition-all"
                  >
                    <span className="font-medium">{wallet}</span>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </button>
                ))}
              </div>
            )}

            {/* Net Banking */}
            {newMethodType === 'netbanking' && (
              <div>
                <Label htmlFor="bank">Select Bank</Label>
                <select
                  id="bank"
                  className="w-full p-2 rounded-lg border border-gray-300 focus:border-blue-600 focus:outline-none"
                >
                  <option value="">Choose your bank</option>
                  <option value="sbi">State Bank of India</option>
                  <option value="hdfc">HDFC Bank</option>
                  <option value="icici">ICICI Bank</option>
                  <option value="axis">Axis Bank</option>
                  <option value="pnb">Punjab National Bank</option>
                </select>
              </div>
            )}

            <div className="flex gap-2 mt-4">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowNewMethod(false)}
              >
                Cancel
              </Button>
              <Button className="flex-1 text-white" style={{ backgroundColor: '#2563EB' }}>
                Save & Use
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
