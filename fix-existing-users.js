import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, updateDoc } from 'firebase/firestore';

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

async function fixUsers() {
  console.log('Fixing existing users...\n');
  
  try {
    const usersRef = collection(db, 'users');
    const snapshot = await getDocs(usersRef);
    
    for (const docSnapshot of snapshot.docs) {
      const data = docSnapshot.data();
      
      // Skip if already has all fields
      if (data.curriculum && data.runningSemester !== undefined && data.isAdmin !== undefined) {
        console.log(`✓ ${data.pin} - Already up to date`);
        continue;
      }
      
      // Determine curriculum from branch or PIN
      let curriculum = data.curriculum;
      if (!curriculum) {
        if (data.branch && data.branch.includes('C24')) {
          curriculum = 'C24';
        } else if (data.branch && data.branch.includes('C21')) {
          curriculum = 'C21';
        } else {
          curriculum = 'C24'; // default
        }
      }
      
      // Set running semester
      let runningSemester = data.runningSemester;
      if (runningSemester === undefined) {
        runningSemester = data.semester || '5'; // use existing semester or default to 5
      }
      
      // Set isAdmin
      let isAdmin = data.isAdmin;
      if (isAdmin === undefined) {
        isAdmin = data.pin.includes('admin') ? true : false;
      }
      
      // Update the document
      const userRef = doc(db, 'users', docSnapshot.id);
      await updateDoc(userRef, {
        curriculum,
        runningSemester,
        isAdmin
      });
      
      console.log(`✅ Updated ${data.pin}:`);
      console.log(`   - Curriculum: ${curriculum}`);
      console.log(`   - Running Semester: ${runningSemester}`);
      console.log(`   - Is Admin: ${isAdmin}`);
    }
    
    console.log('\n✅ All users updated successfully!');
  } catch (error) {
    console.error('Error:', error);
  }
  
  process.exit(0);
}

fixUsers();
