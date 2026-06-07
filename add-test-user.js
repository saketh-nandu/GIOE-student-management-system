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

const testUsers = [
  {
    pin: "23054-ai-027",
    name: "Test Student AI",
    curriculum: "C24",
    branch: "AI-C24",
    runningSemester: "5",
    isAdmin: false,
    createdAt: new Date().toISOString()
  },
  {
    pin: "23054-ec-042",
    name: "Test Student ECE",
    curriculum: "C24",
    branch: "ECE-C24",
    runningSemester: "5",
    isAdmin: false,
    createdAt: new Date().toISOString()
  },
  {
    pin: "21054-ai-015",
    name: "Test Student AI C21",
    curriculum: "C21",
    branch: "AI-C21",
    runningSemester: "5",
    isAdmin: false,
    createdAt: new Date().toISOString()
  }
];

async function addTestUsers() {
  console.log('Adding test users...\n');
  
  try {
    for (const user of testUsers) {
      await addDoc(collection(db, 'users'), user);
      console.log(`✅ Added user: ${user.pin} - ${user.name}`);
    }
    
    console.log('\n✅ Test users added successfully!');
    console.log('\nYou can now login with:');
    console.log('- PIN: 23054-ai-027 (AI-C24, Semester 5)');
    console.log('- PIN: 23054-ec-042 (ECE-C24, Semester 5)');
  } catch (error) {
    console.error('Error adding test users:', error);
  }
  
  process.exit(0);
}

addTestUsers();
