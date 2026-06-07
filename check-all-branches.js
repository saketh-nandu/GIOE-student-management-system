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

async function checkAllBranches() {
  console.log('🔍 Checking all user branches in the database...\n');
  
  try {
    const usersRef = collection(db, 'users');
    const querySnapshot = await getDocs(usersRef);

    if (querySnapshot.empty) {
      console.log('❌ No users found in database');
      process.exit(0);
      return;
    }

    const branchCounts = {};
    const usersByBranch = {};
    
    querySnapshot.docs.forEach((userDoc) => {
      const userData = userDoc.data();
      
      // Skip admin users
      if (userData.isAdmin || userData.pin?.includes('admin') || userData.pin?.includes('dev') || userData.pin?.includes('sye')) {
        return;
      }
      
      const branch = userData.branch || 'NO_BRANCH';
      
      if (!branchCounts[branch]) {
        branchCounts[branch] = 0;
        usersByBranch[branch] = [];
      }
      
      branchCounts[branch]++;
      usersByBranch[branch].push({
        pin: userData.pin,
        name: userData.name,
        curriculum: userData.curriculum
      });
    });

    console.log('📊 Branch Distribution:');
    console.log('='.repeat(50));
    
    Object.keys(branchCounts).sort().forEach(branch => {
      console.log(`${branch}: ${branchCounts[branch]} students`);
    });
    
    console.log('\n📋 Detailed User List by Branch:');
    console.log('='.repeat(50));
    
    Object.keys(usersByBranch).sort().forEach(branch => {
      console.log(`\n🏷️  ${branch} (${branchCounts[branch]} students):`);
      usersByBranch[branch].forEach((user, index) => {
        console.log(`   ${index + 1}. ${user.pin} | ${user.name} | Curriculum: ${user.curriculum || 'N/A'}`);
      });
    });
    
    // Check for EC-related branches specifically
    const ecBranches = Object.keys(branchCounts).filter(branch => 
      branch.toLowerCase().includes('ec') && !branch.toLowerCase().includes('ece')
    );
    
    if (ecBranches.length > 0) {
      console.log('\n⚠️  Found EC branches that need updating:');
      ecBranches.forEach(branch => {
        console.log(`   - ${branch} (${branchCounts[branch]} students)`);
      });
    } else {
      console.log('\n✅ No EC branches found that need updating to ECE');
    }
    
  } catch (error) {
    console.error('❌ Error checking branches:', error);
  }
  
  process.exit(0);
}

checkAllBranches();