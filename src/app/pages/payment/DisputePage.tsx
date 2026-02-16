import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../../components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Badge } from '../../components/ui/badge';
import { Separator } from '../../components/ui/separator';
import { RadioGroup, RadioGroupItem } from '../../components/ui/radio-group';
import { usePayment } from '../../context/PaymentContext';
import {
  AlertTriangle, Upload, FileText, MessageSquare,
  AlertCircle, CheckCircle, Clock, ArrowLeft
} from 'lucide-react';
import { toast } from 'sonner';

export const DisputePage: React.FC = () => {
  const navigate = useNavigate();
  const { transactions } = usePayment();
  const [selectedTransaction, setSelectedTransaction] = useState('');
  const [disputeReason, setDisputeReason] = useState('');
  const [description, setDescription] = useState('');
  const [evidence, setEvidence] = useState<File[]>([]);

  const eligibleTransactions = transactions.filter(
    t => t.status === 'completed' && t.type === 'payment'
  );

  const disputeReasons = [
    'Work not completed as agreed',
    'Poor quality of work',
    'Labour did not show up',
    'Overcharged amount',
    'Damaged property',
    'Safety concerns',
    'Other issue'
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setEvidence([...evidence, ...files]);
    toast.success(`${files.length} file(s) uploaded`);
  };

  const handleSubmitDispute = () => {
    if (!selectedTransaction) {
      toast.error('Please select a transaction');
      return;
    }
    if (!disputeReason) {
      toast.error('Please select a dispute reason');
      return;
    }
    if (!description.trim()) {
      toast.error('Please provide a detailed description');
      return;
    }

    toast.success('Dispute submitted successfully! Our team will review within 24-48 hours.');
    setTimeout(() => {
      navigate('/employer/payments');
    }, 2000);
  };

  const selectedTxn = transactions.find(t => t.id === selectedTransaction);

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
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
            <h1 className="text-3xl font-bold">Raise a Dispute</h1>
            <p className="text-gray-600">Report an issue with your transaction</p>
          </div>
        </div>

        {/* Warning Banner */}
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="pt-6">
            <div className="flex gap-3">
              <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-orange-900 mb-1">Important Information</p>
                <p className="text-orange-700">
                  Disputes are reviewed within 24-48 hours. Please provide detailed information and evidence
                  to support your claim. Both parties will be contacted during the investigation.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Dispute Form */}
        <Card>
          <CardHeader>
            <CardTitle>Dispute Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Select Transaction */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Select Transaction *</Label>
              <RadioGroup value={selectedTransaction} onValueChange={setSelectedTransaction}>
                {eligibleTransactions.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <FileText className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                    <p>No eligible transactions found</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {eligibleTransactions.map((txn) => (
                      <label
                        key={txn.id}
                        className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          selectedTransaction === txn.id
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <RadioGroupItem value={txn.id} id={txn.id} className="mt-1" />
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-semibold">{txn.labourName}</p>
                              <p className="text-sm text-gray-600">{txn.jobTitle}</p>
                              <p className="text-xs text-gray-500 mt-1 font-mono">{txn.transactionId}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">{txn.currency}{txn.totalAmount.toFixed(2)}</p>
                              <p className="text-xs text-gray-500">{txn.date}</p>
                            </div>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                )}
              </RadioGroup>
            </div>

            <Separator />

            {/* Dispute Reason */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Reason for Dispute *</Label>
              <RadioGroup value={disputeReason} onValueChange={setDisputeReason}>
                <div className="grid md:grid-cols-2 gap-2">
                  {disputeReasons.map((reason) => (
                    <label
                      key={reason}
                      className={`flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        disputeReason === reason
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <RadioGroupItem value={reason} id={reason} />
                      <span className="text-sm">{reason}</span>
                    </label>
                  ))}
                </div>
              </RadioGroup>
            </div>

            <Separator />

            {/* Description */}
            <div className="space-y-3">
              <Label htmlFor="description" className="text-base font-semibold">
                Detailed Description *
              </Label>
              <Textarea
                id="description"
                placeholder="Please provide a detailed explanation of the issue. Include dates, times, and any relevant information..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={6}
                className="resize-none"
              />
              <p className="text-xs text-gray-500">
                {description.length}/1000 characters
              </p>
            </div>

            <Separator />

            {/* Upload Evidence */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Upload Evidence (Optional)</Label>
              <p className="text-sm text-gray-600">
                Upload photos, videos, or documents that support your dispute (Max 5 files, 10MB each)
              </p>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-600 transition-colors">
                <input
                  type="file"
                  id="evidence-upload"
                  multiple
                  accept="image/*,video/*,.pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <label htmlFor="evidence-upload" className="cursor-pointer">
                  <Upload className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                  <p className="font-medium text-gray-700">Click to upload files</p>
                  <p className="text-sm text-gray-500">or drag and drop</p>
                </label>
              </div>

              {evidence.length > 0 && (
                <div className="space-y-2">
                  {evidence.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                    >
                      <FileText className="w-5 h-5 text-gray-400" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{file.name}</p>
                        <p className="text-xs text-gray-500">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setEvidence(evidence.filter((_, i) => i !== index))}
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Dispute Process Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              What Happens Next?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-sm font-semibold text-blue-600">1</span>
                </div>
                <div>
                  <p className="font-medium">Review Submission</p>
                  <p className="text-sm text-gray-600">
                    Our team will review your dispute within 24 hours and contact you for any additional information.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-sm font-semibold text-blue-600">2</span>
                </div>
                <div>
                  <p className="font-medium">Investigation</p>
                  <p className="text-sm text-gray-600">
                    Both parties will be contacted. Evidence will be reviewed and verified independently.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-sm font-semibold text-blue-600">3</span>
                </div>
                <div>
                  <p className="font-medium">Resolution</p>
                  <p className="text-sm text-gray-600">
                    A decision will be made within 7 business days. You'll be notified of the outcome via email and SMS.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => navigate(-1)}
          >
            Cancel
          </Button>
          <Button
            className="flex-1 text-white"
            style={{ backgroundColor: '#EF4444' }}
            onClick={handleSubmitDispute}
          >
            <AlertCircle className="w-4 h-4 mr-2" />
            Submit Dispute
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};
