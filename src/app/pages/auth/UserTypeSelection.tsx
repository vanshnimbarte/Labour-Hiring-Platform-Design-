import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PublicLayout } from '../../components/layouts/PublicLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Users, Briefcase, Shield, Check } from 'lucide-react';

export const UserTypeSelection: React.FC = () => {
  const navigate = useNavigate();

  const userTypes = [
    {
      type: 'labour',
      title: "I'm Looking for Work",
      icon: Users,
      color: '#2563EB',
      description: 'Find job opportunities and connect with employers',
      benefits: [
        'Browse available jobs',
        'Set your own rates',
        'Flexible schedule',
        'Get paid securely',
        'Build your reputation',
      ]
    },
    {
      type: 'employer',
      title: "I'm Hiring",
      icon: Briefcase,
      color: '#F59E0B',
      description: 'Find and hire skilled workers for your projects',
      benefits: [
        'Access verified workers',
        'Post unlimited jobs',
        'Track work progress',
        'Secure payments',
        'Rate and review',
      ]
    },
    {
      type: 'admin',
      title: 'Admin Access',
      icon: Shield,
      color: '#10B981',
      description: 'Platform administration and management',
      benefits: [
        'Manage users',
        'Verify accounts',
        'Handle disputes',
        'View analytics',
        'Platform settings',
      ]
    },
  ];

  return (
    <PublicLayout>
      <div className="min-h-[calc(100vh-200px)] py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#1F2937' }}>
              Join LabourConnect
            </h1>
            <p className="text-xl text-gray-600">
              Choose how you'd like to get started
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {userTypes.map((userType) => {
              const Icon = userType.icon;
              return (
                <Card
                  key={userType.type}
                  className="hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-2 border-2 hover:border-opacity-100"
                  style={{ borderColor: 'transparent' }}
                  onClick={() => navigate(`/signup?type=${userType.type}`)}
                >
                  <CardContent className="p-8">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                      style={{ backgroundColor: `${userType.color}15` }}
                    >
                      <Icon className="w-8 h-8" style={{ color: userType.color }} />
                    </div>
                    
                    <h2 className="text-2xl font-bold mb-3" style={{ color: '#1F2937' }}>
                      {userType.title}
                    </h2>
                    
                    <p className="text-gray-600 mb-6">
                      {userType.description}
                    </p>

                    <div className="space-y-3 mb-6">
                      {userType.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div
                            className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: `${userType.color}15` }}
                          >
                            <Check className="w-3 h-3" style={{ color: userType.color }} />
                          </div>
                          <span className="text-sm text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:shadow-lg"
                      style={{ backgroundColor: userType.color }}
                    >
                      Get Started
                    </button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-600">
              Already have an account?{' '}
              <button
                onClick={() => navigate('/login')}
                className="font-semibold hover:underline"
                style={{ color: '#2563EB' }}
              >
                Login here
              </button>
            </p>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};
