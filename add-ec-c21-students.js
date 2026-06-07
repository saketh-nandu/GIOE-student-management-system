import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import * as dotenv from 'dotenv';

dotenv.config();

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// All 54 ECE-C21 students
const students = [
  { pin: '21054-ec-001', name: 'PACHANALA ANURAG SHEE' },
  { pin: '21054-ec-002', name: 'MALLA VENKATA DURGA PRASAD' },
  { pin: '21054-ec-003', name: 'PASUPULETI VIJAY KUMAR' },
  { pin: '21054-ec-004', name: 'MADARAPU SHESHANK' },
  { pin: '21054-ec-005', name: 'PULYALA ABHILASH REDDY' },
  { pin: '21054-ec-006', name: 'NALLAGONDA SAI VIGNESH SRIKAR' },
  { pin: '21054-ec-007', name: 'GUDELLI DHANUNJAY' },
  { pin: '21054-ec-008', name: 'VAKKALAGADDA RAJ KIRAN' },
  { pin: '21054-ec-010', name: 'MUKKA UMAMAHESH' },
  { pin: '21054-ec-011', name: 'CHINCHETI AKANKSHA PRAVASTHI' },
  { pin: '21054-ec-012', name: 'CHATLA PALLAVI' },
  { pin: '21054-ec-013', name: 'AITHARAJU SINDHU' },
  { pin: '21054-ec-014', name: 'BODA SUPRAJ KUMAR' },
  { pin: '21054-ec-015', name: 'G KARTHIK' },
  { pin: '21054-ec-017', name: 'NOWDASARI TEJASWINI' },
  { pin: '21054-ec-018', name: 'YERRA RAKSHITHA' },
  { pin: '21054-ec-019', name: 'PANNALA SAI KIRAN REDDY' },
  { pin: '21054-ec-020', name: 'AVINASH YADAV' },
  { pin: '21054-ec-021', name: 'G PRANAVI' },
  { pin: '21054-ec-022', name: 'K BHAVYASRI' },
  { pin: '21054-ec-023', name: 'CHOLLETI MAHIJA' },
  { pin: '21054-ec-024', name: 'SIDDE GANGA MANI BHAVANI SAI' },
  { pin: '21054-ec-026', name: 'TEJAVATH KAVITHA' },
  { pin: '21054-ec-027', name: 'CHINTALA ANITHA' },
  { pin: '21054-ec-028', name: 'GUDURU SAI RANJITH' },
  { pin: '21054-ec-030', name: 'SRI BASHYAM RAJA SAI PODHNIKA' },
  { pin: '21054-ec-031', name: 'MOHAMMED YOUSUF HUSSAIN' },
  { pin: '21054-ec-032', name: 'K SAMPATH KUMAR' },
  { pin: '21054-ec-033', name: 'SOBELA TARAKESWAR' },
  { pin: '21054-ec-035', name: 'MADARAPU RATNA SADVIKA' },
  { pin: '21054-ec-036', name: 'CH RUPA TEJASWI' },
  { pin: '21054-ec-038', name: 'SAGI BHAVESH VARMA' },
  { pin: '21054-ec-039', name: 'G HARSHA VARDHAN' },
  { pin: '21054-ec-041', name: 'JERIPOTHULA LAXMI ANUSH' },
  { pin: '21054-ec-042', name: 'GUMMA DEEPIKA' },
  { pin: '21054-ec-043', name: 'JAGAPATHI SHREYAS' },
  { pin: '21054-ec-044', name: 'VEMULA SHASHANK' },
  { pin: '21054-ec-045', name: 'DONGIRI VIKAS' },
  { pin: '21054-ec-046', name: 'NELLA GAGANA SHREE' },
  { pin: '21054-ec-047', name: 'KASHAPOGU ABHILASH ROHAN' },
  { pin: '21054-ec-049', name: 'EPURI ABHIGNAN' },
  { pin: '21054-ec-050', name: 'KANDAGATLA NIDHI' },
  { pin: '21054-ec-051', name: 'ADLA RAMU' },
  { pin: '21054-ec-052', name: 'DHARAVATH PRAVEEN NAIK' },
  { pin: '21054-ec-053', name: 'MD AFNAAN HUSSAIN' },
  { pin: '21054-ec-054', name: 'GANDLA SAI PRANAY' },
  { pin: '21054-ec-055', name: 'VELMA NITHIN REDDY' },
  { pin: '21054-ec-056', name: 'GOLI NAVYASREE' },
  { pin: '21054-ec-057', name: 'ABHINESH NISHAD' },
  { pin: '21054-ec-058', name: 'AAGAPU DIVYA' },
  { pin: '21054-ec-059', name: 'BODDU RAJITHA' },
  { pin: '21054-ec-060', name: 'MERUGU LAXMI SAI CHARAN' },
  { pin: '21054-ec-061', name: 'NAMANI SINDHU' },
  { pin: '21054-ec-062', name: 'GUNTURU ADHARSH' }
];

// Security questions for password recovery
const SECURITY_QUESTIONS = [
  "What is your mother's maiden name?",
  "What was the name of your first pet?",
  "In which city were you born?",
  "What is your favorite movie?",
  "What was the name of your elementary school?"
];

// Function to generate random rating between 3 and 5
function getRandomRating() {
  return Math.floor(Math.random() * 3) + 3; // Returns 3, 4, or 5
}

// Function to generate random feedback comments
function getRandomComment() {
  const comments = [
    'Excellent teaching methodology',
    'Very helpful and supportive',
    'Clear explanations and good examples',
    'Interactive sessions and practical approach',
    'Good subject knowledge',
    'Motivating and inspiring teacher',
    'Well organized lectures',
    'Helpful in doubt clearing',
    'Good communication skills',
    'Practical demonstrations are very useful'
  ];
  return comments[Math.floor(Math.random() * comments.length)];
}

async function addStudentsAndFeedback() {
  console.log('Starting to add ECE-C21 students and generate feedback...\n');

  try {
    // Get all ECE-C21 subjects for all semesters
    const facultySubjectsRef = collection(db, 'faculty_subjects');
    const subjectsQuery = query(facultySubjectsRef, where('branch', '==', 'ECE-C21'));
    const subjectsSnapshot = await getDocs(subjectsQuery);
    
    // Group subjects by semester
    const subjectsBySemester = {};
    subjectsSnapshot.docs.forEach(doc => {
      const data = doc.data();
      const semester = data.semester;
      if (!subjectsBySemester[semester]) {
        subjectsBySemester[semester] = [];
      }
      subjectsBySemester[semester].push({
        subcode: data.subcode,
        subject: data.subject,
        faculty: data.faculty
      });
    });

    console.log('Found subjects for semesters:', Object.keys(subjectsBySemester).sort());
    console.log('');

    let studentsAdded = 0;
    let feedbacksAdded = 0;

    for (const student of students) {
      try {
        // Check if student already exists
        const usersRef = collection(db, 'users');
        const userQuery = query(usersRef, where('pin', '==', student.pin));
        const userSnapshot = await getDocs(userQuery);

        if (!userSnapshot.empty) {
          console.log(`⚠️  Student ${student.pin} already exists, skipping...`);
          continue;
        }

        // Create student account
        const newUser = {
          pin: student.pin,
          password: 'student123', // Default password
          name: student.name,
          curriculum: 'C21',
          batch: '2021-24',
          branch: 'ECE-C21',
          runningSemester: '5',
          isAdmin: false,
          createdAt: new Date().toISOString(),
          securityQuestion1: SECURITY_QUESTIONS[0],
          securityAnswer1: 'answer1',
          securityQuestion2: SECURITY_QUESTIONS[1],
          securityAnswer2: 'answer2'
        };

        await addDoc(usersRef, newUser);
        studentsAdded++;
        console.log(`✓ Added student: ${student.pin} - ${student.name}`);

        // Generate feedback for semesters 1-5
        for (let semester = 1; semester <= 5; semester++) {
          const semesterSubjects = subjectsBySemester[semester.toString()];
          
          if (!semesterSubjects || semesterSubjects.length === 0) {
            console.log(`  ⚠️  No subjects found for semester ${semester}, skipping feedback`);
            continue;
          }

          // Create ratings array for all subjects in this semester
          const ratings = [];
          const comments = [];

          semesterSubjects.forEach(subject => {
            // Generate ratings for all 11 questions
            for (let q = 1; q <= 11; q++) {
              ratings.push({
                subcode: subject.subcode,
                questionId: `q${q}`,
                rating: getRandomRating()
              });
            }

            // Add a comment for this subject
            comments.push({
              subcode: subject.subcode,
              comment: getRandomComment()
            });
          });

          // Add feedback document
          const feedbackData = {
            pin: student.pin,
            name: student.name,
            branch: 'ECE-C21',
            semester: semester.toString(),
            batch: '2021-24',
            ratings: ratings,
            comments: comments,
            submittedAt: new Date().toISOString()
          };

          await addDoc(collection(db, 'feedback'), feedbackData);
          feedbacksAdded++;
          console.log(`  ✓ Added feedback for semester ${semester} (${semesterSubjects.length} subjects)`);
        }

        console.log('');

      } catch (err) {
        console.error(`Error processing student ${student.pin}:`, err);
      }
    }

    console.log('\n=== Summary ===');
    console.log(`Students added: ${studentsAdded}`);
    console.log(`Feedback records added: ${feedbacksAdded}`);
    console.log('\nDefault password for all students: student123');
    console.log('Branch: ECE-C21');
    console.log('Batch: 2021-24');
    console.log('Running Semester: 5');

  } catch (err) {
    console.error('Error:', err);
  }
}

addStudentsAndFeedback();
