import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Download, Share2, Printer } from 'lucide-react';
import { toast } from 'sonner';

interface InvoiceProps {
  transactionId: string;
  invoiceNumber: string;
  date: string;
  amount: number;
  platformFee: number;
  gst: number;
  totalAmount: number;
  currency?: string;
  labourName?: string;
  labourId?: string;
  jobTitle?: string;
  employerName?: string;
  employerAddress?: string;
  paymentMethod?: string;
}

export const Invoice: React.FC<InvoiceProps> = ({
  transactionId,
  invoiceNumber,
  date,
  amount,
  platformFee,
  gst,
  totalAmount,
  currency = '₹',
  labourName,
  labourId,
  jobTitle,
  employerName = 'ABC Construction Co.',
  employerAddress = '123 Business Street, City - 400001',
  paymentMethod
}) => {
  const handleDownload = () => {
    toast.success('Invoice downloaded successfully!');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    toast.success('Invoice shared successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Action Buttons */}
      <div className="flex gap-2 mb-6 print:hidden">
        <Button variant="outline" onClick={handleDownload}>
          <Download className="w-4 h-4 mr-2" />
          Download PDF
        </Button>
        <Button variant="outline" onClick={handlePrint}>
          <Printer className="w-4 h-4 mr-2" />
          Print
        </Button>
        <Button variant="outline" onClick={handleShare}>
          <Share2 className="w-4 h-4 mr-2" />
          Share
        </Button>
      </div>

      {/* Invoice Content */}
      <Card className="print:shadow-none">
        <CardContent className="p-8">
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2" style={{ color: '#2563EB' }}>
                LabourConnect
              </h1>
              <p className="text-sm text-gray-600">
                Labour Hiring Platform<br />
                support@labourconnect.com<br />
                +91 1800-XXX-XXXX
              </p>
            </div>
            <div className="text-right">
              <h2 className="text-2xl font-bold mb-2">INVOICE</h2>
              <p className="text-sm text-gray-600">
                <span className="font-semibold">Invoice #:</span> {invoiceNumber}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-semibold">Date:</span> {date}
              </p>
            </div>
          </div>

          <div className="border-t border-gray-200 my-6" />

          {/* Bill To / Bill From */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-2">BILLED TO</h3>
              <p className="text-sm">
                {employerName}<br />
                {employerAddress}
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">SERVICE PROVIDED BY</h3>
              <p className="text-sm">
                {labourName}<br />
                {labourId && <span className="text-gray-600">ID: {labourId}</span>}
              </p>
            </div>
          </div>

          {/* Job Details */}
          {jobTitle && (
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold mb-2">JOB DETAILS</h3>
              <p className="text-sm">{jobTitle}</p>
            </div>
          )}

          {/* Invoice Table */}
          <div className="mb-6">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="text-left py-3 font-semibold">Description</th>
                  <th className="text-right py-3 font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="py-3">Service Amount</td>
                  <td className="text-right py-3">{currency}{amount.toFixed(2)}</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-3">Platform Fee (5%)</td>
                  <td className="text-right py-3">{currency}{platformFee.toFixed(2)}</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-3">GST (18% on Platform Fee)</td>
                  <td className="text-right py-3">{currency}{gst.toFixed(2)}</td>
                </tr>
                <tr className="border-t-2 border-gray-300">
                  <td className="py-4 font-bold text-lg">TOTAL AMOUNT</td>
                  <td className="text-right py-4 font-bold text-xl" style={{ color: '#2563EB' }}>
                    {currency}{totalAmount.toFixed(2)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Payment Details */}
          <div className="bg-green-50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-green-800">PAYMENT STATUS</p>
                <p className="text-sm text-green-700">Paid Successfully</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Transaction ID</p>
                <p className="font-mono text-sm font-semibold">{transactionId}</p>
              </div>
            </div>
            {paymentMethod && (
              <p className="text-sm text-gray-600 mt-2">
                Payment Method: {paymentMethod}
              </p>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 pt-6">
            <p className="text-sm text-gray-600 mb-4">
              <strong>Terms & Conditions:</strong><br />
              1. Payment is held in escrow until job completion is confirmed.<br />
              2. Refunds are processed as per platform policy.<br />
              3. For any disputes, please contact our support team within 7 days.
            </p>
            <p className="text-xs text-gray-500 text-center">
              This is a computer-generated invoice and does not require a signature.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
