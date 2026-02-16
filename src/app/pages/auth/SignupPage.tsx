import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { PublicLayout } from '../../components/layouts/PublicLayout';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Checkbox } from '../../components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Progress } from '../../components/ui/progress';
import { useAuth, UserType } from '../../context/AuthContext';
import { Briefcase, User, Mail, Lock, Phone, MapPin, CheckCircle } from 'lucide-react';

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { signup } = useAuth();
  const userType = (searchParams.get('type') as UserType) || 'labour';
  
  const [step, setStep] = useState(1);
  const totalSteps = 4;
  
  // Form data
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    phone: '',
    location: '',
    skills: [] as string[],
    experience: '',
    agreedToTerms: false,
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      signup(formData, userType);
      navigate(`/${userType}/dashboard`);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const progress = (step / totalSteps) * 100;

  return (
    <PublicLayout>
      <div className="min-h-[calc(100vh-200px)] bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: '#2563EB' }}>
                <Briefcase className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: '#1F2937' }}>
              Create Your Account
            </h1>
            <p className="text-gray-600">
              Join as {userType === 'labour' ? 'a Worker' : userType === 'employer' ? 'an Employer' : 'Admin'}
            </p>
          </div>

          <Card>
            <CardHeader>
              <div className="flex justify-between items-center mb-4">
                <CardTitle>Step {step} of {totalSteps}</CardTitle>
                <span className="text-sm text-gray-500">{Math.round(progress)}% Complete</span>
              </div>
              <Progress value={progress} className="h-2" />
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Step 1: Account Details */}
              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Account Details</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => updateFormData('email', e.target.value)}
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
                        type="password"
                        placeholder="Create a strong password"
                        value={formData.password}
                        onChange={(e) => updateFormData('password', e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                    <p className="text-xs text-gray-500">
                      Must be at least 8 characters with uppercase, lowercase, and numbers
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        onChange={(e) => updateFormData('confirmPassword', e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Personal Information */}
              {step === 2 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Personal Information</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      {userType === 'employer' ? 'Company Name' : 'Full Name'}
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="name"
                        type="text"
                        placeholder={userType === 'employer' ? 'Your Company Name' : 'Your Full Name'}
                        value={formData.name}
                        onChange={(e) => updateFormData('name', e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => updateFormData('phone', e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="location"
                        type="text"
                        placeholder="City, State"
                        value={formData.location}
                        onChange={(e) => updateFormData('location', e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Profile Details */}
              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">
                    {userType === 'labour' ? 'Skills & Experience' : 'Business Details'}
                  </h3>
                  
                  {userType === 'labour' ? (
                    <>
                      <div className="space-y-2">
                        <Label>Select Your Skills</Label>
                        <div className="grid grid-cols-2 gap-2">
                          {['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Mason', 'Driver'].map(skill => (
                            <div key={skill} className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                              <Checkbox
                                id={skill}
                                checked={formData.skills.includes(skill)}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    updateFormData('skills', [...formData.skills, skill]);
                                  } else {
                                    updateFormData('skills', formData.skills.filter(s => s !== skill));
                                  }
                                }}
                              />
                              <Label htmlFor={skill} className="cursor-pointer flex-1">
                                {skill}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="experience">Years of Experience</Label>
                        <Input
                          id="experience"
                          type="number"
                          placeholder="e.g., 5"
                          value={formData.experience}
                          onChange={(e) => updateFormData('experience', e.target.value)}
                          min="0"
                          required
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="industry">Industry</Label>
                        <Input
                          id="industry"
                          type="text"
                          placeholder="e.g., Construction"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="companySize">Company Size</Label>
                        <select
                          id="companySize"
                          className="w-full px-3 py-2 border rounded-lg"
                          required
                        >
                          <option value="">Select size</option>
                          <option value="1-10">1-10 employees</option>
                          <option value="11-50">11-50 employees</option>
                          <option value="51-200">51-200 employees</option>
                          <option value="201+">201+ employees</option>
                        </select>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Step 4: Terms & Verification */}
              {step === 4 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#10B98115' }}>
                      <CheckCircle className="w-10 h-10" style={{ color: '#10B981' }} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Almost Done!</h3>
                    <p className="text-gray-600">Review your information and accept our terms</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Email:</span>
                      <span className="font-medium">{formData.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium">{formData.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Phone:</span>
                      <span className="font-medium">{formData.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Location:</span>
                      <span className="font-medium">{formData.location}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="terms"
                        checked={formData.agreedToTerms}
                        onCheckedChange={(checked) => updateFormData('agreedToTerms', checked)}
                      />
                      <Label htmlFor="terms" className="text-sm cursor-pointer leading-relaxed">
                        I agree to the{' '}
                        <Link to="/terms-of-service" className="hover:underline" style={{ color: '#2563EB' }}>
                          Terms of Service
                        </Link>
                        {' '}and{' '}
                        <Link to="/privacy-policy" className="hover:underline" style={{ color: '#2563EB' }}>
                          Privacy Policy
                        </Link>
                      </Label>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-900">
                      <p className="font-medium mb-1">Next Step: Email Verification</p>
                      <p className="text-blue-700">
                        We'll send you a verification email to confirm your account.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-3 pt-4">
                {step > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleBack}
                    className="flex-1"
                  >
                    Back
                  </Button>
                )}
                <Button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 text-white"
                  style={{ backgroundColor: '#2563EB' }}
                  disabled={step === 4 && !formData.agreedToTerms}
                >
                  {step === totalSteps ? 'Create Account' : 'Continue'}
                </Button>
              </div>

              {step === 1 && (
                <div className="text-center pt-4">
                  <p className="text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link to="/login" className="font-semibold hover:underline" style={{ color: '#2563EB' }}>
                      Login here
                    </Link>
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </PublicLayout>
  );
};
