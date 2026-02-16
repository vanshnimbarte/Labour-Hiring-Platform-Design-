import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PublicLayout } from '../../components/layouts/PublicLayout';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Checkbox } from '../../components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { useAuth, UserType } from '../../context/AuthContext';
import { Briefcase, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [userType, setUserType] = useState<UserType>('labour');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password, userType);
    navigate(`/${userType}/dashboard`);
  };

  return (
    <PublicLayout>
      <div className="min-h-[calc(100vh-200px)] bg-gray-50">
        <div className="grid lg:grid-cols-2 min-h-[calc(100vh-200px)]">
          {/* Left Side - Form */}
          <div className="flex items-center justify-center p-8">
            <div className="w-full max-w-md">
              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: '#2563EB' }}>
                    <Briefcase className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h1 className="text-3xl font-bold mb-2" style={{ color: '#1F2937' }}>
                  Welcome Back!
                </h1>
                <p className="text-gray-600">
                  Login to your LabourConnect account
                </p>
              </div>

              <Card>
                <CardHeader>
                  <Tabs value={userType || 'labour'} onValueChange={(value) => setUserType(value as UserType)}>
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="labour">Labour</TabsTrigger>
                      <TabsTrigger value="employer">Employer</TabsTrigger>
                      <TabsTrigger value="admin">Admin</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleLogin} className="space-y-4">
                    {/* Demo Credentials Helper */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                      <p className="text-sm font-semibold text-blue-900 mb-2">🎯 Demo Access</p>
                      <p className="text-xs text-blue-800 mb-2">
                        For demonstration purposes, use any email/password combination.
                        The system will log you in based on the selected user type tab above.
                      </p>
                      <div className="text-xs text-blue-700 space-y-1">
                        <p>• <strong>Labour:</strong> Experience the worker dashboard</p>
                        <p>• <strong>Employer:</strong> Access employer features</p>
                        <p>• <strong>Admin:</strong> View platform management</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email or Phone</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          id="email"
                          type="text"
                          placeholder="Enter your email or phone"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pl-10 pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="remember"
                          checked={rememberMe}
                          onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                        />
                        <Label htmlFor="remember" className="text-sm cursor-pointer">
                          Remember me
                        </Label>
                      </div>
                      <Link to="/forgot-password" className="text-sm hover:underline" style={{ color: '#2563EB' }}>
                        Forgot Password?
                      </Link>
                    </div>

                    <Button type="submit" className="w-full text-white" size="lg" style={{ backgroundColor: '#2563EB' }}>
                      Login
                    </Button>

                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-white px-2 text-gray-500">Or continue with</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <Button type="button" variant="outline" className="w-full">
                        <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        Google
                      </Button>
                      <Button type="button" variant="outline" className="w-full">
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                        Facebook
                      </Button>
                    </div>
                  </form>

                  <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">
                      Don't have an account?{' '}
                      <Link to="/user-type-selection" className="font-semibold hover:underline" style={{ color: '#2563EB' }}>
                        Sign up now
                      </Link>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="hidden lg:block relative bg-gradient-to-br from-blue-600 to-blue-800">
            <div className="absolute inset-0 flex items-center justify-center p-12">
              <div className="text-white space-y-6 max-w-md">
                <h2 className="text-4xl font-bold">
                  Connect with Opportunities
                </h2>
                <p className="text-xl text-blue-100">
                  Join thousands of skilled workers and employers who trust LabourConnect 
                  for their hiring needs.
                </p>
                <div className="flex items-center gap-4 pt-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold">10K+</div>
                    <div className="text-sm text-blue-200">Active Users</div>
                  </div>
                  <div className="w-px h-12 bg-blue-400"></div>
                  <div className="text-center">
                    <div className="text-3xl font-bold">50K+</div>
                    <div className="text-sm text-blue-200">Jobs Completed</div>
                  </div>
                  <div className="w-px h-12 bg-blue-400"></div>
                  <div className="text-center">
                    <div className="text-3xl font-bold">4.8★</div>
                    <div className="text-sm text-blue-200">Average Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};