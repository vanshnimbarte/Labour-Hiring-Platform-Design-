import React from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import {
  Users, Briefcase, DollarSign, TrendingUp, AlertCircle, CheckCircle,
  Clock, Shield, FileText, Activity
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const userGrowthData = [
  { month: 'Aug', labour: 1200, employer: 580 },
  { month: 'Sep', labour: 1450, employer: 680 },
  { month: 'Oct', labour: 1680, employer: 750 },
  { month: 'Nov', labour: 1920, employer: 820 },
  { month: 'Dec', labour: 2180, employer: 890 },
  { month: 'Jan', labour: 2450, employer: 980 },
];

const revenueData = [
  { day: 'Mon', revenue: 1200 },
  { day: 'Tue', revenue: 1800 },
  { day: 'Wed', revenue: 1500 },
  { day: 'Thu', revenue: 2200 },
  { day: 'Fri', revenue: 1900 },
  { day: 'Sat', revenue: 2400 },
  { day: 'Sun', revenue: 1600 },
];

const categoryDistribution = [
  { name: 'Plumbing', value: 350, color: '#2563EB' },
  { name: 'Electrical', value: 280, color: '#10B981' },
  { name: 'Carpentry', value: 240, color: '#F59E0B' },
  { name: 'Painting', value: 180, color: '#8B5CF6' },
  { name: 'Others', value: 150, color: '#6B7280' },
];

const pendingItems = [
  { type: 'User Verification', count: 24, color: '#F59E0B', icon: Shield },
  { type: 'Disputes', count: 8, color: '#EF4444', icon: AlertCircle },
  { type: 'Payment Issues', count: 5, color: '#F59E0B', icon: DollarSign },
  { type: 'Flagged Content', count: 12, color: '#EF4444', icon: FileText },
];

const recentUsers = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    email: 'rajesh@example.com',
    type: 'labour',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rajesh2',
    status: 'pending',
    joinedAt: '2 hours ago'
  },
  {
    id: '2',
    name: 'ABC Construction',
    email: 'contact@abc.com',
    type: 'employer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=abc2',
    status: 'active',
    joinedAt: '5 hours ago'
  },
  {
    id: '3',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    type: 'labour',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah2',
    status: 'pending',
    joinedAt: '1 day ago'
  },
];

const recentActivity = [
  { user: 'John Smith', action: 'completed a job', time: '5 min ago' },
  { user: 'ABC Corp', action: 'posted a new job', time: '15 min ago' },
  { user: 'Mike Johnson', action: 'received payment', time: '1 hour ago' },
  { user: 'Sarah Lee', action: 'joined the platform', time: '2 hours ago' },
  { user: 'Construction Co', action: 'hired a worker', time: '3 hours ago' },
];

export const AdminDashboard: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Platform Dashboard</h1>
          <p className="text-gray-600">Monitor and manage platform operations</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2563EB15' }}>
                  <Users className="w-6 h-6" style={{ color: '#2563EB' }} />
                </div>
                <Badge className="text-white" style={{ backgroundColor: '#10B981' }}>
                  +12%
                </Badge>
              </div>
              <p className="text-gray-600 text-sm mb-1">Total Users</p>
              <p className="text-3xl font-bold">12,450</p>
              <div className="flex gap-4 mt-2 text-xs">
                <span className="text-gray-500">Labour: 8,200</span>
                <span className="text-gray-500">Employers: 4,250</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#10B98115' }}>
                  <Briefcase className="w-6 h-6" style={{ color: '#10B981' }} />
                </div>
                <Badge className="text-white" style={{ backgroundColor: '#2563EB' }}>
                  124 Today
                </Badge>
              </div>
              <p className="text-gray-600 text-sm mb-1">Active Bookings</p>
              <p className="text-3xl font-bold">856</p>
              <p className="text-xs text-gray-500 mt-1">52,340 total completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#F59E0B15' }}>
                  <DollarSign className="w-6 h-6" style={{ color: '#10B981' }} />
                </div>
                <Badge className="text-white" style={{ backgroundColor: '#10B981' }}>
                  +18%
                </Badge>
              </div>
              <p className="text-gray-600 text-sm mb-1">Revenue (Month)</p>
              <p className="text-3xl font-bold">$124.5K</p>
              <p className="text-xs text-gray-500 mt-1">Commission: $12.4K</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#8B5CF615' }}>
                  <TrendingUp className="w-6 h-6" style={{ color: '#8B5CF6' }} />
                </div>
                <Badge className="text-white" style={{ backgroundColor: '#10B981' }}>
                  Excellent
                </Badge>
              </div>
              <p className="text-gray-600 text-sm mb-1">Platform Rating</p>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold">4.7</p>
                <p className="text-sm text-gray-500">/ 5.0</p>
              </div>
              <p className="text-xs text-gray-500 mt-1">Based on 8,450 reviews</p>
            </CardContent>
          </Card>
        </div>

        {/* Pending Items Alert */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {pendingItems.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.type}
                className="border-l-4 cursor-pointer hover:shadow-lg transition-shadow"
                style={{ borderColor: item.color }}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${item.color}15` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: item.color }} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">{item.type}</p>
                        <p className="text-2xl font-bold">{item.count}</p>
                      </div>
                    </div>
                    <Badge className="text-white" style={{ backgroundColor: item.color }}>
                      Pending
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Charts */}
          <div className="lg:col-span-2 space-y-6">
            {/* User Growth Chart */}
            <Card>
              <CardHeader>
                <CardTitle>User Growth Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={userGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" stroke="#6B7280" />
                    <YAxis stroke="#6B7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #E5E7EB',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="labour"
                      stroke="#2563EB"
                      strokeWidth={3}
                      name="Labour Users"
                    />
                    <Line
                      type="monotone"
                      dataKey="employer"
                      stroke="#F59E0B"
                      strokeWidth={3}
                      name="Employers"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Revenue Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue This Week</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="day" stroke="#6B7280" />
                    <YAxis stroke="#6B7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #E5E7EB',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="revenue" fill="#10B981" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Recent Users */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Recent Users</CardTitle>
                  <Link to="/admin/users">
                    <Button variant="ghost" size="sm">View All</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={user.avatar} alt={user.name} />
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{user.name}</p>
                          <p className="text-xs text-gray-600">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="capitalize">
                          {user.type}
                        </Badge>
                        <Badge
                          className="text-white"
                          style={{
                            backgroundColor: user.status === 'active' ? '#10B981' : '#F59E0B'
                          }}
                        >
                          {user.status}
                        </Badge>
                        <span className="text-xs text-gray-500">{user.joinedAt}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Category Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Job Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={categoryDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-4">
                  {categoryDistribution.map((cat) => (
                    <div key={cat.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: cat.color }}
                        />
                        <span>{cat.name}</span>
                      </div>
                      <span className="font-medium">{cat.value} jobs</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* System Health */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  System Health
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Server Status</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#10B981' }} />
                    <span className="text-sm font-medium">Operational</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Database</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#10B981' }} />
                    <span className="text-sm font-medium">Healthy</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Payment Gateway</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#10B981' }} />
                    <span className="text-sm font-medium">Connected</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">API Response</span>
                  <span className="text-sm font-medium">45ms avg</span>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full mt-2" style={{ backgroundColor: '#2563EB' }} />
                      <div className="flex-1">
                        <p className="text-sm">
                          <span className="font-medium">{activity.user}</span>{' '}
                          <span className="text-gray-600">{activity.action}</span>
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link to="/admin/verifications">
                  <Button variant="outline" className="w-full justify-start">
                    <Shield className="w-4 h-4 mr-2" />
                    Review Verifications (24)
                  </Button>
                </Link>
                <Link to="/admin/disputes">
                  <Button variant="outline" className="w-full justify-start">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    Handle Disputes (8)
                  </Button>
                </Link>
                <Link to="/admin/analytics">
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Analytics
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
