import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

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

async function checkUsers() {
  console.log('Checking users in database...\n');
  
  try {
    const usersRef = collection(db, 'users');
    const snapshot = await getDocs(usersRef);
    
    console.log(`Total users: ${snapshot.size}\n`);
    
    if (snapshot.size > 0) {
      console.log('Users list:');
      snapshot.docs.forEach(doc => {
        const data = doc.data();
        console.log(`\nPIN: ${data.pin}`);
        console.log(`Name: ${data.name}`);
        console.log(`Branch: ${data.branch}`);
        console.log(`Curriculum: ${data.curriculum}`);
        console.log(`Running Semester: ${data.runningSemester}`);
        console.log(`Is Admin: ${data.isAdmin}`);
        console.log('---');
      });
    } else {
      console.log('No users found in database!');
    }
  } catch (error) {
    console.error('Error:', error);
  }
  
  process.exit(0);
}

checkUsers();
