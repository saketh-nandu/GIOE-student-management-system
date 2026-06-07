import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, query, where } from 'firebase/firestore';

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

async function verifyEcC24Access() {
  console.log('🔍 Verifying ECE-C24 student access to faculty subjects...\n');
  
  try {
    // Get all ECE-C24 students
    const usersRef = collection(db, 'users');
    const studentQuery = query(usersRef, where('branch', '==', 'ECE-C24'));
    const studentSnapshot = await getDocs(studentQuery);

    if (studentSnapshot.empty) {
      console.log('❌ No ECE-C24 students found');
      process.exit(0);
      return;
    }

    console.log(`📋 Found ${studentSnapshot.docs.length} ECE-C24 students`);

    // Get all ECE-C24 faculty subjects
    const facultyRef = collection(db, 'faculty_subjects');
    const facultyQuery = query(facultyRef, where('branch', '==', 'ECE-C24'));
    const facultySnapshot = await getDocs(facultyQuery);

    console.log(`📚 Found ${facultySnapshot.docs.length} ECE-C24 faculty subjects`);

    // Group faculty subjects by semester
    const subjectsBySemester = {};
    facultySnapshot.docs.forEach(doc => {
      const data = doc.data();
      const semester = data.semester || 'Unknown';
      
      if (!subjectsBySemester[semester]) {
        subjectsBySemester[semester] = [];
      }
      
      if (data.isActive !== false) {
        subjectsBySemester[semester].push({
          subcode: data.subcode,
          subject: data.subject,
          faculty: data.faculty
        });
      }
    });

    console.log('\n📊 Available subjects by semester:');
    Object.keys(subjectsBySemester).sort().forEach(semester => {
      console.log(`   Semester ${semester}: ${subjectsBySemester[semester].length} subjects`);
    });

    // Check each student's access
    console.log('\n🎯 Checking student access:');
    
    let accessibleStudents = 0;
    let inaccessibleStudents = 0;
    
    studentSnapshot.docs.forEach((doc, index) => {
      const student = doc.data();
      const semester = student.runningSemester;
      const availableSubjects = subjectsBySemester[semester] || [];
      
      if (availableSubjects.length > 0) {
        console.log(`✅ ${index + 1}. ${student.pin} (${student.name}) - Semester ${semester} - ${availableSubjects.length} subjects available`);
        accessibleStudents++;
      } else {
        console.log(`❌ ${index + 1}. ${student.pin} (${student.name}) - Semester ${semester} - NO SUBJECTS AVAILABLE`);
        inaccessibleStudents++;
      }
    });

    console.log('\n📈 Summary:');
    console.log(`✅ Students with access: ${accessibleStudents}`);
    console.log(`❌ Students without access: ${inaccessibleStudents}`);
    
    if (inaccessibleStudents > 0) {
      console.log('\n⚠️  Students without access need faculty subjects added for their semesters');
    } else {
      console.log('\n🎉 All ECE-C24 students have access to faculty subjects!');
    }

    // Show detailed breakdown for semester 3 specifically
    if (subjectsBySemester['3']) {
      console.log('\n📚 ECE-C24 Semester 3 subjects:');
      subjectsBySemester['3'].forEach((subject, index) => {
        console.log(`   ${index + 1}. ${subject.subcode} - ${subject.subject} | ${subject.faculty}`);
      });
    } else {
      console.log('\n❌ No subjects found for ECE-C24 Semester 3');
    }
    
  } catch (error) {
    console.error('❌ Error verifying access:', error);
  }
  
  process.exit(0);
}

verifyEcC24Access();