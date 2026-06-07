const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc } = require('firebase/firestore');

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

const evSubjects = [
  // Semester 1
  { branch: 'EV-C21', semester: '1', subcode: 'HU-101', subject: 'Basic English', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '1', subcode: 'SC-102', subject: 'Basic Engineering Mathematics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '1', subcode: 'SC-103', subject: 'Basic Physics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '1', subcode: 'SC-104', subject: 'General Engineering Chemistry', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '1', subcode: 'EC-105', subject: 'Basic Electrical & Electronics Engineering', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '1', subcode: 'ME-106', subject: 'Basic Engineering Drawing', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '1', subcode: 'ME-107', subject: 'Basic AutoCAD Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '1', subcode: 'EC-108', subject: 'Basic Electrical & Electronics Engineering Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '1', subcode: 'SC-109', subject: 'Basic Science Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '1', subcode: 'CS-110', subject: 'Basic Computer Science Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '1', subcode: 'EV-111', subject: 'Skill Upgradation', faculty: 'TBD', isActive: true },

  // Semester 2
  { branch: 'EV-C21', semester: '2', subcode: 'HU-201', subject: 'Advanced English', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '2', subcode: 'SC-202', subject: 'Engineering Mathematics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '2', subcode: 'SC-203', subject: 'Applied Physics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '2', subcode: 'SC-204', subject: 'Engineering Chemistry & Environmental Studies', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '2', subcode: 'CS-205', subject: 'Programming In C', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '2', subcode: 'ME-206', subject: 'Advanced Engineering Drawing', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '2', subcode: 'ME-207', subject: 'Advanced AutoCAD Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '2', subcode: 'EC-208', subject: 'Semiconductor Devices Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '2', subcode: 'SC-209', subject: 'Applied Science Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '2', subcode: 'CS-210', subject: 'Programming In C Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '2', subcode: 'EV-211', subject: 'Skill Upgradation', faculty: 'TBD', isActive: true },

  // Semester 3
  { branch: 'EV-C21', semester: '3', subcode: 'SC-301', subject: 'Applied Engineering Mathematics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '3', subcode: 'EC-302', subject: 'Digital Electronics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '3', subcode: 'EC-303', subject: 'Electronic Devices & Circuits', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '3', subcode: 'EV-304', subject: 'Analog and Digital Communication Systems', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '3', subcode: 'EC-305', subject: 'Network Analysis', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '3', subcode: 'EC-306', subject: 'Electronic Devices Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '3', subcode: 'EV-307', subject: 'Analog and Digital Communications Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '3', subcode: 'EC-308', subject: 'Digital Electronics Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '3', subcode: 'EC-309', subject: 'Circuit Design & Simulation Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '3', subcode: 'HU-310', subject: 'Communication and Life Skills Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '3', subcode: 'EV-311', subject: 'Skill Upgradation', faculty: 'TBD', isActive: true },

  // Semester 4
  { branch: 'EV-C21', semester: '4', subcode: 'SC-401', subject: 'Advanced Engineering Mathematics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '4', subcode: 'EC-402', subject: 'Microcontroller Programming', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '4', subcode: 'EV-403', subject: 'Linear Integrated Circuits', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '4', subcode: 'EV-404', subject: 'Digital Audio & Video Techniques', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '4', subcode: 'EV-405', subject: 'Film and Television Production and Planning', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '4', subcode: 'EC-406', subject: 'Linear Integrated Circuits Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '4', subcode: 'EV-407', subject: 'Multimedia Fundamentals Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '4', subcode: 'EC-408', subject: 'Microcontrollers Programming Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '4', subcode: 'EV-409', subject: 'Film and Television Production and Planning Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '4', subcode: 'HU-410', subject: 'Employability Skills Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '4', subcode: 'EV-411', subject: 'Skill Upgradation', faculty: 'TBD', isActive: true },

  // Semester 5
  { branch: 'EV-C21', semester: '5', subcode: 'ME-501', subject: 'Industrial Management & Entrepreneurship', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '5', subcode: 'EV-502', subject: 'Studio Theatre Acoustics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '5', subcode: 'EC-503', subject: 'Data Communication and Computer Networks', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '5', subcode: 'EV-574', subject: 'TV Studio & Broadcasting Techniques', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '5', subcode: 'EC-584', subject: 'Basics of VLSI Circuits', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '5', subcode: 'EC-575', subject: 'Cyber Physical Systems and Internet of Things', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '5', subcode: 'EC-585', subject: 'Digital Circuit Design using Verilog HDL', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '5', subcode: 'EV-506', subject: 'Multimedia Lab-II', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '5', subcode: 'CS-517', subject: 'Computer Hardware and Networking Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '5', subcode: 'EC-508', subject: 'LABVIEW', faculty: 'TBD', isActive: true },
  { branch: 'EV-C21', semester: '5', subcode: 'EV-509', subject: 'Linear and Non Linear Editing Lab', faculty: 'TBD', isActive: true },
];

async function addSubjects() {
  console.log('Starting to add EV-C21 subjects...\n');
  
  try {
    const facultyRef = collection(db, 'faculty_subjects');
    
    for (const subject of evSubjects) {
      await addDoc(facultyRef, subject);
      console.log(`✓ Added: ${subject.subcode} - ${subject.subject} (Semester ${subject.semester})`);
    }
    
    console.log('\n✅ Successfully added all EV-C21 subjects!');
    console.log(`Total subjects added: ${evSubjects.length}`);
  } catch (error) {
    console.error('❌ Error adding subjects:', error);
  }
  
  process.exit(0);
}

addSubjects();
