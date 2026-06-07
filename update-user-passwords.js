import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, updateDoc, doc } from 'firebase/firestore';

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

async function updateUserPasswords() {
  console.log('Updating user passwords and adding batch field...\n');
  
  try {
    const usersRef = collection(db, 'users');
    const querySnapshot = await getDocs(usersRef);

    for (const userDoc of querySnapshot.docs) {
      const userData = userDoc.data();
      const userRef = doc(db, 'users', userDoc.id);
      
      // Set default password if not exists
      if (!userData.password) {
        await updateDoc(userRef, {
          password: 'password123',
          batch: userData.batch || '2023-26'
        });
        console.log(`✅ Updated ${userData.pin} - Default password: password123`);
      } else {
        console.log(`✓ ${userData.pin} - Already has password`);
      }
    }

    console.log('\n✅ All users updated!');
    console.log('\n📋 Test Login Credentials:');
    console.log('PIN: 23054-ai-027, Password: password123');
    console.log('PIN: 23054-ec-042, Password: password123');
    console.log('PIN: 00000-admin-001, Password: admin054aiec');
    
  } catch (error) {
    console.error('Error:', error);
  }
  
  process.exit(0);
}

updateUserPasswords();
