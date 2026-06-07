import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, updateDoc, doc, query, where } from 'firebase/firestore';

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

async function updateECtoECE() {
  console.log('🔧 Updating EC branch to ECE in all collections...\n');

  try {
    // Update users collection
    console.log('📋 Checking users collection...');
    const usersRef = collection(db, 'users');
    const usersSnapshot = await getDocs(usersRef);
    
    let usersUpdated = 0;
    for (const userDoc of usersSnapshot.docs) {
      const userData = userDoc.data();
      if (userData.branch && (userData.branch === 'EC-C21' || userData.branch === 'EC-C24')) {
        const newBranch = userData.branch.replace('EC-', 'ECE-');
        await updateDoc(doc(db, 'users', userDoc.id), {
          branch: newBranch
        });
        console.log(`✅ User ${userData.pin}: ${userData.branch} → ${newBranch}`);
        usersUpdated++;
      }
    }

    // Update feedback collection
    console.log('\n📋 Checking feedback collection...');
    const feedbackRef = collection(db, 'feedback');
    const feedbackSnapshot = await getDocs(feedbackRef);
    
    let feedbackUpdated = 0;
    for (const feedbackDoc of feedbackSnapshot.docs) {
      const feedbackData = feedbackDoc.data();
      if (feedbackData.branch && (feedbackData.branch === 'EC-C21' || feedbackData.branch === 'EC-C24')) {
        const newBranch = feedbackData.branch.replace('EC-', 'ECE-');
        await updateDoc(doc(db, 'feedback', feedbackDoc.id), {
          branch: newBranch
        });
        console.log(`✅ Feedback ${feedbackData.pin}: ${feedbackData.branch} → ${newBranch}`);
        feedbackUpdated++;
      }
    }

    console.log(`\n✅ Update Complete!`);
    console.log(`   Users updated: ${usersUpdated}`);
    console.log(`   Feedback records updated: ${feedbackUpdated}`);
    console.log(`\n✨ All EC branches are now ECE branches!`);
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
  
  process.exit(0);
}

updateECtoECE();
