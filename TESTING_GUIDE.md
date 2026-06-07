# Testing Guide - College Feedback Management System

## 🎯 Quick Test Instructions

### Access the Application
**URL:** http://localhost:5173

---

## 👨‍🎓 Student Portal Testing

### Test Data for Different Branches

#### AI-C24 (Artificial Intelligence - C24 Batch)
**Available Semesters:** 1, 2, 3, 4, 5

**Test PIN:** `23054-ai-027`
- **Branch:** AI-C24
- **Semester:** 5
- **Faculty Count:** 10 subjects

**Sample Faculty (Semester 5):**
1. ME-501 - Industrial Management and Entrepreneurship - Mr. Sai Kumar Verma
2. AI-502 - Fundamentals of Image Processing - Mr. Sai Kumar Verma
3. AI-503 - Machine Learning - Mrs. ASHEERA BEGUM
4. AI-574 - Internet of Things (IoT) - Mr. VIKRAM CHAKRAVORTTHY RALLA
5. AI-585 - Information Security - Mr. KUNZOTH PEMME
6. AI-506 - Image Processing Lab - Mr. KUNZOTH PEMME
7. AI-507 - Machine Learning Lab - Mrs. ASHEERA BEGUM
8. AI-578 - Internet of Things Lab - Mr. VIKRAM CHAKRAVORTTHY RALLA
9. CS-509 - System Administration Lab - Mr. Sai Kumar Verma
10. AI-510 - Project Work - Mr. NAMBURI SRINIVASA RAO

---

#### ECE-C24 (Electronics & Communication - C24 Batch)
**Available Semesters:** 1, 3, 5

**Test PIN:** `23054-ec-042`
- **Branch:** ECE-C24
- **Semester:** 5
- **Faculty Count:** 10 subjects

**Sample Faculty (Semester 5):**
1. EC-501 - Entrepreneurship & Startups - Mr. Sai Kumar Verma
2. EC-502 - Mobile & Optical Fibre Communication - Dr. Mohan Rao
3. EC-503 - Digital Circuit Design using Verilog HDL - Ms. Anjali Desai
4. EC-504 - Industrial & Power Electronics - Prof. Harish Kumar
5. CS-505A - Internet of Things (IoT) - Mr. VIKRAM CHAKRAVORTTHY RALLA
6. EC-506A - Embedded Systems with Arduino - Dr. Srinivas Reddy
7. EC-507 - Digital Circuit Design using Verilog HDL Lab - Mr. Naveen Kumar
8. EC-508 - Industrial & Power Electronics Lab - Ms. Rekha Singh
9. EC-509 - IOT & Arduino Programming Lab - Mr. Aditya Sharma
10. EC-510 - Project Work - Prof. Madhavi Rao

---

#### AI-C21 (Artificial Intelligence - C21 Batch)
**Available Semesters:** 5

**Test PIN:** `21054-ai-015`
- **Branch:** AI-C21
- **Semester:** 5
- **Faculty Count:** 10 subjects

---

#### ECE-C21 (Electronics & Communication - C21 Batch)
**Available Semesters:** 5

**Test PIN:** `21054-ec-028`
- **Branch:** ECE-C21
- **Semester:** 5
- **Faculty Count:** 10 subjects

---

## 📝 Feedback Questions (11 Questions)

Students will rate each faculty member on these 11 parameters (1-5 stars):

1. How the Teacher covered entire Syllabus as prescribed by University/College/Board?
2. How the Teacher covered relevant topics beyond syllabus?
3. Effectiveness of Teacher in terms of Technical Content / Course Material
4. Effectiveness of Teacher in terms of Communication and Presentation Skills
5. Effectiveness of Teacher in terms of use of Technology
6. Pace on which contents were covered
7. Motivation and Inspiration for students to learn
8. Support for the development of Students skill in terms of Practical Demonstration
9. Support for the development of Students skill in terms of Hands on Training
10. Clarity of expectations of students
11. Willingness to offer help and advice to Students

**Plus:** Optional comments for each faculty member

---

## 🔐 Admin Portal Testing

### Admin Login
**PIN:** `admin123`

### Admin Features
1. **View Submissions**
   - Select Branch and Semester
   - View list of students who submitted feedback
   - Click "View Details" to see individual feedback

2. **Analytics Dashboard**
   - Overall statistics
   - Faculty-wise performance
   - Question-wise ratings
   - Visual charts and graphs

3. **Export Data**
   - Download CSV reports
   - Filter by branch and semester

---

## 🧪 Complete Test Flow

### Student Feedback Submission

1. **Open Application**
   ```
   http://localhost:5173
   ```

2. **Click "Student Portal"**

3. **Enter Details:**
   - PIN: `23054-ai-027`
   - Branch: `AI-C24`
   - Semester: `5`

4. **Rate Faculty:**
   - Rate all 10 faculty members on 11 questions (1-5 stars)
   - Add optional comments
   - Click "Submit Feedback"

5. **Success Message:**
   - Confirmation screen appears
   - Option to submit another response

### Admin Review

1. **Click "Admin Portal"**

2. **Enter PIN:** `admin123`

3. **Select Filters:**
   - Branch: `AI-C24`
   - Semester: `5`

4. **View Data:**
   - See submitted feedback list
   - Click "View Details" for specific student
   - Click "View Analytics" for overall stats
   - Click "Download CSV" for export

---

## 📊 Database Structure

### Firestore Collections

#### `faculty_subjects`
```json
{
  "branch": "AI-C24",
  "semester": "5",
  "subject": "Machine Learning",
  "subcode": "AI-503",
  "faculty": "Mrs. ASHEERA BEGUM"
}
```

#### `feedback`
```json
{
  "pin": "23054-ai-027",
  "branch": "AI-C24",
  "semester": "5",
  "ratings": [
    {
      "subcode": "AI-503",
      "questionId": "q1",
      "rating": 5
    }
  ],
  "comments": [
    {
      "subcode": "AI-503",
      "comment": "Excellent teaching"
    }
  ],
  "submittedAt": "2024-11-20T10:30:00Z"
}
```

---

## 🔍 Troubleshooting

### No Faculty Found
- Ensure you selected the correct branch and semester combination
- Check available combinations in the test data above

### Feedback Already Submitted
- Each PIN can only submit once
- Use a different PIN for testing multiple submissions

### Network Error
- Check Firebase connection
- Verify .env file has correct credentials
- Check browser console for errors

---

## 📈 Total Data Added

- **Total Faculty Entries:** 100
- **Branches:** 4 (AI-C24, ECE-C24, AI-C21, ECE-C21)
- **Semesters:** Multiple (1-5 depending on branch)
- **Questions per Faculty:** 11
- **Total Possible Ratings per Student:** 110 (10 faculty × 11 questions)

---

## 🚀 Next Steps

1. Test student feedback submission
2. Test admin dashboard
3. Export CSV reports
4. Add more faculty data if needed
5. Deploy to production

**Firebase Console:** https://console.firebase.google.com/project/gioefeed/firestore
