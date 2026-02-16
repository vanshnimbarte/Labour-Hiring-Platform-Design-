# LabourConnect Platform Guide

## 🎯 Overview
LabourConnect is a comprehensive labour hiring platform connecting skilled workers with employers. The platform features three distinct user flows: **Labour Users**, **Employer Users**, and **Admin Users**.

## 🎨 Design System
- **Primary Color**: Deep Blue (#2563EB) - Trust & Professionalism
- **Secondary Color**: Orange (#F59E0B) - Energy & Action
- **Success Color**: Green (#10B981) - Success & Verification
- **Alert Color**: Red (#EF4444) - Alerts & Urgency
- **Warning Color**: Yellow (#FCD34D) - Warnings

## 🚀 Getting Started

### Landing Page (/)
The main landing page showcases:
- Hero section with CTAs
- Platform statistics (10K+ workers, 50K+ jobs)
- How it works section
- Key features
- Popular skills/categories
- Testimonials
- Mobile app promotion
- Final call-to-action

### Authentication Flow

1. **User Type Selection** (`/user-type-selection`)
   - Choose between Labour, Employer, or Admin
   - View benefits for each user type

2. **Login** (`/login`)
   - Tab-based login for different user types
   - Social login options (Google, Facebook)
   - Remember me functionality

3. **Signup** (`/signup`)
   - Multi-step registration process (4 steps)
   - Step 1: Account details
   - Step 2: Personal information
   - Step 3: Profile details (skills/business info)
   - Step 4: Terms acceptance and review

## 👷 Labour User Flow

### Dashboard (`/labour/dashboard`)
Features:
- Availability toggle (Online/Offline)
- Quick stats (Jobs completed, Earnings, Rating)
- Recent job requests with Accept/Reject
- Earnings chart (last 7 days)
- Today's schedule
- Profile completion status
- Quick action buttons

### Find Jobs (`/labour/jobs`)
- Advanced search and filtering
- Filter by: Skills, Location (radius), Pay range, Date
- Sort by: Relevance, Pay, Distance, Date
- Job cards with:
  * Employer info and rating
  * Location and distance
  * Pay rate and duration
  * Urgent/Verified badges
  * Save job functionality

### My Profile (`/labour/profile`)
- Edit mode with save/cancel
- Profile photo management
- Basic information (name, email, phone, location)
- Professional bio
- Skills selection with proficiency
- Experience and rate settings
- Portfolio photo gallery
- Verification status
- Profile statistics
- Document management

### Other Labour Pages
- **My Jobs**: View active, upcoming, and completed jobs
- **Earnings**: Track income and withdrawal history
- **Availability**: Manage work schedule
- **Reviews**: View employer feedback
- **Messages**: Chat with employers
- **Notifications**: Job alerts and updates
- **Settings**: Account preferences

## 💼 Employer User Flow

### Dashboard (`/employer/dashboard`)
Features:
- Post a Job button (prominent CTA)
- Quick stats (Active bookings, Total spent, Favorites)
- Active bookings with progress tracking
- Spending overview chart
- Recent activity feed
- Upcoming bookings calendar
- Quick actions sidebar

### Key Employer Pages
- **Post a Job**: Create detailed job listings
- **Find Labour**: Search verified workers with filters
- **My Bookings**: Manage active and upcoming bookings
- **Favorites**: Quick access to saved workers
- **Payments**: Transaction history and payment methods
- **Company Profile**: Manage business information
- **Messages**: Communication with workers

## 👨‍💼 Admin User Flow

### Dashboard (`/admin/dashboard`)
Comprehensive platform management:
- Platform statistics overview
- User growth trends (Labour vs Employer)
- Revenue tracking
- Pending items alerts:
  * User verifications (24)
  * Disputes (8)
  * Payment issues (5)
  * Flagged content (12)
- Job category distribution (pie chart)
- System health monitoring
- Recent user activity
- Quick action buttons

### Admin Pages
- **User Management**: View and manage all users
- **Verifications**: Review and approve verification requests
- **Booking Management**: Monitor platform bookings
- **Dispute Resolution**: Handle user conflicts
- **Payment Management**: Track transactions and refunds
- **Content Management**: Manage skills, categories, content
- **Analytics & Reports**: Detailed platform insights

## 🧭 Navigation

### Public Navigation
- Logo and brand name
- Main links: How It Works, Pricing, About Us, Contact
- Login and Sign Up buttons

### Dashboard Navigation (Authenticated)
- **Top Bar**:
  * Logo
  * Search bar
  * Notification bell (with badge)
  * Messages icon (with badge)
  * User profile dropdown
  
- **Sidebar** (Collapsible on mobile):
  * User-specific menu items
  * Active state indicators
  * Settings link at bottom

## 📱 Responsive Design
- **Desktop** (1440px): Full layouts with sidebars
- **Tablet** (768px): Adapted two-column layouts
- **Mobile** (375px): Single column, collapsible navigation

## 🎨 UI Components Used
- Cards with shadows and hover effects
- Badges for status indicators
- Charts (Bar, Line, Pie) for analytics
- Tabs for content organization
- Modals and dropdowns
- Toast notifications
- Progress bars and indicators
- Avatar components
- Form inputs with icons

## 🔐 Features Implemented

### Authentication
- Multi-step signup flow
- User type selection
- Protected routes
- Role-based access control

### Labour Features
- Job marketplace with advanced search
- Profile management with portfolio
- Availability tracking
- Earnings dashboard
- Review system

### Employer Features
- Job posting
- Worker search and filtering
- Booking management
- Favorites system
- Payment tracking

### Admin Features
- User management
- Verification queue
- Dispute resolution
- Platform analytics
- Content management

## 🎯 User Journey Examples

### Labour User Journey
1. Land on homepage → Click "Find Work"
2. Select "I'm Looking for Work" user type
3. Complete 4-step signup
4. Set availability to "Online"
5. Browse jobs in marketplace
6. Apply to relevant jobs
7. Track earnings and reviews

### Employer User Journey
1. Land on homepage → Click "Hire Labour"
2. Select "I'm Hiring" user type
3. Complete signup with company details
4. Post a new job
5. Browse worker profiles
6. Book verified workers
7. Track active bookings
8. Rate and review completed work

### Admin Journey
1. Login as admin
2. View platform dashboard
3. Review pending verifications
4. Handle disputes
5. Monitor platform health
6. Generate analytics reports

## 📊 Key Metrics Displayed
- **Users**: 12,450 total (8,200 labour + 4,250 employers)
- **Jobs**: 52,340 completed, 856 active
- **Revenue**: $124.5K/month
- **Rating**: 4.7/5.0 average
- **Growth**: +12% user growth, +18% revenue growth

## 🎨 Design Principles
- Clean and modern interface
- Trust-building elements (verifications, ratings)
- Clear call-to-actions
- Intuitive navigation
- Responsive across devices
- Accessible color contrasts
- Consistent spacing (8px grid)

## 🔧 Technical Stack
- React 18.3.1
- React Router for navigation
- Tailwind CSS v4 for styling
- Recharts for data visualization
- Lucide React for icons
- Radix UI components
- Sonner for notifications

## 📞 Support & Help
All user types have access to:
- FAQ section
- Contact form
- Help & Support pages
- 24/7 support contact info
- Live chat (placeholder)

---

**Note**: This is a demonstration platform. All data is mock data for visualization purposes. In a production environment, this would be connected to a backend API and database system.
