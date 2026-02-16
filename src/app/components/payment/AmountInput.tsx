import React, { useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';

interface AmountInputProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  suggestedAmounts?: number[];
  min?: number;
  max?: number;
  currency?: string;
}

export const AmountInput: React.FC<AmountInputProps> = ({
  value,
  onChange,
  label = "Enter amount to pay",
  suggestedAmounts = [500, 1000, 2000, 5000],
  min = 10,
  max = 50000,
  currency = "₹"
}) => {
  const [error, setError] = useState<string>("");

  const handleAmountChange = (newValue: string) => {
    // Remove non-numeric characters except decimal
    const cleanValue = newValue.replace(/[^\d.]/g, '');
    
    // Validate
    const numValue = parseFloat(cleanValue);
    if (cleanValue && numValue < min) {
      setError(`Minimum amount is ${currency}${min}`);
    } else if (cleanValue && numValue > max) {
      setError(`Maximum amount is ${currency}${max.toLocaleString()}`);
    } else {
      setError("");
    }
    
    onChange(cleanValue);
  };

  const setQuickAmount = (amount: number) => {
    onChange(amount.toString());
    setError("");
  };

  return (
    <div className="space-y-3">
      <Label className="text-base font-medium">{label}</Label>
      
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-semibold text-gray-700">
          {currency}
        </span>
        <Input
          type="text"
          inputMode="numeric"
          value={value}
          onChange={(e) => handleAmountChange(e.target.value)}
          placeholder="0"
          className="text-3xl font-bold pl-12 pr-4 h-16 text-center"
        />
      </div>
      
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
      
      <div className="flex gap-2 flex-wrap">
        {suggestedAmounts.map((amount) => (
          <Button
            key={amount}
            type="button"
            variant={value === amount.toString() ? "default" : "outline"}
            onClick={() => setQuickAmount(amount)}
            className="flex-1 min-w-[80px]"
          >
            {currency}{amount}
          </Button>
        ))}
      </div>
    </div>
  );
};
