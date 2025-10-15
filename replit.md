# Calorie Fit - Fitness Tracking Application

## Overview

Calorie Fit is a web-based fitness tracking application designed to help users monitor their meals, track calories, set adaptive goals, and earn rewards for building healthy habits. The application provides a simple, user-friendly interface for logging meals and visualizing progress over time.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: React Context API for authentication state, TanStack Query for server state management
- **UI Library**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with custom design tokens defined in CSS variables

**Design System:**
- Custom color palette using HSL color space for theme consistency
- Two font families: Poppins (headings) and Lato (body text)
- Predefined gradients, shadows, and transitions for visual consistency
- Responsive design with mobile-first approach
- Animation system with fade-in, scale, and slide effects

**Application Structure:**
- Component-based architecture with reusable UI components
- Page-level components for major routes (Index, Features, Rewards, About, Contact, Login, Signup, Dashboard)
- Shared components for common UI patterns (Navigation, Footer, Hero, FeatureCard, BadgeCard)
- Custom hooks for responsive behavior (use-mobile, use-toast)

**Authentication Flow:**
- Client-side authentication using React Context
- Local storage persistence for user sessions
- Protected routes redirecting to login when unauthenticated
- Simple email/password authentication (currently mock implementation)

### Backend Architecture

**Technology Stack:**
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for HTTP server
- **Development**: tsx for TypeScript execution with hot reload
- **ORM**: Drizzle ORM configured (currently using in-memory storage)

**Server Structure:**
- Express server with middleware for JSON parsing and request logging
- Route registration system (currently minimal, ready for expansion)
- In-memory storage implementation with interface for future database integration
- Vite integration for development mode with HMR support
- Static file serving for production builds

**API Design:**
- RESTful API structure ready for implementation
- Request/response logging middleware
- Error handling middleware with standardized error responses
- Shared schema types between client and server via `@shared` path alias

### Data Storage

**Current Implementation:**
- In-memory storage using MemStorage class
- IStorage interface defining storage contract for future database implementation

**Future Database Integration:**
- Drizzle ORM configured for easy database connection
- Schema types defined in shared directory
- TypeScript path aliases configured for shared types between client and server

**Data Models:**
- User entity with id, email, and optional name fields
- Schema structure ready for expansion (meals, goals, badges, progress tracking)

### Project Structure

**Path Aliases:**
- `@/` - Client source files
- `@shared/` - Shared types and schemas
- `@assets/` - Public assets

**Build Configuration:**
- Separate TypeScript configurations for app, server, and node environments
- Client build outputs to `dist/public` with SSR manifest
- Server build outputs to `dist/server`
- Production server runs compiled JavaScript from dist directory

**Development Workflow:**
- Hot module replacement in development
- Automatic server restart on file changes
- Component tagging for debugging in development mode

## Recent Changes

### October 12, 2025 - Complete Fitness Tracking Implementation
- **Feature Completed**: Full-featured fitness tracking system with goals, meals, and progress tracking
- **Core Features Implemented**:
  - **Goal Management System**: 
    - Create goals with three types: Weight Loss, Weight Gain, Stay Healthy
    - BMR calculation using Mifflin-St Jeor equation: 10*weight + 6.25*height - 5*age ± gender_offset
    - TDEE multiplier (1.375) for moderate activity level
    - Daily calorie targets: BMR ± 500 calories for weight goals
    - Validation: 5-10kg target weight change for weight goals, max 2kg for maintenance
    - Dynamic progress tracking: daysRemaining calculated from startDate and duration
  
  - **Meal Tracking System**:
    - Nutritionix API integration for natural language food analysis
    - Support for meal categories: breakfast, lunch, snacks, dinner
    - "Add to Day" functionality that automatically updates daily progress
    - Real-time calorie, protein, carbs, and fat tracking
    - Nutritional details including fiber, sugar, sodium, cholesterol
  
  - **Progress Tracking**:
    - Automatic status calculation: on_track, exceeded, below_target
    - Weekly streak: counts on_track days from last 7 days
    - Monthly progress: counts on_track days from last 30 days
    - Goal progress percentage based on days completed vs total duration
    - Historical progress data for trend analysis
  
  - **API Endpoints**:
    - POST /api/goals - Create goal with BMR-based calorie calculation
    - GET /api/goals/active - Fetch active goal with auto-updated daysRemaining
    - POST /api/meals - Add meal with automatic progress update
    - GET /api/meals/today - Fetch today's meals
    - GET /api/progress/today - Get current day progress
    - GET /api/progress/history - Get historical progress data
    - POST /api/analyze-calories - Nutritionix API proxy

- **Critical Fixes Applied**:
  - Goal validation enforces minimum 5kg difference (was only checking max 10kg)
  - Goal progress now advances daily via calculateDaysElapsed utility
  - Weekly/monthly metrics properly filter by 7-day and 30-day time windows
  
- **User Experience**:
  - Profile page with goal creation form and health metrics display
  - Dashboard with real-time goal tracking and progress visualization
  - Color-coded goal cards (orange/blue/teal) for visual distinction
  - Progress bars for daily calories, weekly streak, monthly progress, goal completion
  - Meal tracking dialog with Nutritionix search and nutrition display
  - Responsive design for mobile and desktop
  - Complete data-testid coverage for testing

### October 12, 2025 - Enhanced User Profile & Signup
- **Feature Added**: Comprehensive user profile collection and display
- **Changes Made**:
  - Enhanced signup form to collect: name, email, password, age, weight, height, gender
  - Updated User schema to include health metrics (age, weight, height, gender)
  - Created profile section in dashboard with user avatar and information display
  - Added avatar component showing user initials
  - Organized signup form into "Personal Information" and "Health Information" sections
  - Implemented form validation for all health metrics
  
- **User Experience**:
  - Two-section signup form with clear organization
  - Visual profile card in dashboard with avatar and user stats
  - Health metrics displayed with icons: age, gender, weight (kg), height (cm)
  - Responsive layout for mobile and desktop
  - Avatar displays user's initials with branded styling

### October 12, 2025 - Dashboard Redesign & Separated Analysis Features
- **Feature Enhancement**: Completely redesigned dashboard with modern UI and separated calorie analysis from meal logging
- **Key Changes**:
  - **Separated Dialogs**:
    - **StandaloneAnalyzeDialog**: Pure nutrition analysis tool - analyze any food without meal type selection
    - **AddMealDialog**: Dedicated meal logging dialog with meal type selection for adding to today's calories
  
  - **Modern Dashboard UI**:
    - Featured "Today's Calories" card with:
      - Large, prominent calorie display with gradient background
      - Visual status badge (On track ✅ / Exceeded ⚠️)
      - Big "Add Meal" button to open meal logging dialog
      - Progress bar showing daily calorie percentage
    - Redesigned stats cards with:
      - Gradient backgrounds and improved visual hierarchy
      - Icon badges and decorative elements
      - Motivational messages and percentage indicators
      - Weekly Streak, Monthly Progress, and Badges Earned
    - Enhanced Quick Actions section with "Analyze Calories" using standalone analyzer
  
  - **User Flow Separation**:
    - **Analyze Calories** (Quick Actions): Standalone nutrition lookup for any food - no meal logging
    - **Add Meal** (Today's Calories card): Complete meal logging workflow:
      1. Select meal type (Breakfast/Lunch/Snacks/Dinner)
      2. Enter what you ate in natural language
      3. Click "Analyze" to get Nutritionix data
      4. Review total calories summary card
      5. Click "Add to Today's Calories" to save and update daily total
  
- **Technical Improvements**:
  - Removed legacy AnalyzeCaloriesDialog to avoid confusion
  - Better separation of concerns between analysis and logging
  - Cache invalidation for meals and progress after adding meals
  - Toast notifications for successful meal logging
  
- **Nutritionix API Integration**:
  - Natural language food analysis endpoint: `/api/analyze-calories`
  - Environment variables: `NUTRITIONIX_APP_ID`, `NUTRITIONIX_API_KEY`
  - Returns detailed nutrition: calories, protein, carbs, fat, fiber, sugar, sodium, cholesterol
  - Includes food photos when available

### October 12, 2025 - Goals Section and Progress Tracking
- **Feature Added**: Comprehensive goals tracking and progress visualization
- **Changes Made**:
  - Extended AuthContext with goal-related fields: goalType, dietType, totalDays, daysRemaining, dailyCalorieTarget, currentCalories
  - Created Goals Section card on Dashboard with:
    - Goal type indicator with color-coded icons (Weight Loss/Gain/Stay Healthy)
    - Diet type display (Vegetarian/Non-Vegetarian/Vegan) with icons
    - Days remaining counter showing progress toward goal
    - Daily calorie target display
  - Enhanced Stats Cards with:
    - Real-time calorie tracking with "On track" or "Exceeded" status
    - Dynamic calorie percentage calculation
  - Added Goal Progress bar to Progress Section with:
    - Color-coded display matching goal type
    - Days completed vs total days tracking
  - Expanded Profile page with Goal Settings section:
    - Goal Type selection (Weight Loss/Weight Gain/Stay Healthy)
    - Diet Type selection (Vegetarian/Non-Vegetarian/Vegan)
    - Configurable total days, days remaining, and daily calorie target
  - Comprehensive data-testid coverage for all interactive elements and key data displays
  
- **User Experience**:
  - Clickable Goals Section card navigates to Profile for easy editing
  - Visual feedback with color-coded progress indicators
  - Organized Goal Settings section in Profile for centralized goal management
  - Responsive design maintains functionality across all screen sizes
  - Real-time updates when profile settings are changed

## External Dependencies

### External APIs
- **Nutritionix API**: Natural language food and nutrition database
  - Endpoint: `https://trackapi.nutritionix.com/v2/natural/nutrients`
  - Used for analyzing food descriptions and retrieving nutritional information
  - Requires API credentials (APP_ID and API_KEY)

### UI Component Libraries
- **Radix UI**: Headless UI components for accessibility (accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, hover-card, label, menubar, navigation-menu, popover, progress, radio-group, scroll-area, select, separator, slider, switch, tabs, toast, toggle, tooltip)
- **shadcn/ui**: Pre-styled component system built on Radix UI
- **cmdk**: Command menu component
- **embla-carousel-react**: Carousel/slider functionality
- **lucide-react**: Icon library
- **input-otp**: OTP input component

### Form and Validation
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Runtime type validation (via drizzle-zod)

### State Management and Data Fetching
- **@tanstack/react-query**: Server state management and caching
- **React Context API**: Global client-side state (authentication)

### Styling and UI Utilities
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Variant-based component styling
- **clsx & tailwind-merge**: Conditional className utilities
- **date-fns**: Date manipulation and formatting

### Backend and Database
- **Express.js**: HTTP server framework
- **Drizzle ORM**: TypeScript ORM (configured but not yet connected to database)
- **drizzle-zod**: Zod schema generation from Drizzle schemas

### Development Tools
- **Vite**: Build tool and dev server
- **TypeScript**: Type safety across the stack
- **ESLint**: Code linting
- **tsx**: TypeScript execution for development
- **lovable-tagger**: Development mode component tagging

### Fonts
- **Google Fonts**: Poppins (headings) and Lato (body text) loaded via CDN