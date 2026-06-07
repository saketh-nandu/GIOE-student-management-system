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

const sampleFaculty = [
  {
    branch: "CSE",
    semester: "3",
    subject: "Data Structures",
    subcode: "CS301",
    faculty: "Dr. John Smith"
  },
  {
    branch: "CSE",
    semester: "3",
    subject: "Database Management",
    subcode: "CS302",
    faculty: "Prof. Sarah Johnson"
  },
  {
    branch: "CSE",
    semester: "3",
    subject: "Operating Systems",
    subcode: "CS303",
    faculty: "Dr. Michael Brown"
  },
  {
    branch: "CSE",
    semester: "3",
    subject: "Computer Networks",
    subcode: "CS304",
    faculty: "Prof. Emily Davis"
  },
  {
    branch: "ECE",
    semester: "3",
    subject: "Digital Electronics",
    subcode: "EC301",
    faculty: "Dr. Robert Wilson"
  },
  {
    branch: "ECE",
    semester: "3",
    subject: "Signals and Systems",
    subcode: "EC302",
    faculty: "Prof. Lisa Anderson"
  }
];

async function addSampleData() {
  console.log('Adding sample faculty data...');
  
  try {
    for (const faculty of sampleFaculty) {
      await addDoc(collection(db, 'faculty_subjects'), faculty);
      console.log(`Added: ${faculty.subject} - ${faculty.faculty}`);
    }
    console.log('\n✅ Sample data added successfully!');
    console.log('\nYou can now:');
    console.log('1. Visit http://localhost:5173');
    console.log('2. Click "Student Portal"');
    console.log('3. Enter PIN: 12345');
    console.log('4. Select Branch: CSE or ECE');
    console.log('5. Select Semester: 3');
  } catch (error) {
    console.error('Error adding sample data:', error);
  }
  
  process.exit(0);
}

addSampleData();
