import { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, Clock, BookOpen } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

interface FeedbackHistoryProps {
  userData: any;
  onSelectSemester: (semester: string) => void;
  onBack: () => void;
}

export default function FeedbackHistory({ userData, onSelectSemester, onBack }: FeedbackHistoryProps) {
  const [submittedSemesters, setSubmittedSemesters] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubmittedSemesters();
  }, []);

  const fetchSubmittedSemesters = async () => {
    setLoading(true);
    try {
      const feedbackRef = collection(db, 'feedback');
      const q = query(
        feedbackRef,
        where('pin', '==', userData.pin),
        where('branch', '==', userData.branch),
        where('batch', '==', userData.batch)
      );
      const querySnapshot = await getDocs(q);
      
      const submitted = new Set<string>();
      querySnapshot.docs.forEach(doc => {
        const data = doc.data();
        // Only add if batch matches (extra safety check)
        if (data.batch === userData.batch) {
          submitted.add(data.semester);
        }
      });
      
      setSubmittedSemesters(submitted);
    } catch (err) {
      console.error('Error fetching feedback history:', err);
    }
    setLoading(false);
  };

  const getSemesterStatus = (semester: number) => {
    const currentSem = parseInt(userData.runningSemester);
    const semStr = semester.toString();
    
    if (semester > currentSem) {
      return { status: 'locked', label: 'Locked', color: 'bg-gray-100 text-gray-400 cursor-not-allowed' };
    }
    
    if (submittedSemesters.has(semStr)) {
      return { status: 'completed', label: 'Completed', color: 'bg-green-100 text-green-700 hover:bg-green-200 cursor-pointer' };
    }
    
    return { status: 'pending', label: 'Pending', color: 'bg-amber-100 text-amber-700 hover:bg-amber-200 cursor-pointer' };
  };

  const handleSemesterClick = (semester: number) => {
    console.log('=== SEMESTER CLICK DEBUG ===');
    console.log('Clicked semester:', semester);
    console.log('Semester type:', typeof semester);
    console.log('Converting to string:', semester.toString());
    console.log('===========================');
    const currentSem = parseInt(userData.runningSemester);
    if (semester > currentSem) {
      return; // Locked
    }
    onSelectSemester(semester.toString());
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading feedback history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-4 py-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-all shadow-sm"
        >
          <ArrowLeft size={20} />
          Back to Menu
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Feedback History
            </h1>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Student Details</p>
                <p className="font-semibold text-gray-800">{userData.name}</p>
                <p className="text-sm text-gray-600">{userData.branch} - Batch {userData.batch}</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Current Status</p>
                <p className="text-2xl font-bold text-green-600">Semester {userData.runningSemester}</p>
                <p className="text-xs text-gray-600">Running Semester</p>
              </div>
            </div>
          </div>

          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>ℹ️ Note:</strong> You can submit or edit feedback for all semesters up to your current running semester. 
              Future semesters will be unlocked when admin promotes you. Click on any semester card to submit or update your feedback.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5].map((semester) => {
              const status = getSemesterStatus(semester);
              const isLocked = status.status === 'locked';
              
              return (
                <div
                  key={semester}
                  onClick={() => !isLocked && handleSemesterClick(semester)}
                  className={`${status.color} rounded-xl p-6 transition-all ${
                    !isLocked ? 'hover:shadow-lg transform hover:scale-105' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-full ${
                        status.status === 'completed' ? 'bg-green-200' :
                        status.status === 'pending' ? 'bg-amber-200' : 'bg-gray-200'
                      }`}>
                        {status.status === 'completed' ? (
                          <CheckCircle size={24} className="text-green-700" />
                        ) : status.status === 'pending' ? (
                          <Clock size={24} className="text-amber-700" />
                        ) : (
                          <BookOpen size={24} className="text-gray-400" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">Semester {semester}</h3>
                        <p className="text-xs mt-1">{status.label}</p>
                      </div>
                    </div>
                  </div>

                  {status.status === 'completed' && (
                    <div className="mt-4 pt-4 border-t border-green-200">
                      <p className="text-xs text-green-700">
                        ✓ Feedback submitted
                      </p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSemesterClick(semester);
                        }}
                        className="mt-2 text-xs text-green-700 font-semibold underline hover:text-green-800"
                      >
                        Edit Feedback →
                      </button>
                    </div>
                  )}

                  {status.status === 'pending' && (
                    <div className="mt-4 pt-4 border-t border-amber-200">
                      <p className="text-xs text-amber-700">
                        ⚠ Feedback pending
                      </p>
                      <button
                        className="mt-2 text-xs text-amber-700 font-semibold"
                      >
                        Submit Now →
                      </button>
                    </div>
                  )}

                  {status.status === 'locked' && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-xs text-gray-500">
                        🔒 Will unlock when promoted
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-green-700">
                {Array.from(submittedSemesters).length}
              </p>
              <p className="text-sm text-green-600">Completed</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-amber-700">
                {parseInt(userData.runningSemester) - Array.from(submittedSemesters).length}
              </p>
              <p className="text-sm text-amber-600">Pending</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-gray-700">
                {5 - parseInt(userData.runningSemester)}
              </p>
              <p className="text-sm text-gray-600">Locked</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
