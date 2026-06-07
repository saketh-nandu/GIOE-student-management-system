import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, query, where } from 'firebase/firestore';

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

async function debugEVSemesterData() {
  console.log('🔍 Debugging EV semester data...\n');
  
  try {
    // Check EV branches available
    const evBranches = ['EV-C21', 'EV-C24'];
    
    for (const branch of evBranches) {
      console.log(`\n📊 Analyzing ${branch}:`);
      console.log('='.repeat(50));
      
      // Check faculty subjects for this branch
      console.log('\n📚 Faculty Subjects:');
      const facultyRef = collection(db, 'faculty_subjects');
      const facultyQuery = query(facultyRef, where('branch', '==', branch));
      const facultySnapshot = await getDocs(facultyQuery);
      
      const facultyBySemester = {};
      facultySnapshot.docs.forEach(doc => {
        const data = doc.data();
        const semester = data.semester;
        const semesterType = typeof semester;
        
        if (!facultyBySemester[semester]) {
          facultyBySemester[semester] = [];
        }
        
        facultyBySemester[semester].push({
          subcode: data.subcode,
          subject: data.subject,
          faculty: data.faculty,
          semesterType: semesterType,
          semesterValue: semester
        });
      });
      
      Object.keys(facultyBySemester).sort().forEach(semester => {
        const subjects = facultyBySemester[semester];
        const semesterType = subjects[0]?.semesterType || 'unknown';
        console.log(`   Semester ${semester} (${semesterType}): ${subjects.length} subjects`);
        subjects.slice(0, 3).forEach((subject, index) => {
          console.log(`      ${index + 1}. ${subject.subcode} - ${subject.subject}`);
        });
        if (subjects.length > 3) {
          console.log(`      ... and ${subjects.length - 3} more`);
        }
      });
      
      // Check feedback for this branch
      console.log('\n💬 Feedback Data:');
      const feedbackRef = collection(db, 'feedback');
      const feedbackQuery = query(feedbackRef, where('branch', '==', branch));
      const feedbackSnapshot = await getDocs(feedbackQuery);
      
      const feedbackBySemester = {};
      feedbackSnapshot.docs.forEach(doc => {
        const data = doc.data();
        const semester = data.semester;
        const semesterType = typeof semester;
        
        if (!feedbackBySemester[semester]) {
          feedbackBySemester[semester] = {
            count: 0,
            type: semesterType,
            pins: new Set()
          };
        }
        
        feedbackBySemester[semester].count++;
        feedbackBySemester[semester].pins.add(data.pin);
      });
      
      Object.keys(feedbackBySemester).sort().forEach(semester => {
        const feedback = feedbackBySemester[semester];
        console.log(`   Semester ${semester} (${feedback.type}): ${feedback.count} feedback records from ${feedback.pins.size} students`);
      });
      
      // Check for mismatches
      console.log('\n⚠️  Potential Issues:');
      const facultySemesters = Object.keys(facultyBySemester);
      const feedbackSemesters = Object.keys(feedbackBySemester);
      
      // Check for type mismatches
      const facultyTypes = new Set();
      const feedbackTypes = new Set();
      
      facultySemesters.forEach(sem => {
        facultyTypes.add(typeof sem);
      });
      
      feedbackSemesters.forEach(sem => {
        feedbackTypes.add(typeof sem);
      });
      
      console.log(`   Faculty semester types: ${Array.from(facultyTypes).join(', ')}`);
      console.log(`   Feedback semester types: ${Array.from(feedbackTypes).join(', ')}`);
      
      // Check for missing semesters
      const allSemesters = new Set([...facultySemesters, ...feedbackSemesters]);
      allSemesters.forEach(semester => {
        const hasFaculty = facultySemesters.includes(semester);
        const hasFeedback = feedbackSemesters.includes(semester);
        
        if (!hasFaculty && hasFeedback) {
          console.log(`   ❌ Semester ${semester}: Has feedback but NO faculty subjects`);
        } else if (hasFaculty && !hasFeedback) {
          console.log(`   ⚠️  Semester ${semester}: Has faculty subjects but NO feedback yet`);
        } else if (hasFaculty && hasFeedback) {
          console.log(`   ✅ Semester ${semester}: Has both faculty subjects and feedback`);
        }
      });
    }
    
    // Test specific semester queries
    console.log('\n🧪 Testing Semester Queries:');
    console.log('='.repeat(50));
    
    const testBranch = 'EV-C21';
    const testSemesters = ['1', '2', '3', '4', '5', 1, 2, 3, 4, 5];
    
    for (const semester of testSemesters) {
      const semesterType = typeof semester;
      
      // Test faculty query
      const facultyQuery = query(
        collection(db, 'faculty_subjects'),
        where('branch', '==', testBranch),
        where('semester', '==', semester)
      );
      const facultyResult = await getDocs(facultyQuery);
      
      // Test feedback query
      const feedbackQuery = query(
        collection(db, 'feedback'),
        where('branch', '==', testBranch),
        where('semester', '==', semester)
      );
      const feedbackResult = await getDocs(feedbackQuery);
      
      console.log(`   Semester ${semester} (${semesterType}): ${facultyResult.docs.length} faculty, ${feedbackResult.docs.length} feedback`);
    }
    
  } catch (error) {
    console.error('❌ Error debugging data:', error);
  }
  
  process.exit(0);
}

debugEVSemesterData();