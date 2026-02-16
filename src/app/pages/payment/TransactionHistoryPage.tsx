import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { usePayment } from '../../context/PaymentContext';
import {
  Search, Download, Filter, TrendingUp, DollarSign,
  Calendar, CheckCircle, XCircle, Clock, AlertTriangle,
  Receipt, ExternalLink, MoreVertical, RefreshCw
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';
import { toast } from 'sonner';

export const TransactionHistoryPage: React.FC = () => {
  const { transactions } = usePayment();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredTransactions = transactions.filter(txn => {
    const matchesSearch = txn.labourName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         txn.transactionId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         txn.jobTitle?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || txn.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const stats = {
    totalSpent: transactions
      .filter(t => t.type === 'payment' && t.status === 'completed')
      .reduce((sum, t) => sum + t.totalAmount, 0),
    totalRefunds: transactions
      .filter(t => t.type === 'refund' && t.status === 'completed')
      .reduce((sum, t) => sum + t.amount, 0),
    pendingAmount: transactions
      .filter(t => t.status === 'pending')
      .reduce((sum, t) => sum + t.totalAmount, 0),
    transactionsThisMonth: transactions.filter(t => {
      const txnDate = new Date(t.date);
      const now = new Date();
      return txnDate.getMonth() === now.getMonth() && txnDate.getFullYear() === now.getFullYear();
    }).length
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-orange-600" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'disputed':
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-orange-100 text-orange-700';
      case 'failed':
        return 'bg-red-100 text-red-700';
      case 'disputed':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const handleDownloadInvoice = (txn: any) => {
    toast.success(`Downloading invoice ${txn.invoice || txn.transactionId}`);
  };

  const handleViewDetails = (txn: any) => {
    toast.info('Opening transaction details...');
  };

  const handleRequestRefund = (txn: any) => {
    toast.info('Refund request initiated');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Transaction History</h1>
          <p className="text-gray-600">View and manage all your payment transactions</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Spent</p>
                  <p className="text-2xl font-bold" style={{ color: '#2563EB' }}>
                    ₹{stats.totalSpent.toFixed(2)}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Refunds</p>
                  <p className="text-2xl font-bold" style={{ color: '#10B981' }}>
                    ₹{stats.totalRefunds.toFixed(2)}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <RefreshCw className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Pending</p>
                  <p className="text-2xl font-bold" style={{ color: '#F59E0B' }}>
                    ₹{stats.pendingAmount.toFixed(2)}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">This Month</p>
                  <p className="text-2xl font-bold">{stats.transactionsThisMonth}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search by labour name, job title, or transaction ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transactions Tabs */}
        <Card>
          <CardHeader>
            <CardTitle>All Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="w-full justify-start mb-6">
                <TabsTrigger value="all" onClick={() => setFilterStatus('all')}>
                  All
                </TabsTrigger>
                <TabsTrigger value="completed" onClick={() => setFilterStatus('completed')}>
                  Completed
                </TabsTrigger>
                <TabsTrigger value="pending" onClick={() => setFilterStatus('pending')}>
                  Pending
                </TabsTrigger>
                <TabsTrigger value="failed" onClick={() => setFilterStatus('failed')}>
                  Failed
                </TabsTrigger>
                <TabsTrigger value="disputed" onClick={() => setFilterStatus('disputed')}>
                  Disputed
                </TabsTrigger>
              </TabsList>

              <TabsContent value={filterStatus} className="space-y-4">
                {filteredTransactions.length === 0 ? (
                  <div className="text-center py-12">
                    <Receipt className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No transactions found</h3>
                    <p className="text-gray-600">Try adjusting your search or filters</p>
                  </div>
                ) : (
                  filteredTransactions.map((txn) => (
                    <div
                      key={txn.id}
                      className="flex items-center gap-4 p-4 border rounded-lg hover:shadow-md transition-shadow"
                    >
                      {/* Status Icon */}
                      <div className="flex-shrink-0">
                        {getStatusIcon(txn.status)}
                      </div>

                      {/* Transaction Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold truncate">{txn.labourName || 'N/A'}</h3>
                              <Badge className={`text-xs ${getStatusColor(txn.status)}`}>
                                {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
                              </Badge>
                              {txn.type === 'refund' && (
                                <Badge variant="outline" className="text-xs">Refund</Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 truncate">{txn.jobTitle}</p>
                            <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                              <span className="font-mono">{txn.transactionId}</span>
                              <span>•</span>
                              <span>{txn.date} at {txn.time}</span>
                              <span>•</span>
                              <span>{txn.paymentMethod}</span>
                            </div>
                          </div>

                          {/* Amount */}
                          <div className="text-right flex-shrink-0">
                            <p className={`text-lg font-bold ${
                              txn.type === 'refund' ? 'text-green-600' : 'text-gray-900'
                            }`}>
                              {txn.type === 'refund' ? '+' : ''}{txn.currency}{txn.totalAmount.toFixed(2)}
                            </p>
                            {txn.status === 'completed' && txn.invoice && (
                              <Button
                                variant="link"
                                size="sm"
                                className="text-xs h-auto p-0"
                                onClick={() => handleDownloadInvoice(txn)}
                              >
                                <Download className="w-3 h-3 mr-1" />
                                Invoice
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Actions Menu */}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewDetails(txn)}>
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          {txn.invoice && (
                            <DropdownMenuItem onClick={() => handleDownloadInvoice(txn)}>
                              <Download className="w-4 h-4 mr-2" />
                              Download Invoice
                            </DropdownMenuItem>
                          )}
                          {txn.status === 'completed' && txn.type === 'payment' && (
                            <DropdownMenuItem onClick={() => handleRequestRefund(txn)}>
                              <RefreshCw className="w-4 h-4 mr-2" />
                              Request Refund
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  ))
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};
