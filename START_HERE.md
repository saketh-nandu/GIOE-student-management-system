# 🚀 START HERE - Quick Setup Guide

## Your Feedback System is Ready!

**Application URL:** http://localhost:5173

---

## 🎯 Quick Test (2 Minutes)

### Step 1: Login as Admin
1. Open http://localhost:5173
2. Click **"Login"** tab
3. Enter PIN: `00000-admin-001`
4. Click Login

### Step 2: View Semester Management
1. Click **"Semester Management"** tab
2. See all students and their current semesters
3. Try promoting a student (click "Promote" button)

### Step 3: Login as Student
1. Click **Logout** (top right)
2. Click **"Login"** tab
3. Enter PIN: `23054-ai-027`
4. Click Login

### Step 4: Submit Feedback
1. Click **"Submit Feedback"** card
2. Rate 10 faculty members on 11 questions
3. Add optional comments
4. Click **"Submit Feedback"**

### Step 5: View Profile
1. Go back to home (if not there)
2. Click **"My Profile"** card
3. See your information and running semester
4. Try editing your name

---

## 📋 Login Credentials

### Admin
```
PIN: 00000-admin-001
```

### Students
```
PIN: 23054-ai-027  (AI-C24, Semester 5)
PIN: 23054-ec-042  (ECE-C24, Semester 5)
PIN: 21054-ai-015  (AI-C21, Semester 5)
```

---

## ✨ Key Features

### 🔐 Authentication
- Login/Signup system
- Session persistence
- Secure PIN-based auth

### 👤 Student Features
- Personal profile page
- View running semester
- Submit feedback for current semester only
- Cannot submit twice for same semester

### 👨‍💼 Admin Features
- View all feedback submissions
- Analytics dashboard
- Promote students to next semester
- Bulk semester updates
- CSV export

---

## 🎓 How It Works

### For Students:
1. **Sign up** with PIN, name, and curriculum
2. System assigns you to **Semester 1** by default
3. You can **submit feedback** for your current running semester
4. After admin promotes you, you can submit for next semester
5. View your **profile** anytime

### For Admins:
1. **Login** with admin PIN
2. **View feedback** submissions and analytics
3. **Manage semesters** - promote students individually or in bulk
4. **Download reports** as CSV

---

## 🔄 Semester Flow Example

```
Student joins → Semester 1
  ↓ (submits feedback)
Admin promotes → Semester 2
  ↓ (submits feedback)
Admin promotes → Semester 3
  ↓ (submits feedback)
Admin promotes → Semester 4
  ↓ (submits feedback)
Admin promotes → Semester 5
  ↓ (submits feedback)
Completes program ✅
```

---

## 🧪 Test Scenarios

### Scenario 1: New Student Signup
```
1. Click "Sign Up"
2. PIN: 23054-ai-999
3. Name: John Doe
4. Curriculum: C24
5. Submit feedback for Semester 1
```

### Scenario 2: Duplicate Prevention
```
1. Login as 23054-ai-027
2. Try to submit feedback
3. Should show: "Already submitted for Semester 5"
```

### Scenario 3: Semester Promotion
```
1. Login as admin
2. Go to Semester Management
3. Find a student in Semester 1
4. Click "Promote"
5. Student moves to Semester 2
```

### Scenario 4: Bulk Promotion
```
1. Login as admin
2. Go to Semester Management
3. Click "Promote All Students"
4. Confirm
5. All students move to next semester
```

---

## 📁 Important Files

- **NEW_FEATURES.md** - Complete feature documentation
- **CHANGES.md** - Recent changes log
- **TESTING_GUIDE.md** - Detailed test scenarios
- **QUICK_START.md** - Quick reference

---

## 🛠️ Useful Commands

```bash
# Add admin user (already done)
node add-admin-user.js

# Add test students (already done)
node add-test-user.js

# Check database contents
node check-firebase-data.js

# Development server (already running)
npm run dev

# Build for production
npm run build

# Deploy to Firebase
firebase deploy
```

---

## 🗂️ Database Collections

### `users`
- Student and admin accounts
- Includes running semester info

### `faculty_subjects`
- 100 faculty entries
- Organized by branch and semester

### `feedback`
- Student feedback submissions
- Linked to PIN, branch, and semester

---

## 💡 Tips

1. **Students** can only submit feedback for their current running semester
2. **Admins** control when students move to next semester
3. **Profile page** shows current semester clearly
4. **Logout** button is in the top right header
5. **Session persists** - you stay logged in on refresh

---

## 🎉 You're All Set!

Open **http://localhost:5173** and start testing!

**Questions?** Check the documentation files or Firebase console:
https://console.firebase.google.com/project/gioefeed/firestore

---

**Happy Testing! 🚀**
