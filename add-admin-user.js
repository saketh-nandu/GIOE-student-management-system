import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, query, where, getDocs } from 'firebase/firestore';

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

const adminUser = {
  pin: "00000-admin-001",
  name: "System Administrator",
  curriculum: "ADMIN",
  branch: "ADMIN",
  runningSemester: "0",
  isAdmin: true,
  createdAt: new Date().toISOString()
};

async function addAdminUser() {
  console.log('Adding admin user...\n');
  
  try {
    // Check if admin already exists
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('pin', '==', adminUser.pin));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      console.log('⚠️  Admin user already exists!');
      console.log('PIN: 00000-admin-001');
      process.exit(0);
      return;
    }

    // Create admin user
    await addDoc(usersRef, adminUser);
    
    console.log('✅ Admin user created successfully!');
    console.log('\n📋 Admin Login Credentials:');
    console.log('PIN: 00000-admin-001');
    console.log('Name: System Administrator');
    console.log('\n🔐 Use this PIN to login as admin');
  } catch (error) {
    console.error('Error adding admin user:', error);
  }
  
  process.exit(0);
}

addAdminUser();
