import { initializeApp } from 'firebase/app';
import { getFirestore, collection, query, where, getDocs } from 'firebase/firestore';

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

async function checkECSubjects() {
  console.log('Checking EC Department subjects...\n');
  
  try {
    // Check ECE-C24 Semester 5
    const facultyRef = collection(db, 'faculty_subjects');
    const q = query(
      facultyRef,
      where('branch', '==', 'ECE-C24'),
      where('semester', '==', '5')
    );
    const querySnapshot = await getDocs(q);

    console.log(`Found ${querySnapshot.size} subjects for ECE-C24 Semester 5:\n`);
    
    if (querySnapshot.empty) {
      console.log('❌ NO SUBJECTS FOUND!');
      console.log('\nRun this command to add subjects:');
      console.log('node add-complete-subjects.js');
    } else {
      querySnapshot.forEach(doc => {
        const data = doc.data();
        console.log(`✅ ${data.subcode} - ${data.subject}`);
        console.log(`   Faculty: ${data.faculty || 'Not assigned'}`);
        console.log(`   Active: ${data.isActive !== false ? 'Yes' : 'No'}\n`);
      });
    }

    // Also check user
    const usersRef = collection(db, 'users');
    const userQuery = query(usersRef, where('pin', '==', '23054-ec-042'));
    const userSnapshot = await getDocs(userQuery);
    
    console.log('\n--- User Check ---');
    if (userSnapshot.empty) {
      console.log('❌ Test user 23054-ec-042 NOT FOUND');
      console.log('Run: node add-test-user.js');
    } else {
      const userData = userSnapshot.docs[0].data();
      console.log('✅ User found:');
      console.log(`   PIN: ${userData.pin}`);
      console.log(`   Branch: ${userData.branch}`);
      console.log(`   Semester: ${userData.runningSemester}`);
    }
    
  } catch (error) {
    console.error('Error:', error);
  }
  
  process.exit(0);
}

checkECSubjects();
