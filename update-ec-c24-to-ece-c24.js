import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, updateDoc, query, where } from 'firebase/firestore';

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

async function updateEcC24ToEceC24() {
  console.log('🔍 Searching for EC-C24 students to update to ECE-C24...\n');
  
  try {
    // Find all users with branch "EC-C24"
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('branch', '==', 'EC-C24'));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      console.log('✅ No EC-C24 students found. All students are already updated!');
      process.exit(0);
      return;
    }

    console.log(`📋 Found ${querySnapshot.docs.length} EC-C24 students to update:`);
    
    const updatePromises = [];
    
    querySnapshot.docs.forEach((userDoc, index) => {
      const userData = userDoc.data();
      console.log(`${index + 1}. PIN: ${userData.pin} | Name: ${userData.name} | Branch: ${userData.branch}`);
      
      // Update branch from EC-C24 to ECE-C24
      const updatePromise = updateDoc(doc(db, 'users', userDoc.id), {
        branch: 'ECE-C24'
      });
      
      updatePromises.push(updatePromise);
    });

    console.log('\n🔄 Updating all EC-C24 students to ECE-C24...');
    
    await Promise.all(updatePromises);
    
    console.log(`\n✅ Successfully updated ${querySnapshot.docs.length} students!`);
    console.log('📝 Changes made:');
    console.log('   - Branch: EC-C24 → ECE-C24');
    console.log('\n🎉 All EC-C24 students can now access their feedback forms!');
    
  } catch (error) {
    console.error('❌ Error updating students:', error);
  }
  
  process.exit(0);
}

updateEcC24ToEceC24();