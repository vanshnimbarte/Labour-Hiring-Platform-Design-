// Simple placeholder pages for various routes
import React from 'react';
import { PublicLayout } from '../components/layouts/PublicLayout';
import { DashboardLayout } from '../components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';

// Public pages
export const AboutPage: React.FC = () => (
  <PublicLayout>
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-6">About LabourConnect</h1>
      <Card>
        <CardContent className="p-8 space-y-4">
          <p className="text-lg">
            LabourConnect is a revolutionary platform connecting skilled workers with employers
            who need their services. We're committed to creating opportunities and making hiring simple.
          </p>
          <p>Founded in 2024, we've successfully connected over 10,000 workers with meaningful employment.</p>
        </CardContent>
      </Card>
    </div>
  </PublicLayout>
);

export const HowItWorksPage: React.FC = () => (
  <PublicLayout>
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-6">How It Works</h1>
      <div className="space-y-6">
        {['Sign Up', 'Create Profile', 'Find Jobs/Workers', 'Get Started'].map((step, i) => (
          <Card key={i}>
            <CardHeader>
              <CardTitle>Step {i + 1}: {step}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Detailed information about {step.toLowerCase()}...</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </PublicLayout>
);

export const PricingPage: React.FC = () => (
  <PublicLayout>
    <div className="max-w-6xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-6 text-center">Pricing Plans</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {['Free', 'Pro - $9.99/mo', 'Business - $49.99/mo'].map((plan) => (
          <Card key={plan}>
            <CardHeader>
              <CardTitle>{plan}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Features for {plan}...</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </PublicLayout>
);

export const ContactPage: React.FC = () => (
  <PublicLayout>
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
      <Card>
        <CardContent className="p-8">
          <p>Get in touch with our support team at support@labourconnect.com</p>
        </CardContent>
      </Card>
    </div>
  </PublicLayout>
);

export const FAQPage: React.FC = () => (
  <PublicLayout>
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-6">Frequently Asked Questions</h1>
      <Card>
        <CardContent className="p-8">
          <p>Common questions and answers...</p>
        </CardContent>
      </Card>
    </div>
  </PublicLayout>
);

export const PrivacyPolicyPage: React.FC = () => (
  <PublicLayout>
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
      <Card>
        <CardContent className="p-8">
          <p>Our privacy policy details...</p>
        </CardContent>
      </Card>
    </div>
  </PublicLayout>
);

export const TermsOfServicePage: React.FC = () => (
  <PublicLayout>
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>
      <Card>
        <CardContent className="p-8">
          <p>Terms and conditions...</p>
        </CardContent>
      </Card>
    </div>
  </PublicLayout>
);

// Labour Dashboard Pages (Placeholders)
export const LabourProfilePage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">My Profile</h1>
    <Card>
      <CardContent className="p-8">
        <p>Edit your profile information, skills, and portfolio...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const LabourMyJobsPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">My Jobs</h1>
    <Card>
      <CardContent className="p-8">
        <p>View your active, upcoming, and completed jobs...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const LabourEarningsPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">Earnings</h1>
    <Card>
      <CardContent className="p-8">
        <p>Track your earnings and withdrawal history...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const LabourAvailabilityPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">Availability Calendar</h1>
    <Card>
      <CardContent className="p-8">
        <p>Manage your availability schedule...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const LabourReviewsPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">Reviews & Ratings</h1>
    <Card>
      <CardContent className="p-8">
        <p>View reviews from employers...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const MessagesPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">Messages</h1>
    <Card>
      <CardContent className="p-8">
        <p>Chat with employers/workers...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const NotificationsPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">Notifications</h1>
    <Card>
      <CardContent className="p-8">
        <p>View all your notifications...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const SettingsPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">Settings</h1>
    <Card>
      <CardContent className="p-8">
        <p>Manage your account settings...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

// Employer Pages (Placeholders)
export const PostJobPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">Post a New Job</h1>
    <Card>
      <CardContent className="p-8">
        <p>Create a job posting with details about the work needed...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const FindLabourPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">Find Skilled Workers</h1>
    <Card>
      <CardContent className="p-8">
        <p>Search and browse verified workers...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const EmployerBookingsPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">My Bookings</h1>
    <Card>
      <CardContent className="p-8">
        <p>Manage your active and upcoming bookings...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const FavoritesPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">Favorite Workers</h1>
    <Card>
      <CardContent className="p-8">
        <p>Your saved workers for quick booking...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const PaymentsPage: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Payments</h1>
          <p className="text-gray-600">Manage your payment transactions and settings</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/payment/quick-pay')}>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#10B981' }}>
                  <span className="text-3xl">💸</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">Quick Pay</h3>
                <p className="text-sm text-gray-600">Make instant payments to workers</p>
              </div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/payment/transaction-history')}>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#2563EB' }}>
                  <span className="text-3xl">📊</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">Transaction History</h3>
                <p className="text-sm text-gray-600">View all payment records</p>
              </div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/payment/settings')}>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#F59E0B' }}>
                  <span className="text-3xl">⚙️</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">Payment Settings</h3>
                <p className="text-sm text-gray-600">Manage methods & preferences</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/payment/dispute')}>
                <span className="mr-2">⚠️</span>
                Raise a Dispute
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <span className="mr-2">💬</span>
                Contact Support
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export const EmployerProfilePage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">Company Profile</h1>
    <Card>
      <CardContent className="p-8">
        <p>Manage your company information...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

// Admin Pages (Placeholders)
export const AdminUsersPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">User Management</h1>
    <Card>
      <CardContent className="p-8">
        <p>Manage all platform users...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const AdminVerificationsPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">User Verifications</h1>
    <Card>
      <CardContent className="p-8">
        <p>Review and approve user verification requests...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const AdminBookingsPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">Booking Management</h1>
    <Card>
      <CardContent className="p-8">
        <p>Monitor all platform bookings...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const AdminDisputesPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">Dispute Resolution</h1>
    <Card>
      <CardContent className="p-8">
        <p>Handle disputes between users...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const AdminPaymentsPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">Payment Management</h1>
    <Card>
      <CardContent className="p-8">
        <p>Monitor platform payments and transactions...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const AdminContentPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">Content Management</h1>
    <Card>
      <CardContent className="p-8">
        <p>Manage skills, categories, and platform content...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const AdminAnalyticsPage: React.FC = () => (
  <DashboardLayout>
    <h1 className="text-3xl font-bold mb-6">Analytics & Reports</h1>
    <Card>
      <CardContent className="p-8">
        <p>View detailed platform analytics and generate reports...</p>
      </CardContent>
    </Card>
  </DashboardLayout>
);

export const NotFoundPage: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-8">Page not found</p>
      <a
        href="/"
        className="px-6 py-3 rounded-lg text-white font-medium"
        style={{ backgroundColor: '#2563EB' }}
      >
        Go Home
      </a>
    </div>
  </div>
);