# Craftfy Server Ranks Website

A professional gaming website for the Craftfy Minecraft server featuring rank packages and purchase functionality with secure admin dashboard and live player counter.

## Application Overview

A responsive website showcasing Minecraft server ranks with a dark gaming aesthetic, neon purple/blue accents, and cinematic design elements. The site includes rank display, purchase forms, submission storage, live player counter, and HS BOYZ branding throughout with optimized motion design and high-performance animations.

## Pages and Navigation

### Site Header
- Persistent header navigation bar across all pages
- Login/Logout button positioned in the top-right corner using the existing `LoginButton` component
- Button displays "Login" when user is not authenticated and "Logout" when authenticated
- GPU-accelerated smooth animation transitions with optimized easing curves when button state changes
- Mobile-friendly responsive design that keeps the button accessible on smaller screens
- Header maintains dark gaming theme styling with performance-optimized neon accents and subtle glow effects

### Landing/Home Page (Default Route)
- **Must be the default route that loads automatically when the site launches**
- Full-width cinematic banner with "Craftfy Server Ranks" title featuring progressive-loading fade and slide entrance animation
- Subtext "Created by HS BOYZ" with throttled delayed reveal animation
- **Live Player Counter** integrated into the hero section displaying "Players Online: [count]" with:
  - Animated green glowing dot or pulse indicator next to the text
  - Real-time player count retrieved from backend API
  - Auto-refresh every 60 seconds with smooth transition animations
  - Small refresh animation when updating the count
  - Cinematic dark neon theme styling matching the overall design
  - GPU-accelerated animations with no performance impact
  - Responsive design for all screen sizes
- CTA button "View Ranks" that smoothly scrolls to ranks section with GPU-accelerated easing animation
- Motion-throttled dynamic background animation with lazy-loaded glowing wave or reactive particle effects that interact with mouse movement
- Background light pulses optimized for stable frame rates
- Performance-optimized particle/glowing background effects with GPU acceleration and progressive loading

### Ranks Section (on home page)
- Display 5 rank cards with the following details:
  - **HERO** - ₹60
  - **HUNTER** - ₹120  
  - **ASSASSIN** - ₹240
  - **WARLORD** - ₹480
  - **SHADOW** - ₹800 (premium rank with special visual treatment)

Each rank card includes:
- Rank name and price
- Kit contents (armor, weapons, spawners, items - placeholder text)
- Exclusive prefix with color codes
- Fly access information (only SHADOW rank has "Fly — Overworld only")
- "Buy Now" button linking to purchase form
- GPU-accelerated fade-in and slide animations with optimized easing curves when entering viewport
- Performance-optimized hover effects with subtle scale, light pulse, and responsive click feedback
- Smooth hover scaling effects with efficient neon glows and reduced motion jitter
- Throttled animation effects during transitions for stable frame rates

Special treatment for SHADOW rank:
- Dominant visual presence with performance-optimized pulsating neon glow
- Badge displaying "Only Rank with Fly" with efficient animation
- GPU-accelerated hover effects with responsive feedback

### Buy Form Page
- Form fields:
  - Minecraft Username
  - Discord ID
  - WhatsApp Number
  - Submit button
- Upon submission, store form data in backend before redirecting to thank you page
- Smooth page transition animations with GPU acceleration when entering from other pages
- Performance-optimized form field focus animations with efficient neon glows
- Responsive button hover effects with improved click feedback including subtle scale and light pulse

### Thank You Page
- Confirmation message: "Thank you! We will contact you soon."
- Small HS BOYZ signature
- Optional animated checkmark icon with progressive-loading entrance animation
- Smooth page transition animations with GPU acceleration when entering from buy form
- Efficient background light pulses for ambient effect

### Admin Dashboard Page
- Protected page requiring Internet Identity authentication
- Only authenticated admin users can access this page
- Non-admin users see "Access Denied" message with dark gaming theme styling
- Motion-throttled dynamic background animation with lazy-loaded glowing wave or reactive particle effects
- Smooth page transition animations with GPU acceleration when entering from other pages

#### Analytics Summary Cards
- Display key metrics at the top of the dashboard in visually prominent cards:
  - Total number of orders
  - Daily order counts
- Cards feature dark gaming theme with performance-optimized neon purple/blue accents and responsive hover effects
- Efficient neon glows and hover scaling animations with improved click feedback
- Progressive-loading states with smooth animations while data is being fetched
- Error handling with user-friendly error messages and GPU-accelerated transition effects

#### Orders Table
- Display all submitted buy form entries in a comprehensive table format
- Table columns: Submission ID, Minecraft Username, Discord ID, WhatsApp Number, Submission Date/Timestamp
- Clear, readable display of all rank submissions
- Sortable columns with performance-optimized hover animations and efficient neon glow effects
- Filter functionality with GPU-accelerated input field animations
- Show all submissions stored in the backend with proper data fetching
- Progressive-loading states with smooth motion effects while submissions are being loaded
- Error handling for failed data requests with optimized transition animations
- Maintain full styling consistency with dark gaming theme and high-performance motion design

#### Data Integration
- Use React Query hooks to fetch data from backend `getAnalyticsData` method
- Populate analytics summary cards and orders table dynamically from backend data
- Implement progressive-loading states and error handling with GPU-accelerated animations throughout the dashboard
- Ensure smooth user experience with optimized animated transitions between loading, success, and error states

## Technical Requirements

### Routing and Initialization
- HomePage component must be properly configured as the default route ("/")
- App.tsx must initialize routing correctly and mount HomePage within the main layout
- All component imports must be correct and functional
- No blank screens or loading fallbacks should prevent initial content display
- Header with Login/Logout button must appear consistently across all routes
- Implement smooth page transition animations with GPU acceleration when switching between pages (Home, Buy, Thank You, and Admin Dashboard)

### Asset Loading
- Gaming background image must load correctly and display behind all content
- Progressive-loading particle animation effects with GPU acceleration must render properly as background elements
- All background assets must appear behind rank cards without blocking content
- Images must be optimized for both desktop and mobile viewing with lazy-loading transitions

### Live Player Counter Integration
- Frontend must fetch player count from backend API endpoint
- Implement auto-refresh mechanism every 60 seconds with smooth transitions
- Handle loading states and error scenarios gracefully
- Maintain performance with efficient API calls and caching
- Ensure counter updates don't interfere with other animations or user interactions

### Animation and Performance Requirements
- GPU-accelerated animation speeds and optimized easing curves across all screen sizes with stable frame rates
- Motion-throttled fade-in, slide, and scale-up animations for rank cards entering viewport
- High-performance ParticleBackground animation with efficient rendering and progressive mouse interaction effects
- Smooth section scrolling with GPU-accelerated easing for navigation
- Performance-optimized hover effects on rank cards with responsive click feedback including subtle scale and light pulse
- Efficient neon glows and smooth hover scaling throughout the interface with reduced motion jitter
- Background light pulses optimized for stable frame rates and smooth performance
- Motion-throttled dynamic background animations on landing and admin pages with lazy-loaded glowing wave or reactive particle effects
- Optimized animations for mobile devices with maintained smoothness and stable performance
- Professional, cinematic feel throughout all transitions with GPU acceleration
- Performance-optimized Login/Logout button state transitions with responsive feedback
- Progressive-loading states for admin dashboard data fetching with smooth animations
- Efficient error state transitions with appropriate visual feedback
- Smooth page transition animations optimized for both desktop and mobile with GPU acceleration
- Lazy-loading animations and textures for better initial performance
- Motion throttling for particle backgrounds and hover effects to ensure smooth performance on mobile and desktop
- Live player counter animations with no performance impact on other site elements

### Authentication and Authorization
- Admin dashboard page requires Internet Identity authentication
- Only authenticated admin users can view submitted form entries and analytics
- Non-authenticated users are blocked from accessing admin page
- Access denied page maintains dark gaming theme styling with performance-optimized motion effects
- Login/Logout functionality integrated into header navigation with smooth transitions

## Design Requirements

### Visual Theme
- Dark gaming aesthetic with performance-optimized neon purple and blue accents
- Cinematic fonts throughout with efficient text animations
- High-performance particle/glowing background effects with GPU acceleration and progressive loading
- Optimized hover effects on landing and ranks sections with smooth transitions
- Efficient neon glows and background light pulses throughout the interface with stable frame rates
- GPU-accelerated animation effects on transitions and hover states

### Interactive Elements
- High-performance smooth hover animations with responsive click feedback on all interactive elements
- Performance-optimized neon glow effects with GPU acceleration on rank cards and interface elements
- Smooth hover scaling effects with optimized easing curves and efficient glows
- GPU-accelerated transitions and animations across all devices with stable frame rates
- Consistent optimized animation timing and easing throughout with reduced motion jitter
- Sortable table headers with performance-optimized hover effects and efficient neon glows
- Filter input with GPU-accelerated gaming theme styling and smooth focus animations
- Login/Logout button with optimized hover effects and responsive state transitions
- Analytics cards with efficient neon highlights, hover scaling, and performance-optimized motion effects
- Progressive-loading spinners and skeleton states with smooth gaming theme styling
- Error messages with performance-optimized visual styling and GPU-accelerated transitions
- Motion-throttled dynamic background interactions with mouse movement on landing and admin pages
- Improved interactive element responsiveness with subtle scale, light pulse effects for better click feedback
- Live player counter with animated green glowing indicator and smooth refresh transitions

### Branding
- Subtle "Created by HS BOYZ" branding on home page, rank cards, and footer with efficient animations
- Footer text: "© 2026 HS BOYZ – Crafted for Craftfy" with performance-optimized glow effects
- Optional Discord and Instagram social icons in footer with GPU-accelerated hover animations

### Responsive Design
- Fully responsive layout for desktop, tablet, and mobile with optimized animations and stable performance
- Consistent high-performance user experience across all device sizes
- Content must display immediately with smooth entrance animations on both desktop and mobile devices
- Background effects must work properly on all screen sizes with maintained performance and stable frame rates
- Optimized animations that maintain smoothness and efficiency on mobile devices with motion throttling
- Admin table and analytics responsive design for mobile viewing with touch-optimized interactions
- Header navigation with Login/Logout button remains accessible on all screen sizes with consistent motion effects
- Page transition animations optimized for both desktop and mobile performance with GPU acceleration
- Live player counter responsive design ensuring visibility and proper styling across all devices

## Backend Requirements

The backend must store form submissions from the buy form, handle authentication, and provide live player count data. Each submission contains:
- Submission ID (unique identifier)
- Minecraft Username
- Discord ID  
- WhatsApp Number
- Submission Date/Timestamp

The backend must provide functionality to:
- Save new form submissions with unique IDs and timestamps
- Retrieve all stored submissions for the admin dashboard
- Generate analytics data including total order count and daily order counts through `getAnalyticsData` method
- **Fetch live player count from Minecraft server** through external API or server query
- Provide `getPlayerCount` method that returns current online player count
- Handle caching of player count data to optimize performance and reduce external API calls
- Handle Internet Identity authentication
- Verify admin user permissions
- Protect admin endpoints from unauthorized access
- Provide proper error handling for data retrieval operations and player count fetching
- Ensure reliable data fetching for React Query integration

Form submissions are stored in a Motoko map structure for persistence with timestamp tracking for analytics. Authentication state and admin verification are handled through Internet Identity integration. The `getAnalyticsData` method must return comprehensive analytics including submission counts and daily breakdowns. The player count functionality must be lightweight and efficient to support real-time updates without impacting site performance.

## Content Language

All application content is in English.
