import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { PaymentProvider } from "./context/PaymentContext";
import { Toaster } from "./components/ui/sonner";

// Public Pages
import { LandingPage } from "./pages/LandingPage";
import {
  AboutPage,
  HowItWorksPage,
  PricingPage,
  ContactPage,
  FAQPage,
  PrivacyPolicyPage,
  TermsOfServicePage,
  NotFoundPage,
} from "./pages/SimplePages";

// Auth Pages
import { UserTypeSelection } from "./pages/auth/UserTypeSelection";
import { LoginPage } from "./pages/auth/LoginPage";
import { SignupPage } from "./pages/auth/SignupPage";

// Labour Pages
import { LabourDashboard } from "./pages/labour/LabourDashboard";
import { JobMarketplace } from "./pages/labour/JobMarketplace";
import { ProfilePage } from "./pages/labour/ProfilePage";
import {
  LabourMyJobsPage,
  LabourEarningsPage,
  LabourAvailabilityPage,
  LabourReviewsPage,
  MessagesPage,
  NotificationsPage,
  SettingsPage,
} from "./pages/SimplePages";

// Employer Pages
import { EmployerDashboard } from "./pages/employer/EmployerDashboard";
import {
  PostJobPage,
  FindLabourPage,
  EmployerBookingsPage,
  FavoritesPage,
  PaymentsPage,
  EmployerProfilePage,
} from "./pages/SimplePages";

// Payment Pages
import { PaymentPage } from "./pages/payment/PaymentPage";
import { QuickPayPage } from "./pages/payment/QuickPayPage";
import { TransactionHistoryPage } from "./pages/payment/TransactionHistoryPage";
import { DisputePage } from "./pages/payment/DisputePage";
import { PaymentSettingsPage } from "./pages/payment/PaymentSettingsPage";

// Admin Pages
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import {
  AdminUsersPage,
  AdminVerificationsPage,
  AdminBookingsPage,
  AdminDisputesPage,
  AdminPaymentsPage,
  AdminContentPage,
  AdminAnalyticsPage,
} from "./pages/SimplePages";

// Protected Route Component
interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredType?: "labour" | "employer" | "admin";
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredType,
}) => {
  const { isAuthenticated, userType } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredType && userType !== requiredType) {
    return <Navigate to={`/${userType}/dashboard`} replace />;
  }

  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route
        path="/how-it-works"
        element={<HowItWorksPage />}
      />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/faq" element={<FAQPage />} />
      <Route
        path="/privacy-policy"
        element={<PrivacyPolicyPage />}
      />
      <Route
        path="/terms-of-service"
        element={<TermsOfServicePage />}
      />

      {/* Auth Routes */}
      <Route
        path="/user-type-selection"
        element={<UserTypeSelection />}
      />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Labour Routes */}
      <Route
        path="/labour/dashboard"
        element={
          <ProtectedRoute requiredType="labour">
            <LabourDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/labour/jobs"
        element={
          <ProtectedRoute requiredType="labour">
            <JobMarketplace />
          </ProtectedRoute>
        }
      />
      <Route
        path="/labour/my-jobs"
        element={
          <ProtectedRoute requiredType="labour">
            <LabourMyJobsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/labour/earnings"
        element={
          <ProtectedRoute requiredType="labour">
            <LabourEarningsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/labour/availability"
        element={
          <ProtectedRoute requiredType="labour">
            <LabourAvailabilityPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/labour/reviews"
        element={
          <ProtectedRoute requiredType="labour">
            <LabourReviewsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/labour/profile"
        element={
          <ProtectedRoute requiredType="labour">
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/labour/messages"
        element={
          <ProtectedRoute requiredType="labour">
            <MessagesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/labour/notifications"
        element={
          <ProtectedRoute requiredType="labour">
            <NotificationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/labour/settings"
        element={
          <ProtectedRoute requiredType="labour">
            <SettingsPage />
          </ProtectedRoute>
        }
      />

      {/* Employer Routes */}
      <Route
        path="/employer/dashboard"
        element={
          <ProtectedRoute requiredType="employer">
            <EmployerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employer/post-job"
        element={
          <ProtectedRoute requiredType="employer">
            <PostJobPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employer/find-labour"
        element={
          <ProtectedRoute requiredType="employer">
            <FindLabourPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employer/bookings"
        element={
          <ProtectedRoute requiredType="employer">
            <EmployerBookingsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employer/favorites"
        element={
          <ProtectedRoute requiredType="employer">
            <FavoritesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employer/payments"
        element={
          <ProtectedRoute requiredType="employer">
            <PaymentsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employer/profile"
        element={
          <ProtectedRoute requiredType="employer">
            <EmployerProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employer/messages"
        element={
          <ProtectedRoute requiredType="employer">
            <MessagesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employer/notifications"
        element={
          <ProtectedRoute requiredType="employer">
            <NotificationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employer/settings"
        element={
          <ProtectedRoute requiredType="employer">
            <SettingsPage />
          </ProtectedRoute>
        }
      />

      {/* Payment Routes */}
      <Route
        path="/payment"
        element={
          <ProtectedRoute requiredType="employer">
            <PaymentPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/payment/labour/:labourId"
        element={
          <ProtectedRoute requiredType="employer">
            <PaymentPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/payment/quick-pay"
        element={
          <ProtectedRoute requiredType="employer">
            <QuickPayPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/payment/transaction-history"
        element={
          <ProtectedRoute requiredType="employer">
            <TransactionHistoryPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/payment/dispute"
        element={
          <ProtectedRoute requiredType="employer">
            <DisputePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/payment/settings"
        element={
          <ProtectedRoute requiredType="employer">
            <PaymentSettingsPage />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute requiredType="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute requiredType="admin">
            <AdminUsersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/verifications"
        element={
          <ProtectedRoute requiredType="admin">
            <AdminVerificationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/bookings"
        element={
          <ProtectedRoute requiredType="admin">
            <AdminBookingsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/disputes"
        element={
          <ProtectedRoute requiredType="admin">
            <AdminDisputesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/payments"
        element={
          <ProtectedRoute requiredType="admin">
            <AdminPaymentsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/content"
        element={
          <ProtectedRoute requiredType="admin">
            <AdminContentPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/analytics"
        element={
          <ProtectedRoute requiredType="admin">
            <AdminAnalyticsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute requiredType="admin">
            <SettingsPage />
          </ProtectedRoute>
        }
      />

      {/* 404 Route */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <PaymentProvider>
        <BrowserRouter>
          <div className="min-h-screen">
            <AppRoutes />
            <Toaster />
          </div>
        </BrowserRouter>
      </PaymentProvider>
    </AuthProvider>
  );
};

export default App;