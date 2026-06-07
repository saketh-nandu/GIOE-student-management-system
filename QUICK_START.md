# 🚀 Quick Start Guide

## Your Feedback System is Ready!

**Application URL:** http://localhost:5173

---

## ✅ What's Been Set Up

1. ✅ Firebase project connected (`gioefeed`)
2. ✅ 100 faculty entries added across 4 branches
3. ✅ 11 feedback questions configured (matching your image)
4. ✅ Student and Admin portals ready
5. ✅ Dev server running

---

## 🎯 Test Right Now

### Option 1: Login with Existing User
1. Go to http://localhost:5173
2. Click **"Student Portal"**
3. Click **"Login"** tab
4. Enter PIN: `23054-ai-027`
5. Click Login
6. Rate 10 faculty members on 11 questions
7. Submit feedback

### Option 2: Sign Up New User
1. Click **"Student Portal"**
2. Click **"Sign Up"** tab
3. Enter:
   - PIN: `23054-ai-999` (any unique PIN)
   - Name: Your name
   - Branch: `AI-C24`
   - Semester: `5`
4. Click Sign Up
5. Rate faculty and submit

### Option 3: Use Pre-registered Account
**Login credentials:**
- PIN: `23054-ai-027` (AI-C24, Semester 5)
- PIN: `23054-ec-042` (ECE-C24, Semester 5)

### Admin Access
1. Click **"Admin Portal"**
2. Enter PIN: `admin123`
3. Select Branch: `AI-C24` or `ECE-C24`
4. Select Semester: `5`
5. View submissions, analytics, and download CSV

---

## 📊 Available Data

### Branches & Semesters
- **AI-C24:** Semesters 1, 2, 3, 4, 5 (50 faculty entries)
- **ECE-C24:** Semesters 1, 3, 5 (30 faculty entries)
- **AI-C21:** Semester 5 (10 faculty entries)
- **ECE-C21:** Semester 5 (10 faculty entries)

### Feedback Questions (11 Total)
1. How the Teacher covered entire Syllabus
2. How the Teacher covered topics beyond syllabus
3. Technical Content / Course Material effectiveness
4. Communication and Presentation Skills
5. Use of Technology
6. Pace of content coverage
7. Motivation and Inspiration
8. Practical Demonstration support
9. Hands on Training support
10. Clarity of expectations
11. Willingness to help and advise

---

## 📁 Important Files

- **TESTING_GUIDE.md** - Complete test scenarios and data
- **FIREBASE_SETUP.md** - Firebase configuration details
- **README.md** - Full documentation

---

## 🔗 Firebase Console

View your data: https://console.firebase.google.com/project/gioefeed/firestore

---

## 🎨 Features

✅ **Login/Signup System** - User authentication with PIN
✅ **11-question feedback form** - Matches your image format
✅ **Star rating system** - 1-5 stars per question
✅ **Subject code display** - Faculty names hidden (only subcode shown)
✅ **Duplicate prevention** - Users can't submit twice
✅ **Admin dashboard** - View all submissions
✅ **Analytics** - Faculty-wise performance reports
✅ **CSV export** - Download feedback data
✅ **Real-time Firebase sync**
✅ **Responsive design**

---

## 🛠️ Commands

```bash
# Development server (already running)
npm run dev

# Build for production
npm run build

# Deploy to Firebase
npm run build
firebase deploy

# Add more faculty data
node add-all-faculty-data.js
```

---

## 💡 Tips

- Each PIN can submit feedback only once
- Use different PINs to test multiple submissions
- Admin can view all submissions and analytics
- CSV export includes all ratings and comments
- Refresh browser if you don't see changes

---

**Ready to test? Open http://localhost:5173 now!** 🎉
