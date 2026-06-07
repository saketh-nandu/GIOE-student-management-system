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

async function findEcC24Students() {
  console.log('🔍 Searching for students with EC-C24 branch format...\n');
  
  try {
    // Search for users with branch containing "EC-C24"
    const usersRef = collection(db, 'users');
    const querySnapshot = await getDocs(usersRef);

    const ecC24Students = [];
    const allBranches = new Set();
    
    querySnapshot.docs.forEach((doc) => {
      const userData = doc.data();
      
      // Skip admin users
      if (userData.isAdmin || userData.pin?.includes('admin') || userData.pin?.includes('dev') || userData.pin?.includes('sye')) {
        return;
      }
      
      allBranches.add(userData.branch);
      
      if (userData.branch === 'EC-C24') {
        ecC24Students.push({
          id: doc.id,
          pin: userData.pin,
          name: userData.name,
          branch: userData.branch,
          curriculum: userData.curriculum,
          runningSemester: userData.runningSemester
        });
      }
    });

    console.log('📊 All unique branches found:');
    Array.from(allBranches).sort().forEach(branch => {
      console.log(`   - ${branch}`);
    });

    console.log(`\n🎯 Students with EC-C24 branch: ${ecC24Students.length}`);
    
    if (ecC24Students.length > 0) {
      console.log('\n📋 EC-C24 Students that need updating:');
      ecC24Students.forEach((student, index) => {
        console.log(`${index + 1}. PIN: ${student.pin} | Name: ${student.name} | Semester: ${student.runningSemester}`);
      });
      
      console.log('\n🔧 These students need to be updated from EC-C24 to ECE-C24');
    } else {
      console.log('\n✅ No students found with EC-C24 branch format');
      console.log('💡 The issue might be in the login process or branch mapping');
    }

    // Also check for any students with PINs containing "ec" but wrong branch
    console.log('\n🔍 Checking for PIN/branch mismatches...');
    
    const mismatches = [];
    querySnapshot.docs.forEach((doc) => {
      const userData = doc.data();
      
      if (userData.isAdmin || !userData.pin) return;
      
      const pinLower = userData.pin.toLowerCase();
      const branch = userData.branch;
      
      // Check if PIN contains "ec" but branch doesn't match expected format
      if (pinLower.includes('-ec-') && !branch?.includes('ECE')) {
        mismatches.push({
          pin: userData.pin,
          name: userData.name,
          branch: userData.branch,
          expectedBranch: userData.curriculum ? `ECE-${userData.curriculum}` : 'ECE-C24'
        });
      }
    });
    
    if (mismatches.length > 0) {
      console.log(`\n⚠️  Found ${mismatches.length} PIN/branch mismatches:`);
      mismatches.forEach((student, index) => {
        console.log(`${index + 1}. PIN: ${student.pin} | Current: ${student.branch} | Expected: ${student.expectedBranch}`);
      });
    } else {
      console.log('\n✅ No PIN/branch mismatches found');
    }
    
  } catch (error) {
    console.error('❌ Error searching for students:', error);
  }
  
  process.exit(0);
}

findEcC24Students();