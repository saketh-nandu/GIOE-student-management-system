import { useState, useEffect } from 'react';
import { LogOut, Download, BarChart3, Users, FileSpreadsheet, FileText } from 'lucide-react';
import { BRANCHES, SEMESTERS } from '../types';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import FeedbackDetail from './FeedbackDetail';
import EnhancedAnalytics from './EnhancedAnalytics';
import TextAnalytics from './TextAnalytics';

interface AdminDashboardProps {
  adminBranches: string[];
  onLogout: () => void;
}

export default function AdminDashboard({ adminBranches, onLogout }: AdminDashboardProps) {
  const [selectedBranch, setSelectedBranch] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('');
  const [selectedBatch, setSelectedBatch] = useState('');
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<'list' | 'detail' | 'analytics' | 'textAnalytics'>('list');
  const [selectedPin, setSelectedPin] = useState<string | null>(null);

  // Generate batch years from 2021 to present
  const generateBatches = () => {
    const currentYear = new Date().getFullYear();
    const batches = [];
    for (let year = 2021; year <= currentYear; year++) {
      batches.push(`${year}-${(year + 3).toString().slice(-2)}`);
    }
    return batches.reverse();
  };
  
  const BATCHES = generateBatches();

  useEffect(() => {
    if (selectedBranch && selectedSemester) {
      fetchStudents();
    }
  }, [selectedBranch, selectedSemester, selectedBatch]);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const feedbackRef = collection(db, 'feedback');
      let q = query(
        feedbackRef,
        where('branch', '==', selectedBranch),
        where('semester', '==', selectedSemester)
      );
      
      const querySnapshot = await getDocs(q);
      
      // Get unique PINs with their submission times and batch info
      const studentMap = new Map();
      
      for (const doc of querySnapshot.docs) {
        const data = doc.data();
        const submittedAt = data.submittedAt?.toDate ? data.submittedAt.toDate() : new Date();
        
        if (!studentMap.has(data.pin)) {
          // Fetch user data to get batch
          const usersRef = collection(db, 'users');
          const userQuery = query(usersRef, where('pin', '==', data.pin));
          const userSnapshot = await getDocs(userQuery);
          const userBatch = userSnapshot.empty ? 'Unknown' : userSnapshot.docs[0].data().batch;
          
          // Apply batch filter
          if (selectedBatch && userBatch !== selectedBatch) {
            continue;
          }
          
          studentMap.set(data.pin, {
            pin: data.pin,
            branch: data.branch,
            semester: data.semester,
            batch: userBatch,
            submitted_at: submittedAt,
          });
        }
      }

      const studentData = Array.from(studentMap.values()).sort((a, b) => 
        b.submitted_at.getTime() - a.submitted_at.getTime()
      );

      setStudents(studentData);
    } catch (err) {
      console.error('Error fetching students:', err);
    }
    setLoading(false);
  };

  const handleViewDetail = (pin: string) => {
    setSelectedPin(pin);
    setView('detail');
  };

  const handleDownloadExcel = async () => {
    if (!selectedBranch || !selectedSemester) return;

    try {
      const feedbackRef = collection(db, 'feedback');
      const feedbackQuery = query(
        feedbackRef,
        where('branch', '==', selectedBranch),
        where('semester', '==', selectedSemester)
      );
      const feedbackSnapshot = await getDocs(feedbackQuery);
      const feedbackData = feedbackSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      const facultyRef = collection(db, 'faculty_subjects');
      const facultyQuery = query(
        facultyRef,
        where('branch', '==', selectedBranch),
        where('semester', '==', selectedSemester)
      );
      const facultySnapshot = await getDocs(facultyQuery);
      const facultyData = facultySnapshot.docs.map(doc => doc.data());

      const csvContent = generateCSV(feedbackData, facultyData);
      downloadCSV(csvContent, `${selectedBranch}-${selectedSemester}-feedback.csv`);
    } catch (err) {
      console.error('Error downloading CSV:', err);
    }
  };

  const generateCSV = (feedbackData: any[], facultyData: any[]) => {
    const headers = ['PIN', 'Submitted At', ...facultyData.map(f => `${f.subject} (${f.subcode})`)];
    let csv = headers.join(',') + '\n';

    feedbackData.forEach(feedback => {
      const submittedAt = feedback.submittedAt?.toDate ? feedback.submittedAt.toDate() : new Date();
      const row = [feedback.pin, submittedAt.toLocaleString()];

      facultyData.forEach(faculty => {
        const ratings = feedback.ratings?.filter((r: any) => r.subcode === faculty.subcode) || [];
        const avgRating = ratings.length > 0
          ? (ratings.reduce((sum: number, r: any) => sum + r.rating, 0) / ratings.length).toFixed(1)
          : 'N/A';
        row.push(avgRating);
      });

      csv += row.join(',') + '\n';
    });

    return csv;
  };

  const downloadCSV = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (view === 'detail' && selectedPin) {
    return (
      <FeedbackDetail
        pin={selectedPin}
        onBack={() => setView('list')}
      />
    );
  }

  if (view === 'textAnalytics') {
    return (
      <TextAnalytics
        branch={selectedBranch}
        semester={selectedSemester}
        onBack={() => setView('list')}
      />
    );
  }

  if (view === 'analytics') {
    return (
      <EnhancedAnalytics
        branch={selectedBranch}
        semester={selectedSemester}
        onBack={() => setView('list')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-slate-700 p-2 rounded-lg">
              <FileSpreadsheet size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Feedback Management
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Branch
              </label>
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all"
              >
                <option value="">Choose Branch</option>
                {adminBranches.map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Semester
              </label>
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all"
              >
                <option value="">Choose Semester</option>
                {SEMESTERS.map((semester) => (
                  <option key={semester} value={semester}>
                    {semester}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Batch (Optional)
              </label>
              <select
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all"
              >
                <option value="">All Batches</option>
                {BATCHES.map((batch) => (
                  <option key={batch} value={batch}>
                    {batch}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {selectedBranch && selectedSemester && (
            <>
              <div className="flex gap-4 mb-6">
                <button
                  onClick={handleDownloadExcel}
                  disabled={students.length === 0}
                  className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Download size={20} />
                  Download CSV
                </button>
                <button
                  onClick={() => setView('textAnalytics')}
                  disabled={students.length === 0}
                  className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FileText size={20} />
                  Text Analytics
                </button>
                <button
                  onClick={() => setView('analytics')}
                  disabled={students.length === 0}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <BarChart3 size={20} />
                  View Analytics (Charts)
                </button>
              </div>

              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-700 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading students...</p>
                </div>
              ) : students.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                  <Users size={48} className="mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600">
                    No feedback submissions found for this branch and semester
                    {selectedBatch && ` (Batch: ${selectedBatch})`}
                  </p>
                </div>
              ) : (
                <>
                  {/* Summary Cards */}
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm text-blue-600 mb-1">Total Submissions</p>
                      <p className="text-3xl font-bold text-blue-700">{students.length}</p>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <p className="text-sm text-green-600 mb-1">Branch & Semester</p>
                      <p className="text-lg font-bold text-green-700">{selectedBranch} - Sem {selectedSemester}</p>
                    </div>
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                      <p className="text-sm text-purple-600 mb-1">Batch Filter</p>
                      <p className="text-lg font-bold text-purple-700">
                        {selectedBatch || 'All Batches'}
                      </p>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-slate-50">
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                          #
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                          Batch
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                          Branch
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                          Semester
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                          Submitted At
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((student, index) => (
                        <tr
                          key={student.pin}
                          className="border-t border-gray-200 hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-6 py-4 text-sm text-gray-600 font-semibold">
                            {index + 1}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">
                            <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold">
                              {student.batch}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {student.branch}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {student.semester}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {new Date(student.submitted_at).toLocaleString()}
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => handleViewDetail(student.pin)}
                              className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                            >
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {/* Privacy Note */}
                <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    <strong>🔒 Privacy:</strong> PIN numbers are hidden to maintain student anonymity. Use "Overall Performance" tab for aggregated anonymous analytics.
                  </p>
                </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
