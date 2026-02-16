import React from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { useAuth } from '../../context/AuthContext';
import {
  Briefcase, DollarSign, Users, TrendingUp, Calendar, MapPin,
  Clock, Star, MessageSquare, Phone, CheckCircle, Plus
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const spendingData = [
  { month: 'Aug', amount: 1200 },
  { month: 'Sep', amount: 1800 },
  { month: 'Oct', amount: 1500 },
  { month: 'Nov', amount: 2200 },
  { month: 'Dec', amount: 1900 },
  { month: 'Jan', amount: 2400 },
];

const activeBookings = [
  {
    id: '1',
    labourName: 'Rajesh Kumar',
    labourAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rajesh',
    rating: 4.9,
    jobTitle: 'Bathroom Renovation',
    location: '123 Main St',
    startTime: '9:00 AM',
    status: 'in-progress',
    progress: 65
  },
  {
    id: '2',
    labourName: 'Mohammed Ali',
    labourAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mohammed',
    rating: 4.8,
    jobTitle: 'Kitchen Plumbing',
    location: '456 Oak Ave',
    startTime: '2:00 PM',
    status: 'scheduled',
    progress: 0
  },
];

const recentActivity = [
  { action: 'Job completed', details: 'Electrical Repair - John Doe', time: '2 hours ago', icon: CheckCircle, color: '#10B981' },
  { action: 'New booking', details: 'Plumbing Work - Sarah Smith', time: '5 hours ago', icon: Briefcase, color: '#2563EB' },
  { action: 'Payment processed', details: '$150 - Invoice #1234', time: '1 day ago', icon: DollarSign, color: '#10B981' },
  { action: 'Review submitted', details: '5 stars for Mike Johnson', time: '2 days ago', icon: Star, color: '#F59E0B' },
];

const upcomingBookings = [
  {
    id: '1',
    date: 'Tomorrow',
    time: '10:00 AM',
    labour: 'James Wilson',
    job: 'Carpentry Work',
  },
  {
    id: '2',
    date: 'Feb 11',
    time: '2:00 PM',
    labour: 'Lisa Chen',
    job: 'Interior Painting',
  },
  {
    id: '3',
    date: 'Feb 12',
    time: '9:00 AM',
    labour: 'David Brown',
    job: 'Tile Installation',
  },
];

export const EmployerDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
            <p className="text-gray-600">Manage your bookings and find skilled workers</p>
          </div>
          <Link to="/employer/post-job">
            <Button size="lg" className="text-white" style={{ backgroundColor: '#2563EB' }}>
              <Plus className="w-5 h-5 mr-2" />
              Post a Job
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2563EB15' }}>
                  <Briefcase className="w-6 h-6" style={{ color: '#2563EB' }} />
                </div>
                <Badge className="text-white" style={{ backgroundColor: '#2563EB' }}>
                  2 Active
                </Badge>
              </div>
              <p className="text-gray-600 text-sm mb-1">Active Bookings</p>
              <p className="text-3xl font-bold">2</p>
              <p className="text-xs text-gray-500 mt-1">5 upcoming</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#10B98115' }}>
                  <DollarSign className="w-6 h-6" style={{ color: '#10B981' }} />
                </div>
                <Badge className="text-white" style={{ backgroundColor: '#10B981' }}>
                  +15%
                </Badge>
              </div>
              <p className="text-gray-600 text-sm mb-1">Total Spent</p>
              <p className="text-3xl font-bold">$12,450</p>
              <p className="text-xs text-gray-500 mt-1">$2,400 this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#F59E0B15' }}>
                  <Users className="w-6 h-6" style={{ color: '#F59E0B' }} />
                </div>
                <Badge variant="secondary">12 saved</Badge>
              </div>
              <p className="text-gray-600 text-sm mb-1">Favorite Workers</p>
              <p className="text-3xl font-bold">12</p>
              <p className="text-xs text-gray-500 mt-1">5 verified</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#8B5CF615' }}>
                  <TrendingUp className="w-6 h-6" style={{ color: '#8B5CF6' }} />
                </div>
                <Badge className="text-white" style={{ backgroundColor: '#10B981' }}>
                  +8
                </Badge>
              </div>
              <p className="text-gray-600 text-sm mb-1">Jobs Posted</p>
              <p className="text-3xl font-bold">48</p>
              <p className="text-xs text-gray-500 mt-1">8 this month</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Active Bookings */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Active Bookings</CardTitle>
                  <Link to="/employer/bookings">
                    <Button variant="ghost" size="sm">View All</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeBookings.map((booking) => (
                  <div key={booking.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex gap-4">
                      <Avatar className="w-14 h-14">
                        <AvatarImage src={booking.labourAvatar} alt={booking.labourName} />
                        <AvatarFallback>{booking.labourName.charAt(0)}</AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold">{booking.jobTitle}</h4>
                              <Badge
                                className="text-white text-xs"
                                style={{
                                  backgroundColor: booking.status === 'in-progress' ? '#10B981' : '#F59E0B'
                                }}
                              >
                                {booking.status === 'in-progress' ? 'In Progress' : 'Scheduled'}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600">{booking.labourName}</p>
                            <div className="flex items-center gap-1 text-sm">
                              <Star className="w-4 h-4 fill-current" style={{ color: '#F59E0B' }} />
                              <span>{booking.rating}</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2 mb-3">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin className="w-4 h-4" />
                            <span>{booking.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Clock className="w-4 h-4" />
                            <span>Started at {booking.startTime}</span>
                          </div>
                          
                          {booking.status === 'in-progress' && (
                            <div className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Progress</span>
                                <span className="font-medium">{booking.progress}%</span>
                              </div>
                              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all"
                                  style={{
                                    width: `${booking.progress}%`,
                                    backgroundColor: '#10B981'
                                  }}
                                />
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="flex-1">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Message
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1">
                            <Phone className="w-4 h-4 mr-1" />
                            Call
                          </Button>
                          <Button size="sm" className="flex-1 text-white" style={{ backgroundColor: '#2563EB' }}>
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {activeBookings.length === 0 && (
                  <div className="text-center py-12">
                    <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600 mb-4">No active bookings at the moment</p>
                    <Link to="/employer/find-labour">
                      <Button className="text-white" style={{ backgroundColor: '#2563EB' }}>
                        Find Workers
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Spending Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Spending Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={spendingData}>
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
                    <Line
                      type="monotone"
                      dataKey="amount"
                      stroke="#2563EB"
                      strokeWidth={3}
                      dot={{ fill: '#2563EB', r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => {
                    const Icon = activity.icon;
                    return (
                      <div key={index} className="flex items-start gap-4">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${activity.color}15` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: activity.color }} />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{activity.action}</p>
                          <p className="text-sm text-gray-600">{activity.details}</p>
                          <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Bookings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Upcoming Bookings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {upcomingBookings.map((booking) => (
                  <div key={booking.id} className="border-l-4 pl-3 py-2" style={{ borderColor: '#F59E0B' }}>
                    <p className="font-semibold text-sm">{booking.job}</p>
                    <p className="text-xs text-gray-600">{booking.labour}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {booking.date} at {booking.time}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link to="/employer/post-job">
                  <Button className="w-full justify-start text-white" style={{ backgroundColor: '#2563EB' }}>
                    <Plus className="w-4 h-4 mr-2" />
                    Post a New Job
                  </Button>
                </Link>
                <Link to="/employer/find-labour">
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="w-4 h-4 mr-2" />
                    Find Workers
                  </Button>
                </Link>
                <Link to="/employer/favorites">
                  <Button variant="outline" className="w-full justify-start">
                    <Star className="w-4 h-4 mr-2" />
                    My Favorites
                  </Button>
                </Link>
                <Link to="/employer/payments">
                  <Button variant="outline" className="w-full justify-start">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Payment History
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Tips Card */}
            <Card className="border-2" style={{ borderColor: '#2563EB' }}>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#2563EB15' }}>
                  <TrendingUp className="w-6 h-6" style={{ color: '#2563EB' }} />
                </div>
                <h4 className="font-semibold mb-2">Pro Tip</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Save your favorite workers for quick booking in the future. This helps build long-term relationships!
                </p>
                <Link to="/employer/find-labour">
                  <Button size="sm" variant="outline" className="w-full">
                    Find Workers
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
