# College Feedback Management System

A modern web application for collecting and managing student feedback on faculty performance.

## 🚀 Quick Start

The application is already connected to Firebase and running at **http://localhost:5173**

### Test the Application

1. **Student Portal**
   - Click "Student Portal"
   - Enter PIN: `23054-ai-027`
   - Select Branch: `AI-C24`
   - Select Semester: `5`
   - Rate 10 faculty members on 11 questions (1-5 stars)

2. **Admin Portal**
   - Click "Admin Portal"
   - Enter PIN: `admin123`
   - View feedback submissions and analytics

**See TESTING_GUIDE.md for complete test data and instructions**

## 📦 Firebase Setup (Already Done!)

✅ Firebase project created: `gioefeed`
✅ Firestore database configured
✅ Security rules deployed
✅ Sample faculty data added
✅ Environment variables configured

## 🗂️ Firestore Collections

### `faculty_subjects`
- `branch`: Branch name (CSE, ECE, MECH, etc.)
- `semester`: Semester number
- `subject`: Subject name
- `subcode`: Subject code
- `faculty`: Faculty name

### `feedback`
- `pin`: Student PIN
- `branch`: Branch name
- `semester`: Semester number
- `ratings`: Array of rating objects
- `comments`: Array of comment objects
- `submittedAt`: Timestamp

## 🛠️ Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to Firebase Hosting
npm run build
firebase deploy --only hosting

# Add more sample data
node add-sample-data.js
```

## 📊 Firebase Console

View your data: https://console.firebase.google.com/project/gioefeed/firestore

## 🔐 Admin Access

Default admin PIN: `admin123` (configured in `AdminLogin.tsx`)

## 📝 Adding More Faculty

You can add faculty data in two ways:

1. **Firebase Console**: Go to Firestore and manually add documents
2. **Script**: Modify `add-sample-data.js` and run it

## 🌐 Deployment

To deploy to Firebase Hosting:

```bash
npm run build
firebase deploy
```

Your app will be live at: https://gioefeed.web.app

## 📱 Features

- ✅ Student feedback submission
- ✅ Admin dashboard
- ✅ Analytics and reports
- ✅ CSV export
- ✅ Real-time data sync
- ✅ Responsive design
- ✅ Secure Firebase backend

## 🔧 Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Firebase Firestore
- Lucide Icons
