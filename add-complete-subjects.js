import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, query, where } from 'firebase/firestore';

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
const aiC24Subjects = {
  "1": [
    { subcode: "HU-101", subject: "Basic English" },
    { subcode: "SC-102", subject: "Basic Engineering Mathematics" },
    { subcode: "SC-103", subject: "Basic Physics" },
    { subcode: "SC-104", subject: "General Engineering Chemistry" },
    { subcode: "CS-105", subject: "Computer Fundamentals & Hardware" },
    { subcode: "CS-106", subject: "Basic Electrical & Electronics Engineering" },
    { subcode: "ME-107", subject: "Engineering Drawing-I" },
    { subcode: "CS-108", subject: "Computer Hardware & Maintenance Lab" },
    { subcode: "SC-109", subject: "Basic Science Lab" },
    { subcode: "CS-110", subject: "Computer Fundamentals Lab" }
  ],
  "2": [
    { subcode: "HU-201", subject: "Technical English & Communication Skills" },
    { subcode: "SC-202", subject: "Engineering Mathematics-II" },
    { subcode: "SC-203", subject: "Applied Physics" },
    { subcode: "SC-204", subject: "Applied Chemistry" },
    { subcode: "CS-205", subject: "Programming in C" },
    { subcode: "CS-206", subject: "Digital Electronics & Computer Organization" },
    { subcode: "ME-207", subject: "Engineering Drawing-II (CAD)" },
    { subcode: "CS-208", subject: "Programming in C Lab" },
    { subcode: "SC-209", subject: "Applied Physics & Chemistry Lab" },
    { subcode: "ME-210", subject: "Workshop Practice & CAD Lab" }
  ],
  "3": [
    { subcode: "SC-301", subject: "Applied Engineering Mathematics" },
    { subcode: "EC-302", subject: "Digital Electronics" },
    { subcode: "CS-303", subject: "Data Structures through C" },
    { subcode: "CS-304", subject: "OOPS through C++" },
    { subcode: "CS-305", subject: "Computer Organisation and Architecture" },
    { subcode: "AI-306", subject: "Fundamentals of Artificial Intelligence" },
    { subcode: "EC-307", subject: "Digital Electronics Lab" },
    { subcode: "CS-308", subject: "Data Structures through C Lab" },
    { subcode: "CS-309", subject: "OOPS through C++ Lab" },
    { subcode: "HU-310", subject: "Communication Skills & Life Skills Lab" }
  ],
  "4": [
    { subcode: "SC-401", subject: "Advanced Engineering Mathematics" },
    { subcode: "CS-402", subject: "Java Programming" },
    { subcode: "CS-403", subject: "Python Programming" },
    { subcode: "CS-404", subject: "Relational Database Management Systems" },
    { subcode: "AI-405", subject: "Fundamentals of Data Science" },
    { subcode: "CS-406", subject: "Operating Systems" },
    { subcode: "CS-407", subject: "Java Programming Lab" },
    { subcode: "CS-408", subject: "Python Programming Lab" },
    { subcode: "CS-409", subject: "Relational Database Management Systems Lab" },
    { subcode: "HU-410", subject: "Employability Skills Lab" }
  ],
  "5": [
    { subcode: "EC-501", subject: "Entrepreneurship & Startups" },
    { subcode: "CS-502", subject: ".Net Programming Through C#" },
    { subcode: "CS-503", subject: "Mobile Application Development" },
    { subcode: "AI-504", subject: "Machine Learning using Python" },
    { subcode: "CS-505A", subject: "Internet of Things (IoT)" },
    { subcode: "AI-506A", subject: "Deep Learning" },
    { subcode: "CS-507", subject: ".Net Programming Through C# Lab" },
    { subcode: "CS-508", subject: "Mobile Application Development Lab" },
    { subcode: "AI-509", subject: "Machine Learning using Python Lab" },
    { subcode: "AI-510", subject: "Project Work" }
  ]
};

// ECE-C24 Complete Subjects
const eceC24Subjects = {
  "1": [
    { subcode: "HU-101", subject: "Basic English" },
    { subcode: "SC-102", subject: "Basic Engineering Mathematics" },
    { subcode: "SC-103", subject: "Basic Physics" },
    { subcode: "SC-104", subject: "General Engineering Chemistry" },
    { subcode: "EC-105", subject: "Basic Electronics" },
    { subcode: "EC-106", subject: "Semiconductor Devices" },
    { subcode: "ME-107", subject: "Engineering Drawing-I" },
    { subcode: "EC-108", subject: "Basic Electronics Lab" },
    { subcode: "SC-109", subject: "Basic Science Lab" },
    { subcode: "CS-110", subject: "Computer Fundamentals Lab" }
  ],
  "2": [
    { subcode: "HU-201", subject: "Advanced English" },
    { subcode: "SC-202", subject: "Engineering Mathematics" },
    { subcode: "SC-203", subject: "Applied Physics" },
    { subcode: "SC-204", subject: "Applied Engineering Chemistry" },
    { subcode: "CS-205", subject: "Programming in C" },
    { subcode: "EC-206", subject: "Electronic Devices & Circuits" },
    { subcode: "ME-207", subject: "Engineering Drawing-II" },
    { subcode: "EC-208", subject: "Electronic Devices & Circuits Lab" },
    { subcode: "SC-209", subject: "Applied Science Lab" },
    { subcode: "CS-210", subject: "Programming in C Lab" }
  ],
  "3": [
    { subcode: "SC-301", subject: "Applied Engineering Mathematics" },
    { subcode: "EC-302", subject: "Digital Electronics" },
    { subcode: "EC-303", subject: "Communication Systems" },
    { subcode: "EC-304", subject: "Network Analysis" },
    { subcode: "EC-305", subject: "Linear Integrated Circuits & Applications" },
    { subcode: "EC-306", subject: "Electronic Measuring Instruments" },
    { subcode: "EC-307", subject: "Digital Electronics Lab" },
    { subcode: "EC-308", subject: "Communication Systems and Networks Lab" },
    { subcode: "EC-309", subject: "Linear Integrated Circuits & Applications Lab" },
    { subcode: "HU-310", subject: "Communication Skills & Life Skills Lab" }
  ],
  "4": [
    { subcode: "SC-401", subject: "Advanced Engineering Mathematics" },
    { subcode: "SC-402", subject: "Microprocessors & Microcontrollers" },
    { subcode: "CS-403", subject: "Python Programming" },
    { subcode: "EC-404", subject: "Data Communication & Computer Networks" },
    { subcode: "EC-405", subject: "Microwave Communication" },
    { subcode: "EC-406", subject: "Semiconductor Technology" },
    { subcode: "EC-407", subject: "Microcontrollers Lab" },
    { subcode: "CS-408", subject: "Python Programming Lab" },
    { subcode: "EC-409", subject: "Computer Hardware & Networking Lab" },
    { subcode: "HU-410", subject: "Employability Skills Lab" }
  ],
  "5": [
    { subcode: "EC-501", subject: "Entrepreneurship & Startups" },
    { subcode: "EC-502", subject: "Mobile & Optical Fibre Communication" },
    { subcode: "EC-503", subject: "Digital Circuit Design using Verilog HDL" },
    { subcode: "EC-504", subject: "Industrial & Power Electronics" },
    { subcode: "CS-505A", subject: "Internet of Things (IoT)" },
    { subcode: "EC-506A", subject: "Embedded Systems with Arduino" },
    { subcode: "EC-507", subject: "Digital Circuit Design using Verilog HDL Lab" },
    { subcode: "EC-508", subject: "Industrial & Power Electronics Lab" },
    { subcode: "EC-509", subject: "IOT & Arduino Programming Lab" },
    { subcode: "EC-510", subject: "Project Work" }
  ]
};

// AI-C21 Complete Subjects
const aiC21Subjects = {
  "1": [
    { subcode: "HU-101", subject: "Basic English" },
    { subcode: "SC-102", subject: "Basic Engineering Mathematics" },
    { subcode: "SC-103", subject: "Basic Physics" },
    { subcode: "SC-104", subject: "General Engineering Chemistry" },
    { subcode: "EC-105", subject: "Basic Electrical & Electronics Engineering" },
    { subcode: "ME-106", subject: "Basic Engineering Drawing" },
    { subcode: "ME-107", subject: "Basic AutoCAD Lab" },
    { subcode: "EC-108", subject: "Basic Electrical & Electronics Engineering Lab" },
    { subcode: "SC-109", subject: "Basic Science Lab" },
    { subcode: "CS-110", subject: "Basic Computer Science Lab" },
    { subcode: "AI-111", subject: "Skill Upgradation" }
  ],
  "2": [
    { subcode: "HU-201", subject: "Advanced English" },
    { subcode: "SC-202", subject: "Engineering Mathematics" },
    { subcode: "SC-203", subject: "Applied Physics" },
    { subcode: "SC-204", subject: "Engineering Chemistry & Environmental Studies" },
    { subcode: "CS-205", subject: "Programming in C" },
    { subcode: "ME-206", subject: "Advanced Engineering Drawing" },
    { subcode: "ME-207", subject: "Advanced AutoCAD Lab" },
    { subcode: "EC-208", subject: "Semiconductor Devices Lab" },
    { subcode: "SC-209", subject: "Applied Science Lab" },
    { subcode: "CS-210", subject: "Programming in C Lab" },
    { subcode: "AI-211", subject: "Skill Upgradation" }
  ],
  "3": [
    { subcode: "SC-301", subject: "Applied Engineering Mathematics" },
    { subcode: "EC-302", subject: "Digital Electronics" },
    { subcode: "CS-303", subject: "Computer Architecture" },
    { subcode: "CS-304", subject: "Data Structures Through C" },
    { subcode: "AI-305", subject: "Fundamentals of Artificial Intelligence" },
    { subcode: "CS-306", subject: "Data Structures Through C Lab" },
    { subcode: "CS-317", subject: "Web Designing Lab" },
    { subcode: "EC-308", subject: "Digital Electronics Lab" },
    { subcode: "CS-309", subject: "Multimedia Technologies Lab" },
    { subcode: "HU-310", subject: "Communication and Life Skills Lab" },
    { subcode: "AI-311", subject: "Skill Upgradation" }
  ],
  "4": [
    { subcode: "SC-401", subject: "Advanced Engineering Mathematics" },
    { subcode: "CS-402", subject: "Relational Database Management Systems" },
    { subcode: "AI-403", subject: "Data Visualization" },
    { subcode: "CS-404", subject: "Computer Hardware & Networking" },
    { subcode: "AI-405", subject: "Python Programming for Artificial Intelligence" },
    { subcode: "CS-406", subject: "Relational Database Management Systems Lab" },
    { subcode: "AI-407", subject: "Data Visualization Lab" },
    { subcode: "CS-408", subject: "Computer Hardware & Networking Lab" },
    { subcode: "AI-409", subject: "Python Programming for Artificial Intelligence Lab" },
    { subcode: "HU-410", subject: "Employability Skills Lab" },
    { subcode: "AI-411", subject: "Skill Upgradation" }
  ],
  "5": [
    { subcode: "ME-501", subject: "Industrial Management & Entrepreneurship" },
    { subcode: "AI-502", subject: "Fundamentals of Image Processing" },
    { subcode: "AI-503", subject: "Machine Learning" },
    { subcode: "AI-574", subject: "Internet of Things (IoT)" },
    { subcode: "AI-575", subject: "Cloud Computing" },
    { subcode: "AI-506", subject: "Image Processing Lab" },
    { subcode: "AI-507", subject: "Machine Learning Lab" },
    { subcode: "AI-578", subject: "Internet of Things Lab" },
    { subcode: "CS-509", subject: "System Administration Lab" },
    { subcode: "AI-510", subject: "Project Work" },
    { subcode: "AI-511", subject: "Skill Upgradation" }
  ]
};

// ECE-C21 Complete Subjects
const eceC21Subjects = {
  "1": [
    { subcode: "HU-101", subject: "Basic English" },
    { subcode: "SC-102", subject: "Basic Engineering Mathematics" },
    { subcode: "SC-103", subject: "Basic Physics" },
    { subcode: "SC-104", subject: "General Engineering Chemistry" },
    { subcode: "EC-105", subject: "Basic Electrical & Electronics Engineering" },
    { subcode: "ME-106", subject: "Basic Engineering Drawing" },
    { subcode: "ME-107", subject: "Basic AutoCAD Lab" },
    { subcode: "EC-108", subject: "Basic Electrical & Electronics Engineering Lab" },
    { subcode: "SC-109", subject: "Basic Science Lab" },
    { subcode: "CS-110", subject: "Basic Computer Science Lab" },
    { subcode: "EC-111", subject: "Skill Upgradation" }
  ],
  "2": [
    { subcode: "HU-201", subject: "Advanced English" },
    { subcode: "SC-202", subject: "Engineering Mathematics" },
    { subcode: "SC-203", subject: "Applied Physics" },
    { subcode: "SC-204", subject: "Engineering Chemistry & Environmental Studies" },
    { subcode: "CS-205", subject: "Programming in C" },
    { subcode: "ME-206", subject: "Advanced Engineering Drawing" },
    { subcode: "ME-207", subject: "Advanced AutoCAD Lab" },
    { subcode: "EC-208", subject: "Semiconductor Devices Lab" },
    { subcode: "SC-209", subject: "Applied Science Lab" },
    { subcode: "CS-210", subject: "Programming in C Lab" },
    { subcode: "EC-211", subject: "Skill Upgradation" }
  ],
  "3": [
    { subcode: "SC-301", subject: "Applied Engineering Mathematics" },
    { subcode: "EC-302", subject: "Digital Electronics" },
    { subcode: "EC-303", subject: "Electronic Devices and Circuits" },
    { subcode: "EC-304", subject: "Communication Systems" },
    { subcode: "EC-305", subject: "Network Analysis" },
    { subcode: "EC-306", subject: "Electronic Devices Lab" },
    { subcode: "EC-307", subject: "Network Analysis Lab" },
    { subcode: "EC-308", subject: "Digital Electronics Lab" },
    { subcode: "EC-309", subject: "Circuit Design & Simulation Lab" },
    { subcode: "HU-310", subject: "Communication and Life Skills Lab" },
    { subcode: "EC-311", subject: "Skill Upgradation" }
  ],
  "4": [
    { subcode: "SC-401", subject: "Advanced Engineering Mathematics" },
    { subcode: "EC-402", subject: "Microcontroller Programming" },
    { subcode: "EC-403", subject: "Integrated Circuits & Thyristors" },
    { subcode: "EC-404", subject: "Microwave Communication and Television" },
    { subcode: "EC-405", subject: "Electronic Measuring Instruments" },
    { subcode: "EC-406", subject: "Linear Integrated Circuits Lab" },
    { subcode: "EC-407", subject: "Communication Lab" },
    { subcode: "EC-408", subject: "Microcontrollers Programming Lab" },
    { subcode: "EC-409", subject: "MATLAB" },
    { subcode: "HU-410", subject: "Employability Skills Lab" },
    { subcode: "EC-411", subject: "Skill Upgradation" }
  ],
  "5": [
    { subcode: "ME-501", subject: "Industrial Management and Entrepreneurship" },
    { subcode: "EC-502", subject: "Industrial Electronics" },
    { subcode: "EC-503", subject: "Data Communication and Computer Networks" },
    { subcode: "EC-574", subject: "Mobile Communication & Optical Fibre Communication" },
    { subcode: "EC-575", subject: "Cyber Physical Systems and Internet of Things" },
    { subcode: "EC-506", subject: "Industrial Electronics Lab" },
    { subcode: "CS-517", subject: "Computer Hardware and Networking Lab" },
    { subcode: "EC-508", subject: "LabVIEW" },
    { subcode: "EC-509", subject: "Digital Circuit Design using Verilog HDL Lab" },
    { subcode: "EC-510", subject: "Project Work" },
    { subcode: "EC-511", subject: "Skill Upgradation" }
  ]
};

async function checkAndAddSubjects() {
  console.log('Adding complete subject data for all curriculums...\n');
  
  const allData = [
    { curriculum: 'AI-C24', data: aiC24Subjects },
    { curriculum: 'ECE-C24', data: eceC24Subjects },
    { curriculum: 'AI-C21', data: aiC21Subjects },
    { curriculum: 'ECE-C21', data: eceC21Subjects }
  ];

  let totalAdded = 0;
  let totalSkipped = 0;

  try {
    for (const { curriculum, data } of allData) {
      console.log(`\n📚 Processing ${curriculum}...`);
      
      for (const [semester, subjects] of Object.entries(data)) {
        console.log(`  Semester ${semester}: ${subjects.length} subjects`);
        
        for (const subject of subjects) {
          // Check if subject already exists
          const facultyRef = collection(db, 'faculty_subjects');
          const q = query(
            facultyRef,
            where('branch', '==', curriculum),
            where('semester', '==', semester),
            where('subcode', '==', subject.subcode)
          );
          const existing = await getDocs(q);

          if (existing.empty) {
            await addDoc(facultyRef, {
              branch: curriculum,
              semester: semester,
              subcode: subject.subcode,
              subject: subject.subject,
              faculty: '',
              isActive: true
            });
            totalAdded++;
          } else {
            totalSkipped++;
          }
        }
      }
    }

    console.log(`\n✅ Complete!`);
    console.log(`   Added: ${totalAdded} subjects`);
    console.log(`   Skipped (already exist): ${totalSkipped} subjects`);
    console.log(`\n📊 Summary:`);
    console.log(`   AI-C24: All 5 semesters`);
    console.log(`   ECE-C24: All 5 semesters`);
    console.log(`   AI-C21: All 5 semesters`);
    console.log(`   ECE-C21: All 5 semesters`);
    
  } catch (error) {
    console.error('Error:', error);
  }
  
  process.exit(0);
}

checkAndAddSubjects();
