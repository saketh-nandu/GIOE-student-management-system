import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCQ9rfb6IqxK4NtfdCMo72OM6X-rKOD0w8",
  authDomain: "gioefeed.firebaseapp.com",
  projectId: "gioefeed",
  storageBucket: "gioefeed.firebasestorage.app",
  messagingSenderId: "223903372422",
  appId: "1:223903372422:web:97a455f3ceee9c89d1ad07"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// C24 AI Subjects Data
const c24AISem1 = [
  { branch: "AI-C24", semester: "1", subject: "Basic English", subcode: "HU-101", faculty: "Dr. Rajesh Kumar" },
  { branch: "AI-C24", semester: "1", subject: "Basic Engineering Mathematics", subcode: "SC-102", faculty: "Prof. Anita Sharma" },
  { branch: "AI-C24", semester: "1", subject: "Basic Physics", subcode: "SC-103", faculty: "Dr. Suresh Patel" },
  { branch: "AI-C24", semester: "1", subject: "General Engineering Chemistry", subcode: "SC-104", faculty: "Prof. Meera Singh" },
  { branch: "AI-C24", semester: "1", subject: "Computer Fundamentals & Hardware", subcode: "CS-105", faculty: "Mr. Vikram Reddy" },
  { branch: "AI-C24", semester: "1", subject: "Basic Electrical & Electronics Engineering", subcode: "CS-106", faculty: "Dr. Priya Gupta" },
  { branch: "AI-C24", semester: "1", subject: "Engineering Drawing-I", subcode: "ME-107", faculty: "Prof. Amit Verma" },
  { branch: "AI-C24", semester: "1", subject: "Computer Hardware & Maintenance Lab", subcode: "CS-108", faculty: "Mr. Ravi Kumar" },
  { branch: "AI-C24", semester: "1", subject: "Basic Science Lab", subcode: "SC-109", faculty: "Dr. Kavita Joshi" },
  { branch: "AI-C24", semester: "1", subject: "Computer Fundamentals Lab", subcode: "CS-110", faculty: "Ms. Neha Agarwal" }
];

const c24AISem2 = [
  { branch: "AI-C24", semester: "2", subject: "Technical English & Communication Skills", subcode: "HU-201", faculty: "Dr. Sanjay Mehta" },
  { branch: "AI-C24", semester: "2", subject: "Engineering Mathematics-II", subcode: "SC-202", faculty: "Prof. Deepak Rao" },
  { branch: "AI-C24", semester: "2", subject: "Applied Physics", subcode: "SC-203", faculty: "Dr. Pooja Nair" },
  { branch: "AI-C24", semester: "2", subject: "Applied Chemistry", subcode: "SC-204", faculty: "Prof. Ramesh Iyer" },
  { branch: "AI-C24", semester: "2", subject: "Programming in C", subcode: "CS-205", faculty: "Mr. Arjun Desai" },
  { branch: "AI-C24", semester: "2", subject: "Digital Electronics & Computer Organization", subcode: "CS-206", faculty: "Dr. Sneha Kapoor" },
  { branch: "AI-C24", semester: "2", subject: "Engineering Drawing-II (CAD)", subcode: "ME-207", faculty: "Prof. Manoj Tiwari" },
  { branch: "AI-C24", semester: "2", subject: "Programming in C Lab", subcode: "CS-208", faculty: "Ms. Priyanka Shah" },
  { branch: "AI-C24", semester: "2", subject: "Applied Physics & Chemistry Lab", subcode: "SC-209", faculty: "Dr. Anil Bhatt" },
  { branch: "AI-C24", semester: "2", subject: "Workshop Practice & CAD Lab", subcode: "ME-210", faculty: "Mr. Karan Malhotra" }
];

const c24AISem3 = [
  { branch: "AI-C24", semester: "3", subject: "Applied Engineering Mathematics", subcode: "SC-301", faculty: "Prof. Sunil Kumar" },
  { branch: "AI-C24", semester: "3", subject: "Digital Electronics", subcode: "EC-302", faculty: "Dr. Ashish Verma" },
  { branch: "AI-C24", semester: "3", subject: "Data Structures through C", subcode: "CS-303", faculty: "Mr. Rohit Sharma" },
  { branch: "AI-C24", semester: "3", subject: "OOPS through C++", subcode: "CS-304", faculty: "Ms. Divya Patel" },
  { branch: "AI-C24", semester: "3", subject: "Computer Organisation and Architecture", subcode: "CS-305", faculty: "Dr. Manish Gupta" },
  { branch: "AI-C24", semester: "3", subject: "Fundamentals of Artificial Intelligence", subcode: "AI-306", faculty: "Prof. Anjali Singh" },
  { branch: "AI-C24", semester: "3", subject: "Digital Electronics Lab", subcode: "EC-307", faculty: "Mr. Vishal Yadav" },
  { branch: "AI-C24", semester: "3", subject: "Data Structures through C Lab", subcode: "CS-308", faculty: "Ms. Ritu Jain" },
  { branch: "AI-C24", semester: "3", subject: "OOPS through C++ Lab", subcode: "CS-309", faculty: "Mr. Nikhil Reddy" },
  { branch: "AI-C24", semester: "3", subject: "Communication Skills & Life Skills Lab", subcode: "HU-310", faculty: "Dr. Seema Kapoor" }
];

const c24AISem4 = [
  { branch: "AI-C24", semester: "4", subject: "Advanced Engineering Mathematics", subcode: "SC-401", faculty: "Prof. Rakesh Mishra" },
  { branch: "AI-C24", semester: "4", subject: "Java Programming", subcode: "CS-402", faculty: "Dr. Kavita Desai" },
  { branch: "AI-C24", semester: "4", subject: "Python Programming", subcode: "CS-403", faculty: "Mr. Aditya Kumar" },
  { branch: "AI-C24", semester: "4", subject: "Relational Database Management Systems", subcode: "CS-404", faculty: "Ms. Shruti Agarwal" },
  { branch: "AI-C24", semester: "4", subject: "Fundamentals of Data Science", subcode: "AI-405", faculty: "Dr. Rajiv Mehta" },
  { branch: "AI-C24", semester: "4", subject: "Operating Systems", subcode: "CS-406", faculty: "Prof. Sanjana Rao" },
  { branch: "AI-C24", semester: "4", subject: "Java Programming Lab", subcode: "CS-407", faculty: "Mr. Gaurav Singh" },
  { branch: "AI-C24", semester: "4", subject: "Python Programming Lab", subcode: "CS-408", faculty: "Ms. Pooja Nair" },
  { branch: "AI-C24", semester: "4", subject: "Relational Database Management Systems Lab", subcode: "CS-409", faculty: "Mr. Karthik Iyer" },
  { branch: "AI-C24", semester: "4", subject: "Employability Skills Lab", subcode: "HU-410", faculty: "Dr. Meena Sharma" }
];

const c24AISem5 = [
  { branch: "AI-C24", semester: "5", subject: "Entrepreneurship & Startups", subcode: "EC-501", faculty: "Mr. Sai Kumar Verma" },
  { branch: "AI-C24", semester: "5", subject: ".Net Programming Through C#", subcode: "CS-502", faculty: "Dr. Pradeep Joshi" },
  { branch: "AI-C24", semester: "5", subject: "Mobile Application Development", subcode: "CS-503", faculty: "Ms. Ananya Reddy" },
  { branch: "AI-C24", semester: "5", subject: "Machine Learning using Python", subcode: "AI-504", faculty: "Mrs. ASHEERA BEGUM" },
  { branch: "AI-C24", semester: "5", subject: "Internet of Things (IoT)", subcode: "CS-505A", faculty: "Mr. VIKRAM CHAKRAVORTTHY RALLA" },
  { branch: "AI-C24", semester: "5", subject: "Deep Learning", subcode: "AI-506A", faculty: "Mr. KUNZOTH PEMME" },
  { branch: "AI-C24", semester: "5", subject: ".Net Programming Through C# Lab", subcode: "CS-507", faculty: "Mr. Rahul Verma" },
  { branch: "AI-C24", semester: "5", subject: "Mobile Application Development Lab", subcode: "CS-508", faculty: "Ms. Swati Gupta" },
  { branch: "AI-C24", semester: "5", subject: "Machine Learning using Python Lab", subcode: "AI-509", faculty: "Mr. VIKRAM CHAKRAVORTTHY RALLA" },
  { branch: "AI-C24", semester: "5", subject: "Project Work", subcode: "AI-510", faculty: "Mr. NAMBURI SRINIVASA RAO" }
];

// C24 ECE Subjects Data
const c24ECESem1 = [
  { branch: "ECE-C24", semester: "1", subject: "Basic English", subcode: "HU-101", faculty: "Dr. Rajesh Kumar" },
  { branch: "ECE-C24", semester: "1", subject: "Basic Engineering Mathematics", subcode: "SC-102", faculty: "Prof. Anita Sharma" },
  { branch: "ECE-C24", semester: "1", subject: "Basic Physics", subcode: "SC-103", faculty: "Dr. Suresh Patel" },
  { branch: "ECE-C24", semester: "1", subject: "General Engineering Chemistry", subcode: "SC-104", faculty: "Prof. Meera Singh" },
  { branch: "ECE-C24", semester: "1", subject: "Basic Electronics", subcode: "EC-105", faculty: "Mr. Arun Kumar" },
  { branch: "ECE-C24", semester: "1", subject: "Semiconductor Devices", subcode: "EC-106", faculty: "Dr. Lakshmi Devi" },
  { branch: "ECE-C24", semester: "1", subject: "Engineering Drawing-I", subcode: "ME-107", faculty: "Prof. Amit Verma" },
  { branch: "ECE-C24", semester: "1", subject: "Basic Electronics Lab", subcode: "EC-108", faculty: "Mr. Sudhir Rao" },
  { branch: "ECE-C24", semester: "1", subject: "Basic Science Lab", subcode: "SC-109", faculty: "Dr. Kavita Joshi" },
  { branch: "ECE-C24", semester: "1", subject: "Computer Fundamentals Lab", subcode: "CS-110", faculty: "Ms. Neha Agarwal" }
];

const c24ECESem3 = [
  { branch: "ECE-C24", semester: "3", subject: "Applied Engineering Mathematics", subcode: "SC-301", faculty: "Prof. Sunil Kumar" },
  { branch: "ECE-C24", semester: "3", subject: "Digital Electronics", subcode: "EC-302", faculty: "Dr. Ashish Verma" },
  { branch: "ECE-C24", semester: "3", subject: "Communication Systems", subcode: "EC-303", faculty: "Mr. Prakash Reddy" },
  { branch: "ECE-C24", semester: "3", subject: "Network Analysis", subcode: "EC-304", faculty: "Ms. Sunita Iyer" },
  { branch: "ECE-C24", semester: "3", subject: "Linear Integrated Circuits & Applications", subcode: "EC-305", faculty: "Dr. Ramesh Babu" },
  { branch: "ECE-C24", semester: "3", subject: "Electronic Measuring Instruments", subcode: "EC-306", faculty: "Prof. Vijay Kumar" },
  { branch: "ECE-C24", semester: "3", subject: "Digital Electronics Lab", subcode: "EC-307", faculty: "Mr. Vishal Yadav" },
  { branch: "ECE-C24", semester: "3", subject: "Communication Systems and Networks Lab", subcode: "EC-308", faculty: "Ms. Priya Nair" },
  { branch: "ECE-C24", semester: "3", subject: "Linear Integrated Circuits & Applications Lab", subcode: "EC-309", faculty: "Mr. Kiran Patel" },
  { branch: "ECE-C24", semester: "3", subject: "Communication Skills & Life Skills Lab", subcode: "HU-310", faculty: "Dr. Seema Kapoor" }
];

const c24ECESem5 = [
  { branch: "ECE-C24", semester: "5", subject: "Entrepreneurship & Startups", subcode: "EC-501", faculty: "Mr. Sai Kumar Verma" },
  { branch: "ECE-C24", semester: "5", subject: "Mobile & Optical Fibre Communication", subcode: "EC-502", faculty: "Dr. Mohan Rao" },
  { branch: "ECE-C24", semester: "5", subject: "Digital Circuit Design using Verilog HDL", subcode: "EC-503", faculty: "Ms. Anjali Desai" },
  { branch: "ECE-C24", semester: "5", subject: "Industrial & Power Electronics", subcode: "EC-504", faculty: "Prof. Harish Kumar" },
  { branch: "ECE-C24", semester: "5", subject: "Internet of Things (IoT)", subcode: "CS-505A", faculty: "Mr. VIKRAM CHAKRAVORTTHY RALLA" },
  { branch: "ECE-C24", semester: "5", subject: "Embedded Systems with Arduino", subcode: "EC-506A", faculty: "Dr. Srinivas Reddy" },
  { branch: "ECE-C24", semester: "5", subject: "Digital Circuit Design using Verilog HDL Lab", subcode: "EC-507", faculty: "Mr. Naveen Kumar" },
  { branch: "ECE-C24", semester: "5", subject: "Industrial & Power Electronics Lab", subcode: "EC-508", faculty: "Ms. Rekha Singh" },
  { branch: "ECE-C24", semester: "5", subject: "IOT & Arduino Programming Lab", subcode: "EC-509", faculty: "Mr. Aditya Sharma" },
  { branch: "ECE-C24", semester: "5", subject: "Project Work", subcode: "EC-510", faculty: "Prof. Madhavi Rao" }
];

// C21 AI Subjects Data
const c21AISem5 = [
  { branch: "AI-C21", semester: "5", subject: "Industrial Management & Entrepreneurship", subcode: "ME-501", faculty: "Mr. Sai Kumar Verma" },
  { branch: "AI-C21", semester: "5", subject: "Fundamentals of Image Processing", subcode: "AI-502", faculty: "Mr. Sai Kumar Verma" },
  { branch: "AI-C21", semester: "5", subject: "Machine Learning", subcode: "AI-503", faculty: "Mrs. ASHEERA BEGUM" },
  { branch: "AI-C21", semester: "5", subject: "Internet of Things (IoT)", subcode: "AI-574", faculty: "Mr. VIKRAM CHAKRAVORTTHY RALLA" },
  { branch: "AI-C21", semester: "5", subject: "Information Security", subcode: "AI-585", faculty: "Mr. KUNZOTH PEMME" },
  { branch: "AI-C21", semester: "5", subject: "Image Processing Lab", subcode: "AI-506", faculty: "Mr. KUNZOTH PEMME" },
  { branch: "AI-C21", semester: "5", subject: "Machine Learning Lab", subcode: "AI-507", faculty: "Mrs. ASHEERA BEGUM" },
  { branch: "AI-C21", semester: "5", subject: "Internet of Things Lab", subcode: "AI-578", faculty: "Mr. VIKRAM CHAKRAVORTTHY RALLA" },
  { branch: "AI-C21", semester: "5", subject: "System Administration Lab", subcode: "CS-509", faculty: "Mr. Sai Kumar Verma" },
  { branch: "AI-C21", semester: "5", subject: "Project Work", subcode: "AI-510", faculty: "Mr. NAMBURI SRINIVASA RAO" }
];

// C21 ECE Subjects Data
const c21ECESem5 = [
  { branch: "ECE-C21", semester: "5", subject: "Industrial Management and Entrepreneurship", subcode: "ME-501", faculty: "Mr. Sai Kumar Verma" },
  { branch: "ECE-C21", semester: "5", subject: "Industrial Electronics", subcode: "EC-502", faculty: "Dr. Mohan Rao" },
  { branch: "ECE-C21", semester: "5", subject: "Data Communication and Computer Networks", subcode: "EC-503", faculty: "Ms. Anjali Desai" },
  { branch: "ECE-C21", semester: "5", subject: "Mobile Communication & Optical Fibre Communication", subcode: "EC-574", faculty: "Prof. Harish Kumar" },
  { branch: "ECE-C21", semester: "5", subject: "Cyber Physical Systems and Internet of Things", subcode: "EC-575", faculty: "Mr. VIKRAM CHAKRAVORTTHY RALLA" },
  { branch: "ECE-C21", semester: "5", subject: "Industrial Electronics Lab", subcode: "EC-506", faculty: "Ms. Rekha Singh" },
  { branch: "ECE-C21", semester: "5", subject: "Computer Hardware and Networking Lab", subcode: "CS-517", faculty: "Mr. Naveen Kumar" },
  { branch: "ECE-C21", semester: "5", subject: "LabVIEW", subcode: "EC-508", faculty: "Dr. Srinivas Reddy" },
  { branch: "ECE-C21", semester: "5", subject: "Digital Circuit Design using Verilog HDL Lab", subcode: "EC-509", faculty: "Mr. Aditya Sharma" },
  { branch: "ECE-C21", semester: "5", subject: "Project Work", subcode: "EC-510", faculty: "Prof. Madhavi Rao" }
];

// Combine all data
const allFacultyData = [
  ...c24AISem1, ...c24AISem2, ...c24AISem3, ...c24AISem4, ...c24AISem5,
  ...c24ECESem1, ...c24ECESem3, ...c24ECESem5,
  ...c21AISem5, ...c21ECESem5
];

async function addAllFacultyData() {
  console.log('Adding comprehensive faculty data...\n');
  
  try {
    let count = 0;
    for (const faculty of allFacultyData) {
      await addDoc(collection(db, 'faculty_subjects'), faculty);
      count++;
      if (count % 10 === 0) {
        console.log(`Added ${count} faculty entries...`);
      }
    }
    
    console.log(`\n✅ Successfully added ${allFacultyData.length} faculty entries!`);
    console.log('\nAvailable Branches and Semesters:');
    console.log('- AI-C24: Semesters 1, 2, 3, 4, 5');
    console.log('- ECE-C24: Semesters 1, 3, 5');
    console.log('- AI-C21: Semester 5');
    console.log('- ECE-C21: Semester 5');
    console.log('\nYou can now test the feedback system!');
  } catch (error) {
    console.error('Error adding faculty data:', error);
  }
  
  process.exit(0);
}

addAllFacultyData();
