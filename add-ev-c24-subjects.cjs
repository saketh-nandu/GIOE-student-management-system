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

const evC24Subjects = [
  // Semester 1
  { branch: 'EV-C24', semester: '1', subcode: 'HU-101', subject: 'Basic English', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '1', subcode: 'SC-102', subject: 'Basic Engineering Mathematics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '1', subcode: 'SC-103', subject: 'Basic Physics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '1', subcode: 'SC-104', subject: 'General Engineering Chemistry', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '1', subcode: 'EC-105', subject: 'Basic Electronics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '1', subcode: 'EC-106', subject: 'Semiconductor devices', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '1', subcode: 'ME-107', subject: 'Engineering Drawing-I', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '1', subcode: 'EC-108', subject: 'Basic Electronics Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '1', subcode: 'SC-109', subject: 'Basic Science Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '1', subcode: 'CS-110', subject: 'Computer Fundamentals Lab', faculty: 'TBD', isActive: true },

  // Semester 2
  { branch: 'EV-C24', semester: '2', subcode: 'HU-201', subject: 'Advanced English', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '2', subcode: 'SC-202', subject: 'Engineering Mathematics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '2', subcode: 'SC-203', subject: 'Applied Physics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '2', subcode: 'SC-204', subject: 'Applied Engineering Chemistry', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '2', subcode: 'CS-205', subject: 'Programming In C', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '2', subcode: 'EC-206', subject: 'Electronic Devices and Circuits', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '2', subcode: 'ME-207', subject: 'Engineering Drawing -II', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '2', subcode: 'EC-208', subject: 'Electronic Devices and Circuits Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '2', subcode: 'SC-209', subject: 'Applied Science Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '2', subcode: 'CS-210', subject: 'Programming In C Lab', faculty: 'TBD', isActive: true },

  // Semester 3
  { branch: 'EV-C24', semester: '3', subcode: 'SC-301', subject: 'Applied Engineering Mathematics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '3', subcode: 'EC-302', subject: 'Digital Electronics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '3', subcode: 'EV-303', subject: 'Analog and Digital Communications', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '3', subcode: 'EC-304', subject: 'Network analysis', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '3', subcode: 'EC-305', subject: 'Linear Integrated Circuits', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '3', subcode: 'EC-306', subject: 'Electronic Measuring Instruments', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '3', subcode: 'EC-307', subject: 'Digital Electronics Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '3', subcode: 'EC-308', subject: 'Networks & Communication Systems Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '3', subcode: 'EC-309', subject: 'LICA lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '3', subcode: 'HU-310', subject: 'Communication skills & Life Skills Lab', faculty: 'TBD', isActive: true },

  // Semester 4
  { branch: 'EV-C24', semester: '4', subcode: 'SC-401', subject: 'Advanced Engineering Mathematics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '4', subcode: 'EC-402', subject: 'Microprocessors &Microcontrollers', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '4', subcode: 'CS-403', subject: 'Python Programming', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '4', subcode: 'EC-404', subject: 'Data communications and Computer Networks', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '4', subcode: 'EV-405', subject: 'Television Studio & Broad casting Techniques', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '4', subcode: 'EV-406', subject: 'Digital Audio and Video Techniques', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '4', subcode: 'EC-407', subject: 'Microcontrollers Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '4', subcode: 'CS-408', subject: 'Python Programming Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '4', subcode: 'EV-409', subject: 'Multimedia Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '4', subcode: 'HU-410', subject: 'Employability Skills Lab', faculty: 'TBD', isActive: true },

  // Semester 5
  { branch: 'EV-C24', semester: '5', subcode: 'EC-501', subject: 'Entrepreneurship & Startups', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '5', subcode: 'EV-502', subject: 'Studio Theatre Acoustics', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '5', subcode: 'EV-503', subject: 'Lights Camera Action and Art', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '5', subcode: 'EV-504', subject: 'Post Production Tools and Digital Marketing', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '5', subcode: 'CS-505A/EC-505B', subject: 'Internet of Things (IoT) / Signals and Systems', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '5', subcode: 'EV-506A/CS-506B', subject: 'Media Production Process/ Machine Learning', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '5', subcode: 'EV-507', subject: 'Lights Camera Action and Art Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '5', subcode: 'EV-508', subject: 'Audio and Video Editing Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '5', subcode: 'EC-509', subject: 'IOT& Arduino Programming Lab', faculty: 'TBD', isActive: true },
  { branch: 'EV-C24', semester: '5', subcode: 'EV-510', subject: 'Project Work', faculty: 'TBD', isActive: true },
];

async function addSubjects() {
  console.log('Starting to add EV-C24 subjects...\n');
  
  try {
    const facultyRef = collection(db, 'faculty_subjects');
    
    for (const subject of evC24Subjects) {
      await addDoc(facultyRef, subject);
      console.log(`✓ Added: ${subject.subcode} - ${subject.subject} (Semester ${subject.semester})`);
    }
    
    console.log('\n✅ Successfully added all EV-C24 subjects!');
    console.log(`Total subjects added: ${evC24Subjects.length}`);
  } catch (error) {
    console.error('❌ Error adding subjects:', error);
  }
  
  process.exit(0);
}

addSubjects();
