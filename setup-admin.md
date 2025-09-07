# Rentflix Admin Setup Guide

## Overview
This setup allows you to run the admin interface on a separate port (3005) from the user interface (3000), so you can test both simultaneously without logging in and out.

## Setup Steps

### 1. Install Dependencies
First, install the cross-env package for cross-platform environment variable support:

```bash
npm install --save-dev cross-env
```

### 2. Available Scripts

Now you have these scripts available:

**User Interface (Port 3000):**
```bash
npm run dev
```

**Admin Interface (Port 3005):**
```bash
npm run dev:admin
```

### 3. How It Works

- **Port 3000**: Regular user interface with normal navigation and user features
- **Port 3005**: Admin-only interface with sidebar navigation and admin dashboard

### 4. Key Features

**When running on port 3005 (Admin Mode):**
- Automatically redirects to `/admin` dashboard
- Shows admin sidebar navigation
- Blocks access to user-only routes
- Displays "Admin Mode" indicator in the header

**When running on port 3000 (User Mode):**
- Normal user interface
- Blocks access to `/admin` routes (redirects to `/home`)
- Standard user navigation

### 5. Testing the Setup

1. **Start User Interface:**
   ```bash
   npm run dev
   ```
   - Open http://localhost:3000
   - Should show the normal user interface

2. **Start Admin Interface (in a new terminal):**
   ```bash
   npm run dev:admin
   ```
   - Open http://localhost:3005
   - Should show the admin dashboard with sidebar

3. **Test Both Simultaneously:**
   - Keep both terminals running
   - You can now test user bookings on port 3000
   - Check admin dashboard on port 3005 without logging out

### 6. Environment Variables

The system uses the `ADMIN_MODE=true` environment variable to detect admin mode. This is automatically set by the `dev:admin` script.

### 7. Production Scripts

For production deployment:

**Build for User Mode:**
```bash
npm run build
npm run start
```

**Build for Admin Mode:**
```bash
npm run build:admin
npm run start:admin
```

## Troubleshooting

1. **If cross-env is not working on Windows:**
   - Make sure you installed it: `npm install --save-dev cross-env`
   - Restart your terminal after installation

2. **If ports are already in use:**
   - Kill existing processes or use different ports
   - You can modify the port numbers in package.json if needed

3. **If admin routes are not working:**
   - Make sure you're accessing the correct port (3005 for admin)
   - Check that the ADMIN_MODE environment variable is set

## Benefits

- **No more logging in/out**: Test both interfaces simultaneously
- **Faster development**: Instant feedback on both user and admin sides
- **Better testing**: See real-time updates when users make bookings
- **Cleaner separation**: Admin and user interfaces are completely separate
