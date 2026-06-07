import { initializeApp } from 'firebase/app';
import { getFirestore, collection, query, where, getDocs, updateDoc, doc } from 'firebase/firestore';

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

async function updateAdminPassword() {
  console.log('Updating admin password...\n');
  
  try {
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('pin', '==', '00000-admin-001'));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      console.log('❌ Admin user not found!');
      process.exit(1);
      return;
    }

    const adminDoc = querySnapshot.docs[0];
    const userRef = doc(db, 'users', adminDoc.id);
    
    await updateDoc(userRef, {
      password: 'admin054aiec',
      batch: 'ADMIN'
    });

    console.log('✅ Admin password updated successfully!');
    console.log('\n📋 Admin Login Credentials:');
    console.log('PIN: 00000-admin-001');
    console.log('Password: admin054aiec');
    
  } catch (error) {
    console.error('Error:', error);
  }
  
  process.exit(0);
}

updateAdminPassword();
