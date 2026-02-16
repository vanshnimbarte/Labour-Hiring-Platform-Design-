import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Home, Briefcase, User, Settings, LogOut, Bell, MessageSquare,
  Search, Menu, X, Calendar, DollarSign, Star, Users, BarChart3,
  FileText, Shield, Package
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Badge } from '../ui/badge';

export const DashboardNav: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout, userType } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Navigation items based on user type
  const getNavItems = () => {
    if (userType === 'labour') {
      return [
        { icon: Home, label: 'Dashboard', path: '/labour/dashboard' },
        { icon: Briefcase, label: 'Find Jobs', path: '/labour/jobs' },
        { icon: Calendar, label: 'My Jobs', path: '/labour/my-jobs' },
        { icon: DollarSign, label: 'Earnings', path: '/labour/earnings' },
        { icon: Calendar, label: 'Availability', path: '/labour/availability' },
        { icon: Star, label: 'Reviews', path: '/labour/reviews' },
        { icon: User, label: 'Profile', path: '/labour/profile' },
      ];
    } else if (userType === 'employer') {
      return [
        { icon: Home, label: 'Dashboard', path: '/employer/dashboard' },
        { icon: Briefcase, label: 'Post a Job', path: '/employer/post-job' },
        { icon: Search, label: 'Find Labour', path: '/employer/find-labour' },
        { icon: Calendar, label: 'My Bookings', path: '/employer/bookings' },
        { icon: Star, label: 'Favorites', path: '/employer/favorites' },
        { icon: DollarSign, label: 'Payments', path: '/employer/payments' },
        { icon: User, label: 'Company Profile', path: '/employer/profile' },
      ];
    } else if (userType === 'admin') {
      return [
        { icon: Home, label: 'Dashboard', path: '/admin/dashboard' },
        { icon: Users, label: 'Users', path: '/admin/users' },
        { icon: Shield, label: 'Verifications', path: '/admin/verifications' },
        { icon: Briefcase, label: 'Bookings', path: '/admin/bookings' },
        { icon: FileText, label: 'Disputes', path: '/admin/disputes' },
        { icon: DollarSign, label: 'Payments', path: '/admin/payments' },
        { icon: Package, label: 'Content', path: '/admin/content' },
        { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
      ];
    }
    return [];
  };

  const navItems = getNavItems();

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-50">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left: Logo and Menu Toggle */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-lg hover:bg-gray-100 lg:hidden"
              >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              
              <Link to="/" className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2563EB' }}>
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold hidden sm:block" style={{ color: '#1F2937' }}>
                  LabourConnect
                </span>
              </Link>
            </div>

            {/* Right: Search, Notifications, Messages, Profile */}
            <div className="flex items-center gap-3">
              {/* Search Bar - Hidden on mobile */}
              <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-4 py-2 w-64">
                <Search className="w-4 h-4 text-gray-500 mr-2" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent border-none outline-none w-full text-sm"
                />
              </div>

              {/* Notifications */}
              <Link to={`/${userType}/notifications`}>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="w-5 h-5" />
                  <Badge
                    className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs"
                    style={{ backgroundColor: '#EF4444' }}
                  >
                    3
                  </Badge>
                </Button>
              </Link>

              {/* Messages */}
              <Link to={`/${userType}/messages`}>
                <Button variant="ghost" size="icon" className="relative">
                  <MessageSquare className="w-5 h-5" />
                  <Badge
                    className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs"
                    style={{ backgroundColor: '#EF4444' }}
                  >
                    2
                  </Badge>
                </Button>
              </Link>

              {/* Profile Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 hover:bg-gray-100 rounded-lg p-1.5 transition-colors">
                    <Avatar className="w-9 h-9">
                      <AvatarImage src={user?.avatar} alt={user?.name} />
                      <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
                    </Avatar>
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-medium">{user?.name}</p>
                      <p className="text-xs text-gray-500 capitalize">{userType}</p>
                    </div>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem asChild>
                    <Link to={`/${userType}/profile`} className="cursor-pointer">
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to={`/${userType}/settings`} className="cursor-pointer">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar Navigation */}
      <aside
        className={`
          fixed top-16 left-0 bottom-0 w-64 bg-white border-r border-gray-200 z-40 
          transform transition-transform duration-200 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                  ${isActive 
                    ? 'text-white font-medium' 
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
                style={isActive ? { backgroundColor: '#2563EB' } : {}}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          
          <div className="pt-4 mt-4 border-t border-gray-200">
            <Link
              to={`/${userType}/settings`}
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </Link>
          </div>
        </nav>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
};
