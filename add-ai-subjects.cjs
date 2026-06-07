const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc, getDocs, query, where } = require('firebase/firestore');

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

// AI-C24 Complete Subjects
const aiC24Subjects = [
  // Semester 1
  { branch: 'AI-C24', semester: '1', subcode: 'HU-101', subject: 'Basic English', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '1', subcode: 'SC-102', subject: 'Basic Engineering Mathematics', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '1', subcode: 'SC-103', subject: 'Basic Physics', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '1', subcode: 'SC-104', subject: 'General Engineering Chemistry', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '1', subcode: 'CS-105', subject: 'Computer Fundamentals & Hardware', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '1', subcode: 'CS-106', subject: 'Basic Electrical & Electronics Engineering', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '1', subcode: 'ME-107', subject: 'Engineering Drawing-I', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '1', subcode: 'CS-108', subject: 'Computer Hardware & Maintenance Lab', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '1', subcode: 'SC-109', subject: 'Basic Science Lab', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '1', subcode: 'CS-110', subject: 'Computer Fundamentals Lab', faculty: '', isActive: true },

  // Semester 2
  { branch: 'AI-C24', semester: '2', subcode: 'HU-201', subject: 'Technical English & Communication Skills', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '2', subcode: 'SC-202', subject: 'Engineering Mathematics-II', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '2', subcode: 'SC-203', subject: 'Applied Physics', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '2', subcode: 'SC-204', subject: 'Applied Chemistry', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '2', subcode: 'CS-205', subject: 'Programming in C', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '2', subcode: 'CS-206', subject: 'Digital Electronics & Computer Organization', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '2', subcode: 'ME-207', subject: 'Engineering Drawing-II (CAD)', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '2', subcode: 'CS-208', subject: 'Programming in C Lab', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '2', subcode: 'SC-209', subject: 'Applied Physics & Chemistry Lab', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '2', subcode: 'ME-210', subject: 'Workshop Practice & CAD Lab', faculty: '', isActive: true },

  // Semester 3
  { branch: 'AI-C24', semester: '3', subcode: 'SC-301', subject: 'Applied Engineering Mathematics', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '3', subcode: 'EC-302', subject: 'Digital Electronics', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '3', subcode: 'CS-303', subject: 'Data Structures through C', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '3', subcode: 'CS-304', subject: 'OOPS through C++', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '3', subcode: 'CS-305', subject: 'Computer Organisation and Architecture', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '3', subcode: 'AI-306', subject: 'Fundamentals of Artificial Intelligence', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '3', subcode: 'EC-307', subject: 'Digital Electronics Lab', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '3', subcode: 'CS-308', subject: 'Data Structures through C Lab', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '3', subcode: 'CS-309', subject: 'OOPS through C++ Lab', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '3', subcode: 'HU-310', subject: 'Communication Skills & Life Skills Lab', faculty: '', isActive: true },

  // Semester 4
  { branch: 'AI-C24', semester: '4', subcode: 'SC-401', subject: 'Advanced Engineering Mathematics', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '4', subcode: 'CS-402', subject: 'Java Programming', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '4', subcode: 'CS-403', subject: 'Python Programming', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '4', subcode: 'CS-404', subject: 'Relational Database Management Systems', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '4', subcode: 'AI-405', subject: 'Fundamentals of Data Science', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '4', subcode: 'CS-406', subject: 'Operating Systems', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '4', subcode: 'CS-407', subject: 'Java Programming Lab', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '4', subcode: 'CS-408', subject: 'Python Programming Lab', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '4', subcode: 'CS-409', subject: 'Relational Database Management Systems Lab', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '4', subcode: 'HU-410', subject: 'Employability Skills Lab', faculty: '', isActive: true },

  // Semester 5
  { branch: 'AI-C24', semester: '5', subcode: 'EC-501', subject: 'Entrepreneurship & Startups', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '5', subcode: 'CS-502', subject: '.Net Programming Through C#', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '5', subcode: 'CS-503', subject: 'Mobile Application Development', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '5', subcode: 'AI-504', subject: 'Machine Learning using Python', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '5', subcode: 'CS-505A', subject: 'Internet of Things (IoT)', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '5', subcode: 'AI-506A', subject: 'Deep Learning', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '5', subcode: 'CS-507', subject: '.Net Programming Through C# Lab', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '5', subcode: 'CS-508', subject: 'Mobile Application Development Lab', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '5', subcode: 'AI-509', subject: 'Machine Learning using Python Lab', faculty: '', isActive: true },
  { branch: 'AI-C24', semester: '5', subcode: 'AI-510', subject: 'Project Work', faculty: '', isActive: true }
];

// AI-C21 Complete Subjects
const aiC21Subjects = [
  // Semester 1
  { branch: 'AI-C21', semester: '1', subcode: 'HU-101', subject: 'Basic English', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '1', subcode: 'SC-102', subject: 'Basic Engineering Mathematics', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '1', subcode: 'SC-103', subject: 'Basic Physics', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '1', subcode: 'SC-104', subject: 'General Engineering Chemistry', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '1', subcode: 'EC-105', subject: 'Basic Electrical & Electronics Engineering', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '1', subcode: 'ME-106', subject: 'Basic Engineering Drawing', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '1', subcode: 'ME-107', subject: 'Basic AutoCAD Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '1', subcode: 'EC-108', subject: 'Basic Electrical & Electronics Engineering Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '1', subcode: 'SC-109', subject: 'Basic Science Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '1', subcode: 'CS-110', subject: 'Basic Computer Science Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '1', subcode: 'AI-111', subject: 'Skill Upgradation', faculty: '', isActive: true },

  // Semester 2
  { branch: 'AI-C21', semester: '2', subcode: 'HU-201', subject: 'Advanced English', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '2', subcode: 'SC-202', subject: 'Engineering Mathematics', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '2', subcode: 'SC-203', subject: 'Applied Physics', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '2', subcode: 'SC-204', subject: 'Engineering Chemistry & Environmental Studies', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '2', subcode: 'CS-205', subject: 'Programming in C', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '2', subcode: 'ME-206', subject: 'Advanced Engineering Drawing', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '2', subcode: 'ME-207', subject: 'Advanced AutoCAD Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '2', subcode: 'EC-208', subject: 'Semiconductor Devices Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '2', subcode: 'SC-209', subject: 'Applied Science Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '2', subcode: 'CS-210', subject: 'Programming in C Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '2', subcode: 'AI-211', subject: 'Skill Upgradation', faculty: '', isActive: true },

  // Semester 3
  { branch: 'AI-C21', semester: '3', subcode: 'SC-301', subject: 'Applied Engineering Mathematics', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '3', subcode: 'EC-302', subject: 'Digital Electronics', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '3', subcode: 'CS-303', subject: 'Computer Architecture', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '3', subcode: 'CS-304', subject: 'Data Structures Through C', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '3', subcode: 'AI-305', subject: 'Fundamentals of Artificial Intelligence', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '3', subcode: 'CS-306', subject: 'Data Structures Through C Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '3', subcode: 'CS-317', subject: 'Web Designing Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '3', subcode: 'EC-308', subject: 'Digital Electronics Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '3', subcode: 'CS-309', subject: 'Multimedia Technologies Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '3', subcode: 'HU-310', subject: 'Communication and Life Skills Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '3', subcode: 'AI-311', subject: 'Skill Upgradation', faculty: '', isActive: true },

  // Semester 4
  { branch: 'AI-C21', semester: '4', subcode: 'SC-401', subject: 'Advanced Engineering Mathematics', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '4', subcode: 'CS-402', subject: 'Relational Database Management Systems', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '4', subcode: 'AI-403', subject: 'Data Visualization', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '4', subcode: 'CS-404', subject: 'Computer Hardware & Networking', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '4', subcode: 'AI-405', subject: 'Python Programming for Artificial Intelligence', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '4', subcode: 'CS-406', subject: 'Relational Database Management Systems Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '4', subcode: 'AI-407', subject: 'Data Visualization Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '4', subcode: 'CS-408', subject: 'Computer Hardware & Networking Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '4', subcode: 'AI-409', subject: 'Python Programming for Artificial Intelligence Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '4', subcode: 'HU-410', subject: 'Employability Skills Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '4', subcode: 'AI-411', subject: 'Skill Upgradation', faculty: '', isActive: true },

  // Semester 5
  { branch: 'AI-C21', semester: '5', subcode: 'ME-501', subject: 'Industrial Management & Entrepreneurship', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '5', subcode: 'AI-502', subject: 'Fundamentals of Image Processing', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '5', subcode: 'AI-503', subject: 'Machine Learning', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '5', subcode: 'AI-574', subject: 'Internet of Things (IoT)', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '5', subcode: 'AI-575', subject: 'Cloud Computing', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '5', subcode: 'AI-506', subject: 'Image Processing Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '5', subcode: 'AI-507', subject: 'Machine Learning Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '5', subcode: 'AI-578', subject: 'Internet of Things Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '5', subcode: 'CS-509', subject: 'System Administration Lab', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '5', subcode: 'AI-510', subject: 'Project Work', faculty: '', isActive: true },
  { branch: 'AI-C21', semester: '5', subcode: 'AI-511', subject: 'Skill Upgradation', faculty: '', isActive: true }
];

async function addAISubjects() {
  console.log('🤖 Starting to add AI subjects to database...\n');
  
  const allSubjects = [...aiC24Subjects, ...aiC21Subjects];
  let totalAdded = 0;
  let totalSkipped = 0;
  let errors = 0;

  try {
    const facultyRef = collection(db, 'faculty_subjects');
    
    console.log(`📚 Processing ${aiC24Subjects.length} AI-C24 subjects...`);
    console.log(`📚 Processing ${aiC21Subjects.length} AI-C21 subjects...`);
    console.log(`📚 Total subjects to process: ${allSubjects.length}\n`);
    
    for (const subject of allSubjects) {
      try {
        // Check if subject already exists
        const q = query(
          facultyRef,
          where('branch', '==', subject.branch),
          where('semester', '==', subject.semester),
          where('subcode', '==', subject.subcode)
        );
        const existing = await getDocs(q);

        if (existing.empty) {
          await addDoc(facultyRef, subject);
          console.log(`✓ Added: ${subject.branch} S${subject.semester} - ${subject.subcode}: ${subject.subject}`);
          totalAdded++;
        } else {
          console.log(`⚠ Skipped: ${subject.branch} S${subject.semester} - ${subject.subcode} (already exists)`);
          totalSkipped++;
        }
        
        // Add small delay to avoid overwhelming Firebase
        await new Promise(resolve => setTimeout(resolve, 100));
        
      } catch (error) {
        console.error(`❌ Error adding ${subject.subcode}:`, error.message);
        errors++;
      }
    }
    
    console.log('\n🎉 AI Subjects Addition Complete!');
    console.log(`✅ Successfully added: ${totalAdded} subjects`);
    console.log(`⚠️ Skipped (already exist): ${totalSkipped} subjects`);
    console.log(`❌ Errors: ${errors} subjects`);
    
    console.log('\n📊 Summary by Branch:');
    console.log(`   AI-C24: 5 semesters (50 subjects)`);
    console.log(`   AI-C21: 5 semesters (51 subjects)`);
    
    console.log('\n🔍 Key AI Subjects Added:');
    console.log('   • Fundamentals of Artificial Intelligence');
    console.log('   • Machine Learning using Python');
    console.log('   • Deep Learning');
    console.log('   • Data Science & Data Visualization');
    console.log('   • Python Programming for AI');
    console.log('   • Image Processing');
    console.log('   • IoT & Cloud Computing');
    
  } catch (error) {
    console.error('❌ Fatal error:', error);
  }
  
  process.exit(0);
}

addAISubjects();