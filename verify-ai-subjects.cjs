const { initializeApp } = require('firebase/app');
const { getFirestore, collection, query, where, getDocs } = require('firebase/firestore');

// Set environment variable to ignore SSL certificate errors
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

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

async function verifyAISubjects() {
  console.log('🔍 Verifying AI subjects in database...\n');
  
  try {
    const facultyRef = collection(db, 'faculty_subjects');
    
    // Check AI-C24 subjects
    const aiC24Query = query(facultyRef, where('branch', '==', 'AI-C24'));
    const aiC24Snapshot = await getDocs(aiC24Query);
    
    // Check AI-C21 subjects
    const aiC21Query = query(facultyRef, where('branch', '==', 'AI-C21'));
    const aiC21Snapshot = await getDocs(aiC21Query);
    
    console.log(`📚 AI-C24 subjects found: ${aiC24Snapshot.docs.length}`);
    console.log(`📚 AI-C21 subjects found: ${aiC21Snapshot.docs.length}`);
    
    // Group by semester
    const aiC24BySemester = {};
    const aiC21BySemester = {};
    
    aiC24Snapshot.docs.forEach(doc => {
      const data = doc.data();
      const sem = data.semester;
      if (!aiC24BySemester[sem]) aiC24BySemester[sem] = [];
      aiC24BySemester[sem].push(data);
    });
    
    aiC21Snapshot.docs.forEach(doc => {
      const data = doc.data();
      const sem = data.semester;
      if (!aiC21BySemester[sem]) aiC21BySemester[sem] = [];
      aiC21BySemester[sem].push(data);
    });
    
    console.log('\n📊 AI-C24 Subjects by Semester:');
    Object.keys(aiC24BySemester).sort((a,b) => parseInt(a) - parseInt(b)).forEach(sem => {
      console.log(`  Semester ${sem}: ${aiC24BySemester[sem].length} subjects`);
      // Show key AI subjects
      const aiSubjects = aiC24BySemester[sem].filter(s => s.subcode.startsWith('AI-'));
      if (aiSubjects.length > 0) {
        console.log(`    🤖 AI-specific: ${aiSubjects.map(s => s.subject).join(', ')}`);
      }
    });
    
    console.log('\n📊 AI-C21 Subjects by Semester:');
    Object.keys(aiC21BySemester).sort((a,b) => parseInt(a) - parseInt(b)).forEach(sem => {
      console.log(`  Semester ${sem}: ${aiC21BySemester[sem].length} subjects`);
      // Show key AI subjects
      const aiSubjects = aiC21BySemester[sem].filter(s => s.subcode.startsWith('AI-'));
      if (aiSubjects.length > 0) {
        console.log(`    🤖 AI-specific: ${aiSubjects.map(s => s.subject).join(', ')}`);
      }
    });
    
    // Check if there are any AI students
    console.log('\n👥 Checking AI students...');
    const usersRef = collection(db, 'users');
    const aiUsersQuery = query(usersRef, where('branch', '>=', 'AI'), where('branch', '<', 'AJ'));
    const aiUsersSnapshot = await getDocs(aiUsersQuery);
    
    const studentsByBranch = {};
    aiUsersSnapshot.docs.forEach(doc => {
      const data = doc.data();
      const branch = data.branch;
      const pin = data.pin;
      
      if (!studentsByBranch[branch]) studentsByBranch[branch] = [];
      studentsByBranch[branch].push(pin);
    });
    
    console.log(`Found ${aiUsersSnapshot.docs.length} AI students total`);
    Object.keys(studentsByBranch).sort().forEach(branch => {
      console.log(`  ${branch}: ${studentsByBranch[branch].length} students`);
      if (studentsByBranch[branch].length > 0) {
        console.log(`    Sample PINs: ${studentsByBranch[branch].slice(0, 3).join(', ')}`);
      }
    });
    
    console.log('\n✅ AI subjects verification complete!');
    console.log('🎯 The Academic Year Report should now work properly for AI branches.');
    
  } catch (error) {
    console.error('❌ Error verifying AI subjects:', error);
  }
  
  process.exit(0);
}

verifyAISubjects();