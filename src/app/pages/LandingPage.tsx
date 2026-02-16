import React from 'react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '../components/layouts/PublicLayout';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import {
  Briefcase, Shield, CreditCard, Star, MapPin, Clock, CheckCircle,
  Users, TrendingUp, Award, Wrench, Hammer, PaintBucket, Zap,
  Droplets, Car, Package, Scissors, Phone, ArrowRight
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const stats = [
  { value: '10,000+', label: 'Skilled Workers' },
  { value: '5,000+', label: 'Employers' },
  { value: '50,000+', label: 'Jobs Completed' },
  { value: '4.8/5', label: 'Average Rating' },
];

const features = [
  {
    icon: Shield,
    title: 'Verified Workers',
    description: 'All workers are background checked and verified'
  },
  {
    icon: Clock,
    title: 'Instant Booking',
    description: 'Book skilled labour in minutes, not hours'
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    description: 'Safe and transparent payment processing'
  },
  {
    icon: Star,
    title: 'Rating System',
    description: 'Review and rate every job experience'
  },
  {
    icon: MapPin,
    title: 'GPS Tracking',
    description: 'Real-time location tracking for active jobs'
  },
  {
    icon: Phone,
    title: '24/7 Support',
    description: 'Round-the-clock customer assistance'
  },
];

const skills = [
  { icon: Wrench, name: 'Plumber', jobs: '500+' },
  { icon: Zap, name: 'Electrician', jobs: '750+' },
  { icon: Hammer, name: 'Carpenter', jobs: '650+' },
  { icon: PaintBucket, name: 'Painter', jobs: '400+' },
  { icon: Briefcase, name: 'Mason', jobs: '550+' },
  { icon: Car, name: 'Driver', jobs: '800+' },
  { icon: Package, name: 'Helper', jobs: '900+' },
  { icon: Droplets, name: 'Cleaner', jobs: '600+' },
  { icon: Scissors, name: 'Tailor', jobs: '300+' },
  { icon: Wrench, name: 'Mechanic', jobs: '450+' },
  { icon: Users, name: 'Cook', jobs: '350+' },
  { icon: Shield, name: 'Security', jobs: '700+' },
];

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'Plumber',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rajesh',
    rating: 5,
    text: 'LabourConnect changed my life. I now get regular work and fair payment. The platform is easy to use and employers treat me with respect.'
  },
  {
    name: 'Sarah Johnson',
    role: 'Construction Manager',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    rating: 5,
    text: 'Finding skilled labour has never been easier. The verification system gives me peace of mind, and the workers are professional and reliable.'
  },
  {
    name: 'Ahmed Hassan',
    role: 'Electrician',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ahmed',
    rating: 5,
    text: 'I love the flexibility this platform offers. I can choose when and where I work, and the payment is always on time. Highly recommended!'
  },
];

const howItWorks = {
  labour: [
    { step: '1', title: 'Create Profile', description: 'Sign up and add your skills and experience' },
    { step: '2', title: 'Get Verified', description: 'Complete verification process for credibility' },
    { step: '3', title: 'Find Jobs', description: 'Browse and apply to jobs that match your skills' },
    { step: '4', title: 'Get Paid', description: 'Complete work and receive payment securely' },
  ],
  employer: [
    { step: '1', title: 'Post a Job', description: 'Describe the work you need done' },
    { step: '2', title: 'Review Profiles', description: 'Browse verified workers and their ratings' },
    { step: '3', title: 'Hire & Track', description: 'Book workers and track progress in real-time' },
    { step: '4', title: 'Rate & Review', description: 'Complete payment and leave feedback' },
  ],
};

export const LandingPage: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState<'labour' | 'employer'>('labour');

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-white py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="text-white px-4 py-1" style={{ backgroundColor: '#F59E0B' }}>
                🎉 Join 10,000+ Workers & Employers
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight" style={{ color: '#1F2937' }}>
                Find Skilled Labour in <span style={{ color: '#2563EB' }}>Minutes</span>
              </h1>
              <p className="text-xl text-gray-600">
                Connect with verified skilled workers or find your next job opportunity. 
                Fast, secure, and trusted by thousands.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/user-type-selection">
                  <Button size="lg" className="text-white text-lg px-8 py-6 w-full sm:w-auto" style={{ backgroundColor: '#2563EB' }}>
                    <Users className="w-5 h-5 mr-2" />
                    Find Work
                  </Button>
                </Link>
                <Link to="/user-type-selection">
                  <Button size="lg" variant="outline" className="text-lg px-8 py-6 w-full sm:w-auto border-2" style={{ borderColor: '#F59E0B', color: '#F59E0B' }}>
                    <Briefcase className="w-5 h-5 mr-2" />
                    Hire Labour
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img
                      key={i}
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}`}
                      alt={`User ${i}`}
                      className="w-10 h-10 rounded-full border-2 border-white"
                    />
                  ))}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">10,000+ Active Users</p>
                  <p className="text-sm text-gray-600">Join our growing community</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1765378025264-ca795700291f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB3b3JrZXIlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzcwNDQwMjkxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Professional worker"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              {/* Floating cards */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#10B981' }}>
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Verified Workers</p>
                  <p className="text-sm text-gray-600">100% Background Checked</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold mb-2" style={{ color: '#2563EB' }}>
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#1F2937' }}>
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get started in just a few simple steps
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center gap-4 mb-12">
            <Button
              size="lg"
              variant={activeTab === 'labour' ? 'default' : 'outline'}
              onClick={() => setActiveTab('labour')}
              className={activeTab === 'labour' ? 'text-white' : ''}
              style={activeTab === 'labour' ? { backgroundColor: '#2563EB' } : {}}
            >
              For Labour
            </Button>
            <Button
              size="lg"
              variant={activeTab === 'employer' ? 'default' : 'outline'}
              onClick={() => setActiveTab('employer')}
              className={activeTab === 'employer' ? 'text-white' : ''}
              style={activeTab === 'employer' ? { backgroundColor: '#F59E0B' } : {}}
            >
              For Employers
            </Button>
          </div>

          {/* Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks[activeTab].map((item, index) => (
              <Card key={index} className="relative">
                <CardContent className="p-6 text-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4"
                    style={{ backgroundColor: activeTab === 'labour' ? '#2563EB' : '#F59E0B' }}
                  >
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
                {index < howItWorks[activeTab].length - 1 && (
                  <ArrowRight className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#1F2937' }}>
              Why Choose LabourConnect
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Trusted platform with features designed for your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: '#EFF6FF' }}>
                      <Icon className="w-7 h-7" style={{ color: '#2563EB' }} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Skills Section */}
      <section className="py-20" style={{ backgroundColor: '#F3F4F6' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#1F2937' }}>
              Popular Skills & Categories
            </h2>
            <p className="text-xl text-gray-600">
              Find the right skilled professional for your needs
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-all cursor-pointer hover:-translate-y-1">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: '#EFF6FF' }}>
                      <Icon className="w-6 h-6" style={{ color: '#2563EB' }} />
                    </div>
                    <h3 className="font-semibold mb-1">{skill.name}</h3>
                    <p className="text-sm text-gray-500">{skill.jobs} jobs</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <Link to="/user-type-selection">
              <Button size="lg" variant="outline" className="border-2" style={{ borderColor: '#2563EB', color: '#2563EB' }}>
                View All Categories
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#1F2937' }}>
              What Our Users Say
            </h2>
            <p className="text-xl text-gray-600">
              Real stories from real people
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" style={{ color: '#FCD34D' }} />
                    ))}
                  </div>
                  <p className="text-gray-700">{testimonial.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="py-20" style={{ backgroundColor: '#2563EB' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-6">
              <Badge className="bg-white px-4 py-1" style={{ color: '#2563EB' }}>
                📱 Download Our App
              </Badge>
              <h2 className="text-4xl lg:text-5xl font-bold">
                Get the Mobile App for Better Experience
              </h2>
              <p className="text-xl text-blue-100">
                Access jobs on the go, receive instant notifications, and manage 
                everything from your phone.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-black text-white hover:bg-gray-900">
                  <div className="flex items-center gap-2">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                    </svg>
                    <div className="text-left">
                      <div className="text-xs">Download on the</div>
                      <div className="text-sm font-semibold">App Store</div>
                    </div>
                  </div>
                </Button>
                <Button size="lg" className="bg-black text-white hover:bg-gray-900">
                  <div className="flex items-center gap-2">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                    </svg>
                    <div className="text-left">
                      <div className="text-xs">Get it on</div>
                      <div className="text-sm font-semibold">Google Play</div>
                    </div>
                  </div>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1609405982414-d8f0035f293c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBwaG9uZSUyMG1vY2t1cHxlbnwxfHx8fDE3NzA0NzI3OTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Mobile App"
                className="w-full max-w-md mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6" style={{ color: '#1F2937' }}>
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of workers and employers who trust LabourConnect
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/user-type-selection">
              <Button size="lg" className="text-white text-lg px-8 py-6" style={{ backgroundColor: '#2563EB' }}>
                Sign Up Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
