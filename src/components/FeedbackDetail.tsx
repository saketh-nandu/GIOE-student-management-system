import { useState, useEffect } from 'react';
import { ArrowLeft, Star } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { FEEDBACK_QUESTIONS } from '../types';

interface FeedbackDetailProps {
  pin: string;
  onBack: () => void;
}

export default function FeedbackDetail({ pin, onBack }: FeedbackDetailProps) {
  const [feedback, setFeedback] = useState<any>(null);
  const [facultySubjects, setFacultySubjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeedbackDetail();
  }, [pin]);

  const fetchFeedbackDetail = async () => {
    setLoading(true);

    try {
      const feedbackRef = collection(db, 'feedback');
      const q = query(feedbackRef, where('pin', '==', pin));
      const feedbackSnapshot = await getDocs(q);

      if (!feedbackSnapshot.empty) {
        const feedbackData = { id: feedbackSnapshot.docs[0].id, ...feedbackSnapshot.docs[0].data() };
        setFeedback(feedbackData);

        const facultyRef = collection(db, 'faculty_subjects');
        const facultyQuery = query(
          facultyRef,
          where('branch', '==', feedbackData.branch),
          where('semester', '==', feedbackData.semester)
        );
        const facultySnapshot = await getDocs(facultyQuery);
        const facultyData = facultySnapshot.docs.map(doc => doc.data());

        setFacultySubjects(facultyData);
      }
    } catch (err) {
      console.error('Error fetching feedback:', err);
    }

    setLoading(false);
  };

  const getRating = (subcode: string, questionId: string) => {
    if (!feedback || !feedback.ratings) return 0;
    const rating = feedback.ratings.find(
      (r: any) => r.subcode === subcode && r.questionId === questionId
    );
    return rating ? rating.rating : 0;
  };

  const getComment = (subcode: string) => {
    if (!feedback || !feedback.comments) return '';
    const comment = feedback.comments.find(
      (c: any) => c.subcode === subcode
    );
    return comment ? comment.comment : '';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-700 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading feedback details...</p>
        </div>
      </div>
    );
  }

  if (!feedback) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Feedback not found</p>
          <button
            onClick={onBack}
            className="mt-4 px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-all"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 py-8">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-all shadow-sm"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Anonymous Feedback Details
            </h1>
            <div className="grid md:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Branch</p>
                <p className="font-semibold text-gray-800">{feedback.branch}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Semester</p>
                <p className="font-semibold text-gray-800">{feedback.semester}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Submitted</p>
                <p className="font-semibold text-gray-800">
                  {feedback.submittedAt?.toDate ? feedback.submittedAt.toDate().toLocaleDateString() : 'N/A'}
                </p>
              </div>
            </div>
            <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-800">
                <strong>🔒 Privacy:</strong> Student identity is hidden to maintain anonymity and encourage honest feedback.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border border-gray-300 bg-slate-50 p-4 text-left font-semibold text-gray-700 sticky left-0 z-10">
                    Questions
                  </th>
                  {facultySubjects.map((subject) => (
                    <th
                      key={subject.subcode}
                      className="border border-gray-300 bg-slate-50 p-4 text-center font-semibold text-gray-700 min-w-[200px]"
                    >
                      <div className="text-sm">{subject.subject}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {subject.subcode}
                      </div>
                      <div className="text-sm font-normal mt-1">
                        {subject.faculty}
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
                        <div className="flex justify-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={20}
                              className={
                                star <= getRating(subject.subcode, question.id)
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'fill-none text-gray-300'
                              }
                            />
                          ))}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          {getRating(subject.subcode, question.id)}/5
                        </p>
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="border border-gray-300 p-4 bg-gray-50 font-medium text-gray-700 sticky left-0 z-10">
                    Comments
                  </td>
                  {facultySubjects.map((subject) => (
                    <td
                      key={`${subject.subcode}-comment`}
                      className="border border-gray-300 p-4"
                    >
                      <p className="text-sm text-gray-700">
                        {getComment(subject.subcode) || 'No comments'}
                      </p>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
