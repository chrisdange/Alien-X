# Rentflix Project Documentation

## Table of Contents

1. Introduction & Overview
2. Project Goals & Vision
3. Technology Stack
4. System Architecture
5. Folder Structure & Codebase Tour
6. Database Design & Prisma Schema
7. User Roles & Permissions
8. Authentication with Clerk
9. Frontend: Next.js App Router
10. UI/UX Design Principles
11. Global Styles & Theming
12. Navigation & Routing
13. Landing Page & Home Features
14. Car Browsing & Filtering
15. Car Details Page
16. Favorites (Saved Cars)
17. User Profile & Account Management
18. Admin Dashboard Overview
19. Admin: Stats & Analytics
20. Admin: Users Management
21. Admin: Cars Management
22. Admin: Bookings Management
23. Admin: Featured Cars
24. Admin: Quick Actions
25. Admin: Recent Activity & Bookings
26. API Endpoints: Overview
27. API: Cars Endpoints
28. API: Bookings Endpoints
29. API: Users Endpoints
30. API: Analytics Endpoint
31. API: Featured Cars Endpoint
32. Security & Best Practices
33. Error Handling & Loading States
34. Testing & Debugging
35. Deployment (Vercel, .env, etc.)
36. Customization & Extensibility
37. Known Issues & Future Improvements
38. Appendix: Code Snippets & References

---

# 1. Introduction & Overview

Rentflix is a comprehensive, full-stack car rental marketplace web application. It is designed to connect car owners and renters in a seamless, secure, and user-friendly environment. Users can browse a wide selection of cars, filter by various criteria, and book vehicles for their needs. The platform also provides a robust admin dashboard for managing users, cars, bookings, and viewing analytics. Rentflix leverages modern technologies such as Next.js, Prisma, PostgreSQL, Clerk for authentication, and Tailwind CSS for a visually appealing and responsive user interface. The project is built with scalability, maintainability, and security in mind, making it suitable for both startups and established businesses in the car rental industry.

---

# 2. Project Goals & Vision

The primary goal of Rentflix is to revolutionize the car rental experience by providing a digital platform that is intuitive, efficient, and secure. The vision is to:

- Offer a seamless, user-friendly platform for both renters and car owners, making the process of finding and renting a car as easy as possible.
- Empower administrators with advanced management and analytics tools to oversee the platform’s operations and make data-driven decisions.
- Ensure the application is secure, scalable, and easy to maintain for future growth and feature expansion.
- Deliver a visually stunning, modern, and responsive user experience that stands out in the market.
- Foster trust and transparency between users and the platform through clear communication, robust support features, and reliable service.

---

# 3. Technology Stack

Rentflix is built using a modern technology stack to ensure performance, reliability, and ease of development:

- **Frontend:** Next.js (App Router) for server-side rendering and routing, React for building interactive UIs, Tailwind CSS for utility-first styling, Lucide Icons for consistent iconography, and Recharts for data visualization.
- **Backend:** Next.js API routes handle server-side logic, Prisma ORM provides type-safe database access, and PostgreSQL serves as the primary relational database.
- **Authentication:** Clerk is used for secure, scalable user authentication and management, supporting social logins and role-based access.
  -- **Payments:** Stripe integration enables secure, real-time payment processing for bookings.
- **State Management:** React hooks are used for local and global state management, ensuring a responsive and dynamic user experience.
- **UI Components:** A mix of custom components and shadcn/ui library components are used for a cohesive and reusable UI.
- **Deployment:** The app is optimized for deployment on Vercel, leveraging its serverless infrastructure for scalability and speed.

---

# 4. System Architecture

Rentflix is architected for modularity and scalability. The application is divided into clear layers:

- **Frontend Layer:** Built with Next.js and React, it handles all user interactions, rendering, and routing. The App Router enables nested layouts and dynamic routes for a flexible UI.
- **API Layer:** Next.js API routes serve as the backend, handling requests for data, authentication, and business logic. This keeps the frontend and backend tightly integrated.
- **Database Layer:** Prisma ORM manages all interactions with the PostgreSQL database, providing type safety and easy migrations.
- **Authentication Layer:** Clerk manages user sessions, roles, and permissions, ensuring secure access to both user and admin features.
- **Admin vs. User Separation:** The codebase and UI clearly separate user-facing features from admin tools, with role checks enforced at both the API and UI levels.
- **Extensibility:** The architecture allows for easy addition of new features, endpoints, and UI components as the platform grows.

---

# 5. Folder Structure & Codebase Tour

The codebase is organized for clarity and maintainability. Key folders include:

- `/app`: The main Next.js app directory, containing all pages, layouts, and API routes. This is where most of the application logic resides, including user and admin pages.
- `/components`: Houses all reusable UI components such as cards, tables, forms, buttons, and custom widgets. Promotes DRY (Don’t Repeat Yourself) principles.
- `/lib`: Contains utility libraries and helpers, including Prisma (database), Supabase (optional integrations), Stripe (for payments), and other shared logic.
- `/prisma`: Stores the Prisma schema (`schema.prisma`) and migration files, defining the database structure and enabling version control for database changes.
- `/public`: Static assets like images, videos, and icons are placed here for direct serving by Next.js.
- `/pages`: (If present) Legacy Next.js pages, maintained for backward compatibility or migration purposes.

This structure supports rapid development, easy onboarding for new developers, and clear separation of concerns.

---

# 6. Database Design & Prisma Schema

The Rentflix database is managed using Prisma ORM and PostgreSQL, providing a robust, scalable, and type-safe foundation for all data operations. The schema is designed to support all core features of the platform, including user management, car listings, bookings, payments, and more. Key models include:

- **User:** Stores user information such as unique ID, email, name, role (USER/ADMIN), profile image, phone number, and timestamps for account creation and updates. The `role` field is crucial for enforcing permissions throughout the app.
- **Car:** Contains all details about each car, including make, model, year, price, mileage, color, fuel type, transmission, body type, seat count, status (available/booked), and whether the car is featured. This model supports advanced filtering and search.
- **Booking:** Tracks all car rental transactions, linking users to cars, storing booking dates, status (pending, confirmed, cancelled), and payment information. This enables both users and admins to view and manage bookings.
- **Other Models:** Additional tables such as Payments (for transaction records), SavedCars (for user favorites), and TestDrives (for scheduling test drives) extend the platform’s functionality.

The full schema, including relationships and constraints, can be found in `prisma/schema.prisma`. This structure ensures data integrity, supports complex queries, and allows for future expansion.

---

# 7. User Roles & Permissions

Rentflix implements a robust role-based access control (RBAC) system to ensure that only authorized users can access sensitive features and data. The two primary roles are:

- **User:** Regular users can browse available cars, save favorites, make bookings, and manage their own profile and reservations. They have no access to admin features or management endpoints.
- **Admin:** Administrators have full access to the platform’s management tools, including user, car, and booking management, analytics, and featured car controls. Admins can change user roles, delete users, and view all activity on the platform.

Role checks are strictly enforced on all admin API routes and in the frontend UI, ensuring that only users with the appropriate permissions can perform sensitive actions. This approach enhances security and maintains data privacy.

---

# 8. Authentication with Clerk

Authentication and user management in Rentflix are handled by Clerk, a modern authentication provider that supports a wide range of features:

- **Email/password and social login:** Users can sign up or log in using their email address or supported social providers (Google, etc.), making onboarding fast and convenient.
- **Role assignment (USER/ADMIN):** Upon registration, users are assigned the USER role by default. Admins can promote users to ADMIN via the dashboard.
- **Session management:** Clerk manages user sessions securely, supporting persistent logins and automatic session expiration for security.
- **Secure API access:** All sensitive API endpoints require authentication, and Clerk tokens are validated on the server to prevent unauthorized access.

Clerk’s integration with Next.js ensures a seamless authentication experience across both the frontend and backend.

---

# 9. Frontend: Next.js App Router

Rentflix leverages the Next.js App Router for modern, file-based routing and layout management. Key features include:

- **Nested layouts:** The App Router allows for deeply nested layouts, enabling consistent headers, sidebars, and footers across different sections of the app (e.g., user vs. admin views).
- **Dynamic routes:** Pages like `/cars/[id]` and `/admin/cars/edit/[id]` use dynamic routing to display content based on URL parameters, supporting detailed car and booking views.
- **API routes:** Backend logic is implemented as API routes within the `/app/api` directory, keeping server-side code close to the frontend and simplifying deployment.

This approach results in a maintainable, scalable, and high-performance frontend architecture.

---

# 10. UI/UX Design Principles

Rentflix’s user interface is designed with modern aesthetics and usability in mind. Key principles include:

- **Glassmorphism and gradients:** The app uses glass-like surfaces, soft shadows, and vibrant gradients to create a visually appealing and contemporary look.
- **Responsive layouts:** All pages are fully responsive, ensuring a seamless experience on desktops, tablets, and mobile devices.
- **Consistent use of cards, tables, and modals:** Data is presented in clear, interactive components that enhance readability and usability.
- **Accessibility and usability:** The design follows accessibility best practices, including proper color contrast, keyboard navigation, and screen reader support, making the app usable for everyone.

---

# 11. Global Styles & Theming

Rentflix uses Tailwind CSS for utility-first styling, enabling rapid development and consistent design across the application. Theming is supported out of the box, allowing users to switch between light and dark modes for optimal readability and comfort. Global styles are defined in `app/globals.css`, ensuring a unified look and feel throughout the platform. The use of CSS variables and Tailwind’s configuration makes it easy to customize colors, spacing, and typography to match branding requirements or user preferences.

**Key Points:**

- **Tailwind CSS:** Rentflix leverages Tailwind’s utility classes for rapid prototyping and consistent design. This approach reduces the need for custom CSS, speeds up development, and ensures a cohesive look across all components.
- **Global Styles:** The `app/globals.css` file contains base styles, font imports, and CSS variables. This file is loaded globally, so all pages and components inherit the same foundational styles.
- **Theming:** Users can toggle between light and dark modes using the theme switcher in the UI. The theme state is managed globally (see `components/theme-provider.jsx`), and Tailwind’s dark mode utilities are used to apply the correct styles. This ensures accessibility and user comfort in different lighting conditions.
- **Customization:** Tailwind’s configuration (`tailwind.config.js`) is customized to include Rentflix’s brand colors, font families, and spacing scales. This makes it easy to update the look and feel of the app to match branding requirements or user preferences.
- **Responsive Design:** Tailwind’s responsive utilities ensure that all styles adapt seamlessly to different screen sizes, providing a consistent experience on desktop, tablet, and mobile devices.
- **Extensibility:** Developers can easily extend or override global styles as needed, thanks to the modular approach of Tailwind and the use of CSS variables.

**Example:**

```css
/* app/globals.css */
:root {
  --color-primary: #4f46e5;
  --color-secondary: #06b6d4;
  --color-background: #f9fafb;
  --color-foreground: #18181b;
}

body {
  @apply bg-background text-foreground font-sans;
}
```

**Theme Provider:**

The `components/theme-provider.jsx` component manages the theme state (light/dark) and applies the appropriate classes to the `<html>` or `<body>` element. This enables instant theme switching and ensures that all Tailwind dark mode utilities work as expected.

**Tailwind Configuration:**

The `tailwind.config.js` file is customized to include Rentflix’s brand palette, font families, and other design tokens. This allows for easy updates and ensures design consistency.

**Summary:**

By centralizing global styles and theming, Rentflix achieves a visually unified, easily customizable, and accessible user interface that can evolve with branding or user needs.

# 12. Navigation & Routing

Navigation in Rentflix is intuitive and role-based. The main navigation bar (header) provides quick access to core features such as browsing cars, viewing favorites, and accessing the user profile. For administrators, a sidebar is available in the admin dashboard, offering links to user, car, and booking management, analytics, and quick actions. Navigation elements are dynamically rendered based on the user’s role, ensuring that users only see options relevant to their permissions. Routing is handled by Next.js App Router, supporting both static and dynamic routes for a seamless user experience.

---

# 13. Landing Page & Home Features

The landing page is designed to engage visitors and encourage them to explore the platform. It features a prominent hero section with a clear call-to-action, inviting users to browse or sign up. A carousel showcases featured cars, highlighting premium listings and special offers. The "How It Works" section explains the rental process in simple steps, making it easy for new users to get started. Testimonials and trust signals (such as customer reviews and security badges) build credibility and reassure users of the platform’s reliability.

---

# 14. Car Browsing & Filtering

Users can browse all available cars using a responsive grid or list view. Powerful filtering options allow users to narrow down results by make, model, price range, city, year, color, and more. The search functionality provides instant results as users type, making it easy to find specific vehicles. The UI adapts to different screen sizes, ensuring a smooth experience on both desktop and mobile devices. Each car listing displays key details, images, and a link to the full car details page.

---

# 15. Car Details Page

The car details page provides comprehensive information about each vehicle, including high-quality images, specifications (make, model, year, mileage, color, fuel type, transmission, etc.), pricing, and dealership contact details. Users can initiate the booking process directly from this page, selecting dates and proceeding to payment. Share and favorite buttons allow users to save cars for later or share listings with friends. The page is designed for clarity and ease of use, with all relevant information readily accessible.

---

# 16. Favorites (Saved Cars)

Rentflix allows users to save cars to their favorites for easy access later. Favorites are stored on a per-user basis, ensuring that each user’s list is private and persistent across sessions. The header includes a quick link to the favorites page, where users can view, manage, and book their saved cars. This feature enhances user engagement and encourages repeat visits.

---

# 17. Booking Flow & Payments

The booking process is streamlined for convenience and security. Users select a car, choose their desired rental dates, and proceed to booking. Payment is handled via Stripe, ensuring secure and reliable transactions. Upon successful payment, users receive a booking confirmation and can track the status of their reservation from their profile. The system supports multiple booking statuses (pending, confirmed, cancelled) and provides clear feedback at each step.

---

# 18. Stripe Integration

Stripe is integrated into Rentflix to provide secure, real-time payment processing for car bookings. The client-side integration uses the Stripe Checkout session, which handles payment initiation, success, failure, and cancellation events. All payment data is securely transmitted and verified, protecting both users and the platform from fraud. The integration is designed to be seamless, with clear instructions and feedback for users throughout the payment process.

---

# 19. User Profile & Account Management

Each user has a dedicated profile page where they can view and edit their personal information, including name, email, and profile picture. Users can also manage their bookings and favorites from this page, making it easy to keep track of reservations and saved cars. Account settings are secured, with options for password changes and session management. The profile page is designed for simplicity and security, giving users full control over their account.

---

# 20. Admin Dashboard Overview

The admin dashboard is a powerful tool for platform administrators, accessible only to users with the ADMIN role. It provides an overview of key statistics, including total users, cars, bookings, and featured cars. Quick links and widgets allow admins to navigate to user, car, and booking management sections, as well as analytics and featured car controls. The dashboard is designed for efficiency, enabling admins to monitor and manage the platform with ease.

---

# 21. Admin: Stats & Analytics

The admin dashboard features a comprehensive analytics section, providing administrators with valuable insights into platform activity. Stats cards display real-time counts for users, cars, bookings, and featured cars, allowing admins to monitor growth and engagement at a glance. An interactive analytics chart, powered by Recharts, visualizes bookings per month, helping admins identify trends and make data-driven decisions. All analytics data is fetched securely from the `/api/admin/analytics` endpoint, ensuring accuracy and up-to-date information.

---

# 22. Admin: Users Management

Admins can view and manage all registered users from a dedicated management page. Features include the ability to search and filter users by name, email, or role, change user roles (promote to ADMIN or demote to USER), and delete users if necessary. The user management interface is designed for efficiency, with bulk actions and confirmation dialogs to prevent accidental changes. All actions are protected by role checks to ensure only authorized admins can make modifications.

---

# 23. Admin: Cars Management

The cars management section allows admins to oversee the entire car inventory. Admins can add new cars, edit existing listings, delete cars, and mark vehicles as featured for promotion on the homepage. Advanced search and filtering options make it easy to find specific cars based on make, model, year, price, or status. The interface supports bulk actions and provides clear feedback for all operations.

---

# 24. Admin: Bookings Management

Admins have full visibility and control over all bookings made on the platform. The bookings management page displays a sortable, filterable table of all reservations, including user, car, date, and status. Admins can change the status of bookings (e.g., confirm, cancel), delete bookings, and search for specific reservations. This ensures efficient handling of customer requests and helps maintain accurate records.

---

# 25. Admin: Featured Cars

Admins can promote specific cars by marking them as featured. Featured cars are highlighted on the homepage and in promotional carousels, increasing their visibility to users. The featured status can be toggled from the cars management page, and changes are reflected instantly. The `/api/featured-cars` endpoint provides a list of all featured cars for use in the frontend.

---

# 26. Admin: Quick Actions

To streamline admin workflows, the dashboard includes quick action buttons for common tasks such as adding a new car, viewing users, managing bookings, and accessing car management. These buttons are prominently displayed and styled for easy access, helping admins perform routine operations with minimal clicks.

---

# 27. Admin: Recent Activity & Bookings

The admin dashboard provides a real-time feed of recent activity, including new user signups and recent bookings. A dedicated table lists the latest bookings with details such as user, car, date, and status, allowing admins to monitor platform usage and respond quickly to new activity. This feature helps maintain oversight and ensures a responsive customer experience.

---

# 28. API Endpoints: Overview

Rentflix exposes a set of RESTful API routes under `/app/api` to handle all backend operations. These endpoints are organized by resource (users, cars, bookings, analytics, etc.) and follow standard REST conventions. All admin endpoints are protected by role checks to prevent unauthorized access. API responses are returned in JSON format, making them easy to consume from the frontend or external integrations.

---

# 29. API: Cars Endpoints

- `/api/admin/cars`: Allows admins to list, add, edit, and delete cars. Supports filtering and pagination for efficient management of large inventories.
- `/api/cars/[id]`: Retrieves detailed information about a specific car, including all attributes and availability status.
- `/api/cars/[id]/favorite`: Enables authenticated users to add or remove a car from their favorites list, enhancing user engagement and personalization.

---

# 30. API: Bookings Endpoints

- `/api/admin/bookings`: Admin endpoint for listing, editing, and deleting all bookings on the platform. Supports filtering by user, car, date, and status.
- `/api/bookings/[id]`: Retrieves details of a specific booking, including user, car, dates, and payment status. Used for both user and admin views.

---

# 31. API: Users Endpoints

- `/api/admin/users`: Admin endpoint for listing, editing, and deleting users. Supports role changes and user search.
- `/api/users/[id]`: Retrieves detailed information about a specific user, including profile data and booking history.

---

# 32. API: Analytics Endpoint

- `/api/admin/analytics`: Provides aggregated analytics data, such as bookings per month, for use in the admin dashboard’s analytics chart. Returns a JSON array with month and bookings count, enabling trend analysis and reporting.

---

# 33. API: Featured Cars Endpoint

- `/api/featured-cars`: Returns a list of all cars marked as featured. This endpoint is used to populate the homepage carousel and other promotional sections, ensuring users see the best listings first.

---

# 34. Security & Best Practices

Security is a top priority in Rentflix. All admin endpoints are protected by strict role checks, ensuring only authorized users can access sensitive data and features. Authentication is required for all actions that modify data or access private information. Sensitive data is never exposed to the client, and environment variables are managed securely in `.env` files. Regular code reviews and dependency updates help maintain a secure and reliable platform.

---

# 35. Error Handling & Loading States

Rentflix provides a smooth user experience even in the face of errors or slow network conditions. Skeleton loaders are displayed while data is loading, giving users immediate visual feedback. User-friendly error messages explain issues clearly and suggest next steps. Graceful fallback UIs ensure that the app remains usable even if some features are temporarily unavailable.

---

# 36. Testing & Debugging

Both manual and automated testing are recommended to ensure the reliability and quality of Rentflix. Developers can use browser dev tools and application logs to debug issues efficiently. Error boundaries are implemented in React components to catch and handle unexpected errors, preventing crashes and improving stability.

---

# 37. Deployment (Vercel, .env, etc.)

Rentflix is optimized for deployment on Vercel, which provides fast, scalable, and serverless hosting for Next.js applications. All secrets and configuration values (such as database URLs, Clerk keys, and Stripe keys) are stored securely in `.env` files. Environment variables are used throughout the codebase to keep sensitive information out of source control and enable easy configuration across environments.

---

# 38. Customization & Extensibility

The Rentflix codebase is highly modular, making it easy to add new features or customize existing ones. Theming and branding can be adjusted via Tailwind’s configuration, and the API/database schema can be extended to support new business requirements. This flexibility ensures that Rentflix can evolve alongside your needs.

---

# 39. Known Issues & Future Improvements

Current known issues include a bug with featured cars not always displaying as expected. The contact form/section was removed but can be re-added if needed. Planned improvements include more advanced analytics, reporting features, and ongoing UI/UX enhancements based on user feedback.

---

# 40. Appendix: Code Snippets & References

This section includes example code for key API routes, React components, and custom hooks used throughout the project. It also provides links to official documentation for Next.js, Prisma, Clerk, and Stripe, serving as a handy reference for further development and troubleshooting.

---

_End of Documentation_
