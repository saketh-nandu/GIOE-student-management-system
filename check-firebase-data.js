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

async function checkData() {
  console.log('Checking Firebase data...\n');
  
  try {
    // Get all faculty data
    const facultyRef = collection(db, 'faculty_subjects');
    const snapshot = await getDocs(facultyRef);
    
    console.log(`Total faculty entries: ${snapshot.size}\n`);
    
    if (snapshot.size > 0) {
      // Group by branch and semester
      const grouped = {};
      snapshot.docs.forEach(doc => {
        const data = doc.data();
        const key = `${data.branch}-Sem${data.semester}`;
        if (!grouped[key]) {
          grouped[key] = [];
        }
        grouped[key].push(data);
      });
      
      console.log('Data grouped by Branch-Semester:');
      Object.keys(grouped).sort().forEach(key => {
        console.log(`  ${key}: ${grouped[key].length} subjects`);
      });
      
      // Show sample data
      console.log('\nSample entry:');
      const sample = snapshot.docs[0].data();
      console.log(JSON.stringify(sample, null, 2));
      
      // Test specific query
      console.log('\n\nTesting query for AI-C24, Semester 5:');
      const testQuery = query(
        facultyRef,
        where('branch', '==', 'AI-C24'),
        where('semester', '==', '5')
      );
      const testSnapshot = await getDocs(testQuery);
      console.log(`Found ${testSnapshot.size} entries`);
      
      if (testSnapshot.size > 0) {
        console.log('\nFirst entry:');
        console.log(JSON.stringify(testSnapshot.docs[0].data(), null, 2));
      }
    } else {
      console.log('No data found in faculty_subjects collection!');
    }
  } catch (error) {
    console.error('Error:', error);
  }
  
  process.exit(0);
}

checkData();
