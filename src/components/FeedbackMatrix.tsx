import { useState, useEffect } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import StarRating from './StarRating';
import { FacultySubject, FEEDBACK_QUESTIONS, StudentInfo, FeedbackData } from '../types';

interface FeedbackMatrixProps {
  studentInfo: StudentInfo;
  facultySubjects: FacultySubject[];
  onBack: () => void;
}

export default function FeedbackMatrix({ studentInfo, facultySubjects, onBack }: FeedbackMatrixProps) {
  const [ratings, setRatings] = useState<Record<string, Record<string, number>>>({});
  const [comments, setComments] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // Load existing feedback if available
  useEffect(() => {
    const loadExistingFeedback = async () => {
      try {
        const { db } = await import('../lib/firebase');
        const { collection, query, where, getDocs } = await import('firebase/firestore');
        
        const feedbackRef = collection(db, 'feedback');
        const q = query(
          feedbackRef,
          where('pin', '==', studentInfo.pin),
          where('branch', '==', studentInfo.branch),
          where('semester', '==', studentInfo.semester),
          where('batch', '==', studentInfo.batch)
        );
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
          const existingData = querySnapshot.docs[0].data();
          setIsEditing(true);
          
          // Load existing ratings
          if (existingData.ratings) {
            const loadedRatings: Record<string, Record<string, number>> = {};
            existingData.ratings.forEach((rating: any) => {
              if (!loadedRatings[rating.subcode]) {
                loadedRatings[rating.subcode] = {};
              }
              loadedRatings[rating.subcode][rating.questionId] = rating.rating;
            });
            setRatings(loadedRatings);
          }
          
          // Load existing comments
          if (existingData.comments) {
            setComments(existingData.comments);
          }
        }
      } catch (err) {
        console.error('Error loading existing feedback:', err);
      }
    };
    
    loadExistingFeedback();
  }, []);

  const handleRatingChange = (subcode: string, questionId: string, rating: number) => {
    setRatings((prev) => ({
      ...prev,
      [subcode]: {
        ...(prev[subcode] || {}),
        [questionId]: rating,
      },
    }));
  };

  const handleCommentChange = (subcode: string, comment: string) => {
    setComments((prev) => ({
      ...prev,
      [subcode]: comment,
    }));
  };

  const isFormComplete = () => {
    for (const subject of facultySubjects) {
      for (const question of FEEDBACK_QUESTIONS) {
        if (!ratings[subject.subcode]?.[question.id]) {
          return false;
        }
      }
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!isFormComplete()) {
      setError('Please rate all faculty members for all questions');
      return;
    }

    setLoading(true);
    setError('');

    const feedbackData: FeedbackData = {
      ratings: [],
      comments: [],
    };

    facultySubjects.forEach((subject) => {
      FEEDBACK_QUESTIONS.forEach((question) => {
        feedbackData.ratings.push({
          subcode: subject.subcode,
          questionId: question.id,
          rating: ratings[subject.subcode][question.id],
        });
      });

      if (comments[subject.subcode]) {
        feedbackData.comments.push({
          subcode: subject.subcode,
          comment: comments[subject.subcode],
        });
      }
    });

    try {
      const { db } = await import('../lib/firebase');
      const { collection, addDoc, updateDoc, doc, serverTimestamp, query, where, getDocs, deleteDoc } = await import('firebase/firestore');
      
      // Check if already submitted
      const feedbackRef = collection(db, 'feedback');
      const checkQuery = query(
        feedbackRef,
        where('pin', '==', studentInfo.pin),
        where('branch', '==', studentInfo.branch),
        where('semester', '==', studentInfo.semester),
        where('batch', '==', studentInfo.batch)
      );
      const existingFeedback = await getDocs(checkQuery);
      
      // If feedback exists, delete old one and create new (update)
      if (!existingFeedback.empty) {
        // Delete existing feedback documents
        const deletePromises = existingFeedback.docs.map(doc => deleteDoc(doc.ref));
        await Promise.all(deletePromises);
      }
      
      // Submit/Update feedback to Firebase
      await addDoc(feedbackRef, {
        pin: studentInfo.pin,
        branch: studentInfo.branch,
        semester: studentInfo.semester,
        batch: studentInfo.batch,
        ratings: feedbackData.ratings,
        comments: feedbackData.comments,
        submittedAt: serverTimestamp(),
      });

      setSubmitted(true);
    } catch (err) {
      console.error('Error submitting feedback:', err);
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {isEditing ? 'Updated Successfully!' : 'Thank You!'}
          </h2>
          <p className="text-gray-600 mb-6">
            Your feedback has been {isEditing ? 'updated' : 'submitted'} successfully. Your input helps us improve the quality of education.
          </p>
          <button
            onClick={onBack}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all"
          >
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-2 sm:p-4 py-4 sm:py-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-8">
          <div className="mb-6 sm:mb-8">
            <h1 className="text-xl sm:text-3xl font-bold text-gray-800 mb-2">
              Faculty Feedback Form {isEditing && <span className="text-blue-600 text-base sm:text-xl">(Editing)</span>}
            </h1>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <p className="text-sm sm:text-base text-gray-600">
                PIN: {studentInfo.pin} | Branch: {studentInfo.branch}
              </p>
              <div className="bg-blue-100 border-2 border-blue-500 px-3 py-1 sm:px-4 sm:py-2 rounded-lg w-fit">
                <span className="text-xs sm:text-sm text-blue-600 font-semibold">Semester: </span>
                <span className="text-lg sm:text-xl font-bold text-blue-700">{studentInfo.semester}</span>
              </div>
              <p className="text-sm sm:text-base text-gray-600">
                Batch: {studentInfo.batch}
              </p>
            </div>
          </div>

          {/* Desktop Table View - Hidden on Mobile */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border border-gray-300 bg-blue-50 p-4 text-left font-semibold text-gray-700 sticky left-0 z-10">
                    Questions
                  </th>
                  {facultySubjects.map((subject) => (
                    <th
                      key={subject.subcode}
                      className="border border-gray-300 bg-blue-50 p-4 text-center font-semibold text-gray-700 min-w-[150px]"
                    >
                      <div className="text-sm font-bold">{subject.subcode}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {subject.subject}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FEEDBACK_QUESTIONS.map((question, qIndex) => (
                  <tr key={question.id}>
                    <td className="border border-gray-300 p-4 bg-gray-50 font-medium text-gray-700 sticky left-0 z-10">
                      {qIndex + 1}. {question.text}
                    </td>
                    {facultySubjects.map((subject) => (
                      <td
                        key={`${subject.subcode}-${question.id}`}
                        className="border border-gray-300 p-4 text-center"
                      >
                        <div className="flex justify-center">
                          <StarRating
                            rating={ratings[subject.subcode]?.[question.id] || 0}
                            onChange={(rating) =>
                              handleRatingChange(subject.subcode, question.id, rating)
                            }
                          />
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="border border-gray-300 p-4 bg-gray-50 font-medium text-gray-700 sticky left-0 z-10">
                    Comments (Optional)
                  </td>
                  {facultySubjects.map((subject) => (
                    <td
                      key={`${subject.subcode}-comment`}
                      className="border border-gray-300 p-4"
                    >
                      <textarea
                        value={comments[subject.subcode] || ''}
                        onChange={(e) =>
                          handleCommentChange(subject.subcode, e.target.value)
                        }
                        placeholder="Enter your comments..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        rows={3}
                      />
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile Card View - Hidden on Desktop */}
          <div className="lg:hidden space-y-4">
            {facultySubjects.map((subject) => (
              <div key={subject.subcode} className="border-2 border-blue-200 rounded-xl overflow-hidden">
                <div className="bg-blue-50 p-4 border-b-2 border-blue-200">
                  <div className="text-base font-bold text-gray-800">{subject.subcode}</div>
                  <div className="text-sm text-gray-600 mt-1">{subject.subject}</div>
                </div>
                
                <div className="p-4 space-y-4">
                  {FEEDBACK_QUESTIONS.map((question, qIndex) => (
                    <div key={question.id} className="pb-4 border-b border-gray-200 last:border-b-0">
                      <div className="text-sm font-medium text-gray-700 mb-2">
                        {qIndex + 1}. {question.text}
                      </div>
                      <div className="flex justify-center py-2">
                        <StarRating
                          rating={ratings[subject.subcode]?.[question.id] || 0}
                          onChange={(rating) =>
                            handleRatingChange(subject.subcode, question.id, rating)
                          }
                        />
                      </div>
                    </div>
                  ))}
                  
                  <div className="pt-2">
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Comments (Optional)
                    </label>
                    <textarea
                      value={comments[subject.subcode] || ''}
                      onChange={(e) =>
                        handleCommentChange(subject.subcode, e.target.value)
                      }
                      placeholder="Enter your comments..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
                      rows={3}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {error && (
            <div className="mt-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 sm:justify-end">
            <button
              onClick={onBack}
              className="w-full sm:w-auto px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-all"
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading || !isFormComplete()}
              className="w-full sm:w-auto bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Submitting...' : 'Submit Feedback'}
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
