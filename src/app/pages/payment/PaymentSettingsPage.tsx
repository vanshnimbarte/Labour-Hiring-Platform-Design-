import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Switch } from '../../components/ui/switch';
import { Separator } from '../../components/ui/separator';
import { Badge } from '../../components/ui/badge';
import {
  CreditCard, Plus, Trash2, Lock, Shield, Bell,
  Mail, Smartphone, CheckCircle, Edit2
} from 'lucide-react';
import { toast } from 'sonner';

export const PaymentSettingsPage: React.FC = () => {
  const [autoPayEnabled, setAutoPayEnabled] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailReceipts, setEmailReceipts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);

  const savedPaymentMethods = [
    {
      id: '1',
      type: 'card',
      name: 'Visa Debit Card',
      details: '**** **** **** 4532',
      expiry: '12/25',
      primary: true
    },
    {
      id: '2',
      type: 'upi',
      name: 'Google Pay',
      details: 'user@okaxis',
      primary: false
    }
  ];

  const handleRemoveMethod = (id: string) => {
    toast.success('Payment method removed successfully');
  };

  const handleSetPrimary = (id: string) => {
    toast.success('Primary payment method updated');
  };

  const handleSaveSettings = () => {
    toast.success('Payment settings saved successfully!');
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Payment Settings</h1>
          <p className="text-gray-600">Manage your payment methods and preferences</p>
        </div>

        {/* Saved Payment Methods */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Saved Payment Methods</CardTitle>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add New
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {savedPaymentMethods.map((method) => (
              <div
                key={method.id}
                className="flex items-center gap-4 p-4 border rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  {method.type === 'card' ? (
                    <CreditCard className="w-6 h-6 text-blue-600" />
                  ) : (
                    <Smartphone className="w-6 h-6 text-blue-600" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold">{method.name}</p>
                    {method.primary && (
                      <Badge className="bg-green-100 text-green-700 text-xs">Primary</Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{method.details}</p>
                  {method.expiry && (
                    <p className="text-xs text-gray-500 mt-1">Expires: {method.expiry}</p>
                  )}
                </div>

                <div className="flex gap-2">
                  {!method.primary && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSetPrimary(method.id)}
                    >
                      Set Primary
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveMethod(method.id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Auto-Pay Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Auto-Pay Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <p className="font-medium">Enable Auto-Pay</p>
                </div>
                <p className="text-sm text-gray-600">
                  Automatically pay recurring workers on scheduled dates
                </p>
              </div>
              <Switch
                checked={autoPayEnabled}
                onCheckedChange={setAutoPayEnabled}
              />
            </div>

            {autoPayEnabled && (
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-700">
                  <strong>Note:</strong> Auto-pay will use your primary payment method.
                  You'll receive a notification before each automatic payment.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Notification Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notification Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="font-medium">Payment Notifications</p>
                  <p className="text-sm text-gray-600">Get notified about all payment activities</p>
                </div>
              </div>
              <Switch
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="font-medium">Email Receipts</p>
                  <p className="text-sm text-gray-600">Receive payment receipts via email</p>
                </div>
              </div>
              <Switch
                checked={emailReceipts}
                onCheckedChange={setEmailReceipts}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="font-medium">SMS Alerts</p>
                  <p className="text-sm text-gray-600">Get SMS alerts for large transactions</p>
                </div>
              </div>
              <Switch
                checked={smsAlerts}
                onCheckedChange={setSmsAlerts}
              />
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Security Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <Label>Payment PIN</Label>
              <div className="flex gap-3">
                <Input
                  type="password"
                  placeholder="****"
                  maxLength={4}
                  className="max-w-[120px]"
                />
                <Button variant="outline">
                  <Edit2 className="w-4 h-4 mr-2" />
                  Change PIN
                </Button>
              </div>
              <p className="text-xs text-gray-500">
                A 4-digit PIN is required for transactions above ₹5,000
              </p>
            </div>

            <Separator />

            <div className="space-y-3">
              <Label>Two-Factor Authentication</Label>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Lock className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-sm">2FA Enabled</p>
                    <p className="text-xs text-gray-600">Extra security for your transactions</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-700">Active</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transaction Limits */}
        <Card>
          <CardHeader>
            <CardTitle>Transaction Limits</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Daily Limit</span>
                <span className="font-semibold">₹50,000 / ₹50,000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }} />
              </div>
              <p className="text-xs text-gray-500">₹32,500 spent today</p>
            </div>

            <Separator />

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Monthly Limit</span>
                <span className="font-semibold">₹500,000 / ₹500,000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '42%' }} />
              </div>
              <p className="text-xs text-gray-500">₹210,000 spent this month</p>
            </div>

            <Button variant="outline" size="sm" className="mt-4">
              Request Limit Increase
            </Button>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex gap-3">
          <Button
            className="flex-1 text-white h-12"
            style={{ backgroundColor: '#10B981' }}
            onClick={handleSaveSettings}
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Save Settings
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};
