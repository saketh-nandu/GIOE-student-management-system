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

async function checkFacultySubjects() {
  console.log('🔍 Checking faculty_subjects collection for branch formats...\n');
  
  try {
    const facultySubjectsRef = collection(db, 'faculty_subjects');
    const querySnapshot = await getDocs(facultySubjectsRef);

    if (querySnapshot.empty) {
      console.log('❌ No faculty subjects found in database');
      process.exit(0);
      return;
    }

    const branchCounts = {};
    const subjectsByBranch = {};
    
    querySnapshot.docs.forEach((doc) => {
      const data = doc.data();
      const branch = data.branch || 'NO_BRANCH';
      
      if (!branchCounts[branch]) {
        branchCounts[branch] = 0;
        subjectsByBranch[branch] = [];
      }
      
      branchCounts[branch]++;
      subjectsByBranch[branch].push({
        subcode: data.subcode,
        subject: data.subject,
        faculty: data.faculty,
        semester: data.semester,
        isActive: data.isActive
      });
    });

    console.log('📊 Faculty Subjects by Branch:');
    console.log('='.repeat(60));
    
    Object.keys(branchCounts).sort().forEach(branch => {
      console.log(`\n🏷️  ${branch} (${branchCounts[branch]} subjects):`);
      
      // Group by semester
      const bySemester = {};
      subjectsByBranch[branch].forEach(subject => {
        const sem = subject.semester || 'Unknown';
        if (!bySemester[sem]) bySemester[sem] = [];
        bySemester[sem].push(subject);
      });
      
      Object.keys(bySemester).sort().forEach(semester => {
        console.log(`   📚 Semester ${semester}:`);
        bySemester[semester].forEach((subject, index) => {
          const status = subject.isActive === false ? '❌ INACTIVE' : '✅ ACTIVE';
          console.log(`      ${index + 1}. ${subject.subcode} - ${subject.subject} | ${subject.faculty} | ${status}`);
        });
      });
    });
    
    // Check for EC-related branches specifically
    const ecBranches = Object.keys(branchCounts).filter(branch => 
      branch.includes('EC-') && !branch.includes('ECE-')
    );
    
    if (ecBranches.length > 0) {
      console.log('\n⚠️  Found EC branches in faculty_subjects that need updating:');
      ecBranches.forEach(branch => {
        console.log(`   - ${branch} (${branchCounts[branch]} subjects)`);
      });
    } else {
      console.log('\n✅ No EC branches found in faculty_subjects that need updating to ECE');
    }
    
  } catch (error) {
    console.error('❌ Error checking faculty subjects:', error);
  }
  
  process.exit(0);
}

checkFacultySubjects();