import { useState, useEffect } from 'react';
import { ArrowLeft, TrendingUp, Users, Star, Award } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { FEEDBACK_QUESTIONS } from '../types';

interface TextAnalyticsProps {
  branch: string;
  semester: string;
  onBack: () => void;
}

export default function TextAnalytics({ branch, semester, onBack }: TextAnalyticsProps) {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, [branch, semester]);

  const fetchAnalytics = async () => {
    setLoading(true);

    try {
      const feedbackRef = collection(db, 'feedback');
      const feedbackQuery = query(
        feedbackRef,
        where('branch', '==', branch),
        where('semester', '==', semester)
      );
      const feedbackSnapshot = await getDocs(feedbackQuery);
      const feedbackData = feedbackSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      const facultyRef = collection(db, 'faculty_subjects');
      const facultyQuery = query(
        facultyRef,
        where('branch', '==', branch),
        where('semester', '==', semester)
      );
      const facultySnapshot = await getDocs(facultyQuery);
      const facultyData = facultySnapshot.docs.map(doc => doc.data());

      if (feedbackData && facultyData) {
        const stats = calculateStatistics(feedbackData, facultyData);
        setAnalytics(stats);
      }
    } catch (err) {
      console.error('Error fetching analytics:', err);
    }

    setLoading(false);
  };

  const calculateStatistics = (feedbackData: any[], facultyData: any[]) => {
    const facultyStats: any = {};

    facultyData.forEach((faculty) => {
      facultyStats[faculty.subcode] = {
        subject: faculty.subject,
        subcode: faculty.subcode,
        questionRatings: {},
        totalResponses: 0,
        averageRating: 0,
      };

      FEEDBACK_QUESTIONS.forEach((question) => {
        facultyStats[faculty.subcode].questionRatings[question.id] = {
          question: question.text,
          ratings: [],
          average: 0,
        };
      });
    });

    feedbackData.forEach((feedback) => {
      if (feedback.ratings) {
        feedback.ratings.forEach((rating: any) => {
          if (facultyStats[rating.subcode]) {
            facultyStats[rating.subcode].totalResponses++;
            facultyStats[rating.subcode].questionRatings[rating.questionId].ratings.push(
              rating.rating
            );
          }
        });
      }
    });

    Object.keys(facultyStats).forEach((subcode) => {
      const faculty = facultyStats[subcode];
      let totalRating = 0;
      let totalCount = 0;

      Object.keys(faculty.questionRatings).forEach((questionId) => {
        const question = faculty.questionRatings[questionId];
        if (question.ratings.length > 0) {
          question.average =
            question.ratings.reduce((sum: number, r: number) => sum + r, 0) /
            question.ratings.length;
          totalRating += question.average;
          totalCount++;
        }
      });

      faculty.averageRating = totalCount > 0 ? totalRating / totalCount : 0;
      faculty.totalResponses = faculty.totalResponses / FEEDBACK_QUESTIONS.length;
    });

    return {
      facultyStats,
      totalFeedbacks: feedbackData.length,
      totalFaculty: facultyData.length,
    };
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return 'text-green-600 bg-green-50';
    if (rating >= 4.0) return 'text-blue-600 bg-blue-50';
    if (rating >= 3.5) return 'text-amber-600 bg-amber-50';
    if (rating >= 3.0) return 'text-orange-600 bg-orange-50';
    return 'text-red-600 bg-red-50';
  };

  const getPerformanceLabel = (rating: number) => {
    if (rating >= 4.5) return 'Excellent';
    if (rating >= 4.0) return 'Very Good';
    if (rating >= 3.5) return 'Good';
    if (rating >= 3.0) return 'Average';
    return 'Needs Improvement';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-700 mx-auto mb-4"></div>
          <p className="text-gray-600">Calculating analytics...</p>
        </div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">No analytics data available</p>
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
      <div className="max-w-7xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-all shadow-sm"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Text Analytics Report
            </h1>
            <p className="text-gray-600">
              {branch} - Semester {semester}
            </p>
          </div>

          {/* Summary Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <Users size={32} />
                <TrendingUp size={24} />
              </div>
              <h3 className="text-4xl font-bold mb-2">{analytics.totalFeedbacks}</h3>
              <p className="text-blue-100">Total Feedbacks</p>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <Star size={32} />
                <TrendingUp size={24} />
              </div>
              <h3 className="text-4xl font-bold mb-2">{analytics.totalFaculty}</h3>
              <p className="text-green-100">Total Subjects</p>
            </div>

            <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <Award size={32} />
                <Star size={24} />
              </div>
              <h3 className="text-4xl font-bold mb-2">
                {Object.values(analytics.facultyStats).length > 0
                  ? (
                      Object.values(analytics.facultyStats).reduce(
                        (sum: number, f: any) => sum + f.averageRating,
                        0
                      ) / Object.values(analytics.facultyStats).length
                    ).toFixed(2)
                  : '0.00'}
              </h3>
              <p className="text-amber-100">Overall Average</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Subject-wise Performance Summary
          </h2>

          <div className="space-y-6">
            {Object.values(analytics.facultyStats)
              .sort((a: any, b: any) => b.averageRating - a.averageRating)
              .map((faculty: any, index: number) => (
              <div key={faculty.subcode} className="border border-gray-200 rounded-xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 text-blue-800 font-bold text-lg rounded-full w-10 h-10 flex items-center justify-center">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">
                        {faculty.subcode} - {faculty.subject}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {faculty.totalResponses} responses
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`px-4 py-2 rounded-lg font-bold text-lg ${getRatingColor(
                        faculty.averageRating
                      )}`}
                    >
                      {faculty.averageRating.toFixed(2)} / 5.0
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {getPerformanceLabel(faculty.averageRating)}
                    </p>
                  </div>
                </div>

                {/* Question-wise breakdown */}
                <div className="bg-gray-50 rounded-lg p-4 mt-4">
                  <h4 className="font-semibold text-gray-700 mb-3">Question-wise Ratings:</h4>
                  <div className="grid md:grid-cols-2 gap-3">
                    {Object.values(faculty.questionRatings).map((question: any, qIdx: number) => (
                      <div key={qIdx} className="bg-white rounded-lg p-3 border border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-600 font-medium">Q{qIdx + 1}</span>
                          <span className="text-sm font-bold text-gray-800">
                            {question.average.toFixed(2)} / 5.0
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              question.average >= 4.5 ? 'bg-green-500' :
                              question.average >= 4.0 ? 'bg-blue-500' :
                              question.average >= 3.5 ? 'bg-amber-500' :
                              question.average >= 3.0 ? 'bg-orange-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${(question.average / 5) * 100}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                          {question.question}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Overall Progress Bar */}
                <div className="mt-4">
                  <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all flex items-center justify-end pr-2"
                      style={{ width: `${(faculty.averageRating / 5) * 100}%` }}
                    >
                      <span className="text-xs font-bold text-white">
                        {((faculty.averageRating / 5) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
