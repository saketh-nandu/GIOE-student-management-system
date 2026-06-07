const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs } = require('firebase/firestore');

// Set environment variable to ignore SSL certificate errors
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const firebaseConfig = {
  apiKey: "AIzaSyBjkJOGdwX8Qj9X8X8X8X8X8X8X8X8X8X8",
  authDomain: "gioe-feedback-system.firebaseapp.com", 
  projectId: "gioe-feedback-system",
  storageBucket: "gioe-feedback-system.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdefghijklmnop"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function checkBranches() {
  console.log('🔍 Checking all branches and subjects...');
  
  try {
    // Check faculty_subjects
    const facultyRef = collection(db, 'faculty_subjects');
    const facultySnapshot = await getDocs(facultyRef);
    
    console.log(`Found ${facultySnapshot.docs.length} faculty subject records`);
    
    const branches = new Set();
    const subjectsByBranch = {};
    
    facultySnapshot.docs.forEach(doc => {
      const data = doc.data();
      const branch = data.branch;
      const semester = data.semester;
      
      branches.add(branch);
      
      if (!subjectsByBranch[branch]) subjectsByBranch[branch] = {};
      if (!subjectsByBranch[branch][semester]) subjectsByBranch[branch][semester] = [];
      
      subjectsByBranch[branch][semester].push({
        subcode: data.subcode,
        subject: data.subject
      });
    });
    
    console.log('\n📊 Available Branches:', Array.from(branches).sort());
    
    // Show subjects for each branch
    Object.keys(subjectsByBranch).sort().forEach(branch => {
      console.log(`\n🏢 Branch: ${branch}`);
      Object.keys(subjectsByBranch[branch]).sort((a,b) => parseInt(a) - parseInt(b)).forEach(sem => {
        console.log(`  📚 Semester ${sem}: ${subjectsByBranch[branch][sem].length} subjects`);
        if (subjectsByBranch[branch][sem].length <= 5) {
          subjectsByBranch[branch][sem].forEach(sub => {
            console.log(`    - ${sub.subcode}: ${sub.subject}`);
          });
        } else {
          console.log(`    - ${subjectsByBranch[branch][sem].slice(0, 3).map(s => s.subcode).join(', ')}... (${subjectsByBranch[branch][sem].length} total)`);
        }
      });
    });
    
    // Check users
    console.log('\n🔍 Checking student branches...');
    const usersRef = collection(db, 'users');
    const usersSnapshot = await getDocs(usersRef);
    
    const userBranches = new Set();
    const usersByBranch = {};
    
    usersSnapshot.docs.forEach(doc => {
      const data = doc.data();
      const branch = data.branch;
      
      if (branch) {
        userBranches.add(branch);
        if (!usersByBranch[branch]) usersByBranch[branch] = 0;
        usersByBranch[branch]++;
      }
    });
    
    console.log('\n👥 Student Branches:', Array.from(userBranches).sort());
    Object.keys(usersByBranch).sort().forEach(branch => {
      console.log(`   ${branch}: ${usersByBranch[branch]} students`);
    });
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

checkBranches();