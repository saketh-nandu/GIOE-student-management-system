const { initializeApp } = require('firebase/app');
const { getFirestore, collection, query, where, getDocs } = require('firebase/firestore');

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

async function checkAISubjects() {
  console.log('🔍 Checking AI branch subjects...');
  
  try {
    const facultyRef = collection(db, 'faculty_subjects');
    
    // Get all AI branch subjects
    const aiQuery = query(facultyRef, where('branch', '>=', 'AI'), where('branch', '<', 'AJ'));
    const snapshot = await getDocs(aiQuery);
    
    console.log(`Found ${snapshot.docs.length} AI faculty subject records`);
    
    const subjects = {};
    snapshot.docs.forEach(doc => {
      const data = doc.data();
      const branch = data.branch;
      const semester = data.semester;
      
      if (!subjects[branch]) subjects[branch] = {};
      if (!subjects[branch][semester]) subjects[branch][semester] = [];
      
      subjects[branch][semester].push({
        subcode: data.subcode,
        subject: data.subject,
        faculty: data.faculty
      });
    });
    
    console.log('\n📊 AI Branch Subjects by Semester:');
    Object.keys(subjects).sort().forEach(branch => {
      console.log(`\n🏢 Branch: ${branch}`);
      Object.keys(subjects[branch]).sort((a,b) => parseInt(a) - parseInt(b)).forEach(sem => {
        console.log(`  📚 Semester ${sem}: ${subjects[branch][sem].length} subjects`);
        subjects[branch][sem].forEach(sub => {
          console.log(`    - ${sub.subcode}: ${sub.subject}`);
        });
      });
    });
    
    // Also check if there are any AI students
    console.log('\n🔍 Checking AI students...');
    const usersRef = collection(db, 'users');
    const aiUsersQuery = query(usersRef, where('branch', '>=', 'AI'), where('branch', '<', 'AJ'));
    const usersSnapshot = await getDocs(aiUsersQuery);
    
    console.log(`Found ${usersSnapshot.docs.length} AI students`);
    
    const studentsByBranch = {};
    usersSnapshot.docs.forEach(doc => {
      const data = doc.data();
      const branch = data.branch;
      const pin = data.pin;
      
      if (!studentsByBranch[branch]) studentsByBranch[branch] = [];
      studentsByBranch[branch].push(pin);
    });
    
    Object.keys(studentsByBranch).sort().forEach(branch => {
      console.log(`\n👥 ${branch}: ${studentsByBranch[branch].length} students`);
      console.log(`   Sample PINs: ${studentsByBranch[branch].slice(0, 5).join(', ')}`);
    });
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

checkAISubjects();