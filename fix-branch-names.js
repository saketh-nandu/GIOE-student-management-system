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

async function fixBranchNames() {
  console.log('🔧 Fixing branch names in database...\n');

  try {
    // Fix users collection
    const usersRef = collection(db, 'users');
    const usersSnapshot = await getDocs(usersRef);
    
    let usersFixed = 0;
    for (const userDoc of usersSnapshot.docs) {
      const userData = userDoc.data();
      if (userData.branch && userData.branch.startsWith('EC-')) {
        const newBranch = userData.branch.replace('EC-', 'ECE-');
        await updateDoc(doc(db, 'users', userDoc.id), {
          branch: newBranch
        });
        console.log(`✅ Updated user ${userData.pin}: ${userData.branch} → ${newBranch}`);
        usersFixed++;
      }
    }

    // Fix feedback collection
    const feedbackRef = collection(db, 'feedback');
    const feedbackSnapshot = await getDocs(feedbackRef);
    
    let feedbackFixed = 0;
    for (const feedbackDoc of feedbackSnapshot.docs) {
      const feedbackData = feedbackDoc.data();
      if (feedbackData.branch && feedbackData.branch.startsWith('EC-')) {
        const newBranch = feedbackData.branch.replace('EC-', 'ECE-');
        await updateDoc(doc(db, 'feedback', feedbackDoc.id), {
          branch: newBranch
        });
        console.log(`✅ Updated feedback for ${feedbackData.pin}: ${feedbackData.branch} → ${newBranch}`);
        feedbackFixed++;
      }
    }

    console.log(`\n✅ Complete!`);
    console.log(`   Users fixed: ${usersFixed}`);
    console.log(`   Feedback records fixed: ${feedbackFixed}`);
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
  
  process.exit(0);
}

fixBranchNames();
