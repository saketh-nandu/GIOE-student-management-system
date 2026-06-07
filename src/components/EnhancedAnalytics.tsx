import { useState, useEffect } from 'react';
import { ArrowLeft, TrendingUp, Users, Star, BarChart3, PieChart, LineChart } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { FEEDBACK_QUESTIONS } from '../types';

interface EnhancedAnalyticsProps {
  branch: string;
  semester: string;
  onBack: () => void;
}

export default function EnhancedAnalytics({ branch, semester, onBack }: EnhancedAnalyticsProps) {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [chartType, setChartType] = useState<'bar' | 'pie' | 'line'>('bar');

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
        faculty: faculty.faculty,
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

  const renderBarChart = (faculty: any) => {
    const maxRating = 5;
    return (
      <div className="space-y-3">
        {Object.values(faculty.questionRatings).map((question: any, idx) => (
          <div key={idx}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-600 truncate flex-1">Q{idx + 1}</span>
              <span className="text-sm font-bold text-gray-800 ml-2">{question.average.toFixed(2)}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all"
                style={{ width: `${(question.average / maxRating) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderPieChart = (faculty: any) => {
    const ratings = Object.values(faculty.questionRatings).map((q: any) => q.average);
    const total = ratings.reduce((sum: number, r: number) => sum + r, 0);
    let currentAngle = 0;

    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#6366f1', '#84cc16', '#06b6d4'];

    return (
      <div className="flex items-center justify-center">
        <svg width="200" height="200" viewBox="0 0 200 200">
          {ratings.map((rating: number, idx: number) => {
            const percentage = rating / total;
            const angle = percentage * 360;
            const startAngle = currentAngle;
            currentAngle += angle;

            const x1 = 100 + 90 * Math.cos((startAngle - 90) * Math.PI / 180);
            const y1 = 100 + 90 * Math.sin((startAngle - 90) * Math.PI / 180);
            const x2 = 100 + 90 * Math.cos((startAngle + angle - 90) * Math.PI / 180);
            const y2 = 100 + 90 * Math.sin((startAngle + angle - 90) * Math.PI / 180);

            const largeArc = angle > 180 ? 1 : 0;

            return (
              <path
                key={idx}
                d={`M 100 100 L ${x1} ${y1} A 90 90 0 ${largeArc} 1 ${x2} ${y2} Z`}
                fill={colors[idx % colors.length]}
                opacity="0.8"
              />
            );
          })}
          <circle cx="100" cy="100" r="50" fill="white" />
          <text x="100" y="105" textAnchor="middle" className="text-2xl font-bold" fill="#374151">
            {faculty.averageRating.toFixed(1)}
          </text>
        </svg>
      </div>
    );
  };

  const renderLineChart = (faculty: any) => {
    const ratings = Object.values(faculty.questionRatings).map((q: any) => q.average);
    const maxRating = 5;
    const width = 300;
    const height = 150;
    const padding = 20;

    const points = ratings.map((rating: number, idx: number) => {
      const x = padding + (idx / (ratings.length - 1)) * (width - 2 * padding);
      const y = height - padding - ((rating / maxRating) * (height - 2 * padding));
      return `${x},${y}`;
    }).join(' ');

    return (
      <svg width={width} height={height} className="mx-auto">
        {/* Grid lines */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const y = height - padding - ((i / maxRating) * (height - 2 * padding));
          return (
            <g key={i}>
              <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#e5e7eb" strokeWidth="1" />
              <text x="5" y={y + 4} fontSize="10" fill="#9ca3af">{i}</text>
            </g>
          );
        })}
        
        {/* Line */}
        <polyline
          points={points}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Points */}
        {ratings.map((rating: number, idx: number) => {
          const x = padding + (idx / (ratings.length - 1)) * (width - 2 * padding);
          const y = height - padding - ((rating / maxRating) * (height - 2 * padding));
          return (
            <circle key={idx} cx={x} cy={y} r="4" fill="#3b82f6" />
          );
        })}
      </svg>
    );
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
              Analytics Dashboard
            </h1>
            <p className="text-gray-600">
              {branch} - Semester {semester}
            </p>
          </div>

          {/* Chart Type Selector */}
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setChartType('bar')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                chartType === 'bar'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <BarChart3 size={20} />
              Bar Chart
            </button>
            <button
              onClick={() => setChartType('pie')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                chartType === 'pie'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <PieChart size={20} />
              Pie Chart
            </button>
            <button
              onClick={() => setChartType('line')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                chartType === 'line'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <LineChart size={20} />
              Line Chart
            </button>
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
              <p className="text-green-100">Faculty Members</p>
            </div>

            <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <TrendingUp size={32} />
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
            Faculty-wise Performance
          </h2>

          <div className="space-y-6">
            {Object.values(analytics.facultyStats).map((faculty: any) => (
              <div key={faculty.subcode} className="border border-gray-200 rounded-xl p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {faculty.subcode} - {faculty.subject}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {faculty.faculty}
                    </p>
                  </div>
                  <div
                    className={`px-4 py-2 rounded-lg font-bold ${getRatingColor(
                      faculty.averageRating
                    )}`}
                  >
                    {faculty.averageRating.toFixed(2)} / 5.0
                  </div>
                </div>

                {/* Chart Display */}
                <div className="bg-gray-50 rounded-lg p-6">
                  {chartType === 'bar' && renderBarChart(faculty)}
                  {chartType === 'pie' && renderPieChart(faculty)}
                  {chartType === 'line' && renderLineChart(faculty)}
                </div>

                <div className="mt-4 bg-gray-100 rounded-lg h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all"
                    style={{ width: `${(faculty.averageRating / 5) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
