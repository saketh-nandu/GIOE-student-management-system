# Firebase Setup Instructions

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name and follow the setup wizard

## 2. Enable Firestore Database

1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in production mode" or "Test mode"
4. Select a location

## 3. Get Firebase Configuration

1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click the web icon (</>)
4. Register your app
5. Copy the configuration values

## 4. Update .env File

Replace the values in `project/.env` with your Firebase config:

```
VITE_FIREBASE_API_KEY=your-api-key-here
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

## 5. Create Firestore Collections

Create these collections in Firestore:

### Collection: `faculty_subjects`
Fields for each document:
- `branch` (string): e.g., "CSE", "ECE", "MECH"
- `semester` (string): e.g., "1", "2", "3"
- `subject` (string): Subject name
- `subcode` (string): Subject code
- `faculty` (string): Faculty name

### Collection: `feedback`
This will be auto-created when students submit feedback.

## 6. Sample Data

Add sample faculty data:

```json
{
  "branch": "CSE",
  "semester": "3",
  "subject": "Data Structures",
  "subcode": "CS301",
  "faculty": "Dr. John Smith"
}
```

## 7. Firestore Rules (Optional)

For development, you can use these rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

For production, implement proper security rules.

## 8. Run the Application

```bash
npm run dev
```

Visit http://localhost:5173
