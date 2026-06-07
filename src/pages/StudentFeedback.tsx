import { useState, useEffect } from 'react';
import FeedbackMatrix from '../components/FeedbackMatrix';
import { StudentInfo, FacultySubject } from '../types';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

interface StudentFeedbackProps {
  userData: any;
  onBack: () => void;
}

export default function StudentFeedback({ userData, onBack }: StudentFeedbackProps) {
  const [facultySubjects, setFacultySubjects] = useState<FacultySubject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentSemester, setCurrentSemester] = useState('');

  useEffect(() => {
    loadFeedbackForm();
  }, []);

  const loadFeedbackForm = async () => {
    setLoading(true);
    setError('');

    // Check if semester was selected from history
    const selectedSemester = sessionStorage.getItem('selectedSemester');
    const semester = selectedSemester || userData.runningSemester;
    console.log('=== SEMESTER SELECTION DEBUG ===');
    console.log('Selected from sessionStorage:', selectedSemester);
    console.log('Running semester from userData:', userData.runningSemester);
    console.log('Final semester to use:', semester);
    console.log('================================');
    setCurrentSemester(semester);

    const info = {
      pin: userData.pin,
      branch: userData.branch,
      semester: semester
    };
    console.log('Fetching faculty for:', info);
    try {
      // Check if already submitted
      const feedbackRef = collection(db, 'feedback');
      const checkQuery = query(
        feedbackRef,
        where('pin', '==', info.pin),
        where('branch', '==', info.branch),
        where('semester', '==', info.semester)
      );
      const existingFeedback = await getDocs(checkQuery);

      // Allow editing of existing feedback - don't block submission
      // if (!existingFeedback.empty) {
      //   setError(`You have already submitted feedback for Semester ${info.semester}`);
      //   setLoading(false);
      //   return;
      // }

      // Fetch faculty list from Firebase (only active subjects)
      const facultyRef = collection(db, 'faculty_subjects');
      const q = query(
        facultyRef,
        where('branch', '==', info.branch),
        where('semester', '==', info.semester)
      );
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        setError(`No faculty found for Branch: ${info.branch}, Semester: ${info.semester}`);
        console.log('Query params:', { branch: info.branch, semester: info.semester });
        setLoading(false);
        return;
      }

      // Filter only active subjects
      const facultyList = querySnapshot.docs
        .filter(doc => doc.data().isActive !== false)
        .map(doc => ({
          subject: doc.data().subject,
          subcode: doc.data().subcode,
          faculty: doc.data().faculty,
        }));

      if (facultyList.length === 0) {
        setError(`No active subjects found for Branch: ${info.branch}, Semester: ${info.semester}`);
        setLoading(false);
        return;
      }

      setFacultySubjects(facultyList);
    } catch (err) {
      console.error('Error fetching faculty:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading feedback form...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={onBack}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (facultySubjects.length > 0) {
    const studentInfo = {
      pin: userData.pin,
      branch: userData.branch,
      semester: currentSemester,
      batch: userData.batch
    };

    return (
      <FeedbackMatrix
        studentInfo={studentInfo}
        facultySubjects={facultySubjects}
        onBack={onBack}
      />
    );
  }

  return null;
}
