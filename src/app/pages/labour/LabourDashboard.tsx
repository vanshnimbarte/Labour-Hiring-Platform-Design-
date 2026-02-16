import React from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Switch } from '../../components/ui/switch';
import { useAuth } from '../../context/AuthContext';
import {
  Briefcase, DollarSign, Star, Clock, CheckCircle, XCircle,
  TrendingUp, Calendar, MapPin, Phone, MessageSquare
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const earningsData = [
  { day: 'Mon', amount: 120 },
  { day: 'Tue', amount: 180 },
  { day: 'Wed', amount: 150 },
  { day: 'Thu', amount: 200 },
  { day: 'Fri', amount: 170 },
  { day: 'Sat', amount: 220 },
  { day: 'Sun', amount: 0 },
];

const jobRequests = [
  {
    id: '1',
    title: 'Plumbing Repair - Kitchen Sink',
    employer: 'John Smith',
    employerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
    location: '123 Main St, Downtown',
    rate: '$25/hour',
    duration: '2-3 hours',
    date: 'Today, 2:00 PM',
    distance: '1.2 km away',
    urgent: true
  },
  {
    id: '2',
    title: 'Bathroom Pipe Installation',
    employer: 'ABC Construction',
    employerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=abc',
    location: '456 Oak Avenue',
    rate: '$30/hour',
    duration: '4-5 hours',
    date: 'Tomorrow, 9:00 AM',
    distance: '3.5 km away',
    urgent: false
  },
  {
    id: '3',
    title: 'Water Heater Repair',
    employer: 'Sarah Johnson',
    employerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    location: '789 Pine Street',
    rate: '$28/hour',
    duration: '2 hours',
    date: 'Feb 10, 11:00 AM',
    distance: '2.8 km away',
    urgent: false
  },
];

const upcomingJobs = [
  {
    id: '1',
    title: 'Kitchen Renovation',
    employer: 'Mike Davis',
    time: '9:00 AM - 5:00 PM',
    date: 'Today',
    status: 'confirmed'
  },
  {
    id: '2',
    title: 'Emergency Plumbing',
    employer: 'Lisa Brown',
    time: '2:00 PM - 4:00 PM',
    date: 'Tomorrow',
    status: 'confirmed'
  },
];

export const LabourDashboard: React.FC = () => {
  const { user } = useAuth();
  const [isAvailable, setIsAvailable] = React.useState(true);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
          <p className="text-gray-600">Here's what's happening with your jobs today.</p>
        </div>

        {/* Availability Toggle */}
        <Card className="border-2" style={{ borderColor: isAvailable ? '#10B981' : '#EF4444' }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: isAvailable ? '#10B98115' : '#EF444415' }}
                >
                  <Clock className="w-6 h-6" style={{ color: isAvailable ? '#10B981' : '#EF4444' }} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">
                    You are {isAvailable ? 'Available' : 'Unavailable'} for Work
                  </h3>
                  <p className="text-sm text-gray-600">
                    {isAvailable
                      ? 'Great! Employers can see your profile and send you job requests.'
                      : 'You are currently offline. Turn on availability to receive job requests.'}
                  </p>
                </div>
              </div>
              <Switch
                checked={isAvailable}
                onCheckedChange={setIsAvailable}
                className="data-[state=checked]:bg-green-500"
              />
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2563EB15' }}>
                  <Briefcase className="w-6 h-6" style={{ color: '#2563EB' }} />
                </div>
                <Badge className="text-white" style={{ backgroundColor: '#10B981' }}>
                  +12%
                </Badge>
              </div>
              <p className="text-gray-600 text-sm mb-1">Jobs Completed</p>
              <p className="text-3xl font-bold">248</p>
              <p className="text-xs text-gray-500 mt-1">24 this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#10B98115' }}>
                  <DollarSign className="w-6 h-6" style={{ color: '#10B981' }} />
                </div>
                <Badge className="text-white" style={{ backgroundColor: '#10B981' }}>
                  +8%
                </Badge>
              </div>
              <p className="text-gray-600 text-sm mb-1">Total Earnings</p>
              <p className="text-3xl font-bold">$8,450</p>
              <p className="text-xs text-gray-500 mt-1">$1,040 this week</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#F59E0B15' }}>
                  <Star className="w-6 h-6" style={{ color: '#F59E0B' }} />
                </div>
                <Badge className="text-white" style={{ backgroundColor: '#10B981' }}>
                  +0.2
                </Badge>
              </div>
              <p className="text-gray-600 text-sm mb-1">Current Rating</p>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold">4.8</p>
                <p className="text-sm text-gray-500">/ 5.0</p>
              </div>
              <p className="text-xs text-gray-500 mt-1">Based on 186 reviews</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#8B5CF615' }}>
                  <TrendingUp className="w-6 h-6" style={{ color: '#8B5CF6' }} />
                </div>
                <Badge className="text-white" style={{ backgroundColor: isAvailable ? '#10B981' : '#6B7280' }}>
                  {isAvailable ? 'Online' : 'Offline'}
                </Badge>
              </div>
              <p className="text-gray-600 text-sm mb-1">Profile Views</p>
              <p className="text-3xl font-bold">342</p>
              <p className="text-xs text-gray-500 mt-1">48 today</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Job Requests */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    Recent Job Requests
                    <Badge className="text-white" style={{ backgroundColor: '#EF4444' }}>
                      {jobRequests.length} New
                    </Badge>
                  </CardTitle>
                  <Link to="/labour/jobs">
                    <Button variant="ghost" size="sm">View All</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {jobRequests.map((job) => (
                  <div key={job.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={job.employerAvatar} alt={job.employer} />
                        <AvatarFallback>{job.employer.charAt(0)}</AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold">{job.title}</h4>
                              {job.urgent && (
                                <Badge className="text-white text-xs" style={{ backgroundColor: '#EF4444' }}>
                                  Urgent
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">{job.employer}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold" style={{ color: '#10B981' }}>{job.rate}</p>
                            <p className="text-xs text-gray-500">{job.duration}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-1 mb-3">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin className="w-4 h-4" />
                            <span>{job.location} • {job.distance}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar className="w-4 h-4" />
                            <span>{job.date}</span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" className="flex-1 text-white" style={{ backgroundColor: '#10B981' }}>
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Accept
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1">
                            View Details
                          </Button>
                          <Button size="sm" variant="outline">
                            <XCircle className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Earnings Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Earnings This Week</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={earningsData}>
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
                    <Bar dataKey="amount" fill="#10B981" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Today's Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Today's Schedule
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {upcomingJobs.map((job) => (
                  <div key={job.id} className="border-l-4 pl-3 py-2" style={{ borderColor: '#2563EB' }}>
                    <p className="font-semibold text-sm">{job.title}</p>
                    <p className="text-xs text-gray-600">{job.employer}</p>
                    <p className="text-xs text-gray-500 mt-1">{job.time}</p>
                  </div>
                ))}
                {upcomingJobs.length === 0 && (
                  <p className="text-sm text-gray-500 text-center py-4">
                    No jobs scheduled for today
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Profile Completion */}
            <Card>
              <CardHeader>
                <CardTitle>Profile Completion</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>85% Complete</span>
                      <span className="text-gray-500">Almost there!</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: '85%', backgroundColor: '#10B981' }} />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">✓ Basic Info</span>
                      <CheckCircle className="w-4 h-4" style={{ color: '#10B981' }} />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">✓ Skills Added</span>
                      <CheckCircle className="w-4 h-4" style={{ color: '#10B981' }} />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">✓ ID Verified</span>
                      <CheckCircle className="w-4 h-4" style={{ color: '#10B981' }} />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Add Portfolio Photos</span>
                      <Button size="sm" variant="ghost" asChild>
                        <Link to="/labour/profile">Add</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link to="/labour/jobs">
                  <Button className="w-full justify-start text-white" style={{ backgroundColor: '#2563EB' }}>
                    <Briefcase className="w-4 h-4 mr-2" />
                    Browse Jobs
                  </Button>
                </Link>
                <Link to="/labour/earnings">
                  <Button variant="outline" className="w-full justify-start">
                    <DollarSign className="w-4 h-4 mr-2" />
                    View Earnings
                  </Button>
                </Link>
                <Link to="/labour/profile">
                  <Button variant="outline" className="w-full justify-start">
                    <Star className="w-4 h-4 mr-2" />
                    Update Profile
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
