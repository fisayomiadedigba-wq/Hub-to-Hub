# Hub-to-Hub (H2H) Logistics

A comprehensive logistics management system built with React, Vite, and Firebase. H2H provides role-based dashboards for parcel tracking, branch management, and real-time notifications.

## Features

### Role-Based Dashboards
- **Admin Dashboard** - Analytics overview, user management, audit logs
- **Manager Dashboard** - Branch management, staff assignments, performance tracking
- **Vendor Dashboard** - Parcel tracking, subscription management, QR scanning
- **Store Counter** - Mobile-first parcel receiving, pickup verification, activity logging

### Core Functionality
- 🔐 Firebase Authentication (Email/Password)
- 📊 Real-time data with Firestore
- 🔔 Push notifications with Firebase Cloud Messaging
- �️ Image storage with Cloudinary
- �📦 Parcel lifecycle management (receive → payment → pickup)
- 🏢 Multi-branch support
- 📱 Mobile-responsive design
- 🌙 Dark mode support
- 📤 Data export (CSV, JSON)
- 🔍 Search and filtering
- 📋 Activity and audit logging

## Tech Stack

- **Frontend**: React 19, Vite 8, TypeScript 5.7
- **Styling**: Tailwind CSS v4
- **Backend**: Firebase (Auth, Firestore, Cloud Messaging, Cloud Functions)
- **Build Tool**: Vite
- **Package Manager**: pnpm

## Prerequisites

- Node.js 18+
- pnpm
- Firebase account
- Git

## Installation

1. Clone the repository:
```bash
git clone https://github.com/fisayomiadedigba-wq/Hub-to-Hub.git
cd Hub-to-Hub
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

The app will be available at `http://localhost:8443`

## Firebase Setup

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project named "H2H Logistics"

### 2. Enable Services
- **Authentication**: Enable Email/Password provider
- **Firestore Database**: Create database (start in test mode)
- **Cloud Messaging**: Enable and configure web push

### 3. Configure Cloudinary
1. Go to [Cloudinary Console](https://cloudinary.com/console)
2. Create an account or sign in
3. Navigate to Settings > Upload
4. Create an upload preset named "Hub to hub" with:
   - Signing mode: Unsigned
   - Allowed formats: jpg, png, webp
   - Max file size: 5MB
5. Update `src/cloudinary/config.ts` with your API secret (for server-side operations)

### 4. Configure Firebase
The Firebase configuration is already set up in `src/firebase/config.ts` with your project credentials.

### 5. Deploy Firestore Rules
1. Go to Firebase Console > Firestore Database > Rules
2. Copy the contents of `firestore.rules`
3. Paste and publish

### 6. Deploy Cloud Functions
```bash
cd functions
pnpm install
cd ..
npx firebase login
npx firebase deploy --only functions
```

## Project Structure

```
src/
├── firebase/
│   ├── config.ts          # Firebase initialization
│   ├── types.ts           # TypeScript interfaces
│   ├── firestore.ts       # Firestore service functions
│   └── messaging.ts       # FCM utilities
├── cloudinary/
│   ├── config.ts          # Cloudinary configuration
│   └── upload.ts         # Image upload utilities
├── context/
│   ├── AuthContext.tsx    # Authentication state
│   ├── NotificationContext.tsx  # Notification system
│   └── ThemeContext.tsx   # Theme management
├── components/
│   ├── NotificationPanel.tsx
│   ├── QRScanner.tsx
│   ├── ParcelTimeline.tsx
│   ├── AuditLog.tsx
│   ├── ImageUpload.tsx    # Cloudinary image upload
│   └── ...
├── AdminDashboard.tsx     # Admin interface
├── ManagerDashboard.tsx   # Manager interface
├── VendorDashboard.tsx    # Vendor interface
├── StoreCounter.tsx       # Store counter interface
├── App.tsx                # Main app and routing
└── main.tsx               # Entry point

functions/
├── index.js               # Cloud Functions
└── package.json

public/
└── firebase-messaging-sw.js  # Service worker for FCM
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm format` - Format code with oxfmt

## Cloud Functions

The following Cloud Functions are deployed:

### Callable Functions
- `sendNotification` - Send notification to a specific user
- `sendBulkNotification` - Send notification to multiple users

### Firestore Triggers
- `onParcelCreated` - Notify branch staff when parcel received
- `onParcelStatusChange` - Notify vendor on status updates
- `onPaymentReceived` - Notify staff on payment confirmation
- `onUserCreated` - Notify admins on new user signup

### Scheduled Functions
- `dailyParcelDigest` - Daily 9 AM digest of pending parcels

## Firestore Collections

- **users** - User profiles and authentication data
- **parcels** - Parcel information and tracking
- **branches** - Branch locations and details
- **activityLogs** - Activity history
- **auditLogs** - Security and compliance logs
- **subscriptions** - User subscription plans
- **notifications** - In-app notifications

## Security

- Role-based access control (RBAC)
- Firestore security rules
- Firebase Authentication
- Auto-logout after 30 minutes of inactivity

## Deployment

### Build for Production
```bash
pnpm build
```

### Deploy to Firebase Hosting
```bash
npx firebase login
npx firebase deploy
```

### Deploy Only Functions
```bash
npx firebase deploy --only functions
```

### Deploy Only Firestore Rules
```bash
npx firebase deploy --only firestore:rules
```

## Environment Variables

No environment variables are required as Firebase config is hardcoded in `src/firebase/config.ts`. For production, consider using environment variables for sensitive data.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is proprietary software. All rights reserved.

## Support

For support, contact the development team or open an issue in the GitHub repository.
