import { useState, useEffect } from 'react';
import { ArrowLeft, TrendingUp, Users, Award, BarChart3, Download } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { BRANCHES, SEMESTERS } from '../types';

interface OverallPerformanceProps {
  adminBranches: string[];
  onBack: () => void;
}

export default function OverallPerformance({ adminBranches, onBack }: OverallPerformanceProps) {
  const [selectedBranch, setSelectedBranch] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('');
  const [selectedBatch, setSelectedBatch] = useState('');
  const [loading, setLoading] = useState(false);
  const [performanceData, setPerformanceData] = useState<any>(null);

  // Generate batch years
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
      console.log('🔄 useEffect triggered:', { selectedBranch, selectedSemester, selectedBatch });
      fetchPerformanceData();
    }
  }, [selectedBranch, selectedSemester, selectedBatch]);

  const downloadPDF = () => {
    if (!performanceData) return;

    // Create HTML content for PDF
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Overall Performance Report</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          .header { text-align: center; margin-bottom: 30px; border-bottom: 3px solid #2563eb; padding-bottom: 20px; }
          .header h1 { color: #1e40af; margin: 0; font-size: 28px; }
          .header p { color: #64748b; margin: 5px 0; }
          .info-section { background: #f1f5f9; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
          .info-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }
          .info-item { background: white; padding: 10px; border-radius: 5px; }
          .info-label { font-size: 12px; color: #64748b; margin-bottom: 5px; }
          .info-value { font-size: 18px; font-weight: bold; color: #1e293b; }

          .summary-card { background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: white; padding: 20px; border-radius: 10px; text-align: center; }
          .summary-card.green { background: linear-gradient(135deg, #10b981 0%, #059669 100%); }
          .summary-card.purple { background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); }
          .summary-value { font-size: 32px; font-weight: bold; margin: 10px 0; }
          .summary-label { font-size: 14px; opacity: 0.9; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th { background: #1e40af; color: white; padding: 12px; text-align: left; font-size: 12px; }
          td { padding: 10px; border-bottom: 1px solid #e2e8f0; font-size: 11px; }
          tr:hover { background: #f8fafc; }
          .rank { display: inline-block; width: 30px; height: 30px; border-radius: 50%; text-align: center; line-height: 30px; font-weight: bold; }
          .rank-1 { background: #fbbf24; color: #78350f; }
          .rank-2 { background: #d1d5db; color: #374151; }
          .rank-3 { background: #fdba74; color: #7c2d12; }
          .rank-other { background: #f3f4f6; color: #6b7280; }
          .rating-badge { display: inline-block; padding: 5px 12px; border-radius: 20px; font-weight: bold; font-size: 11px; }
          .rating-excellent { background: #d1fae5; color: #065f46; }
          .rating-good { background: #dbeafe; color: #1e40af; }
          .rating-average { background: #fef3c7; color: #92400e; }
          .rating-below { background: #fed7aa; color: #7c2d12; }
          .rating-poor { background: #fee2e2; color: #991b1b; }
          .footer { margin-top: 30px; padding-top: 20px; border-top: 2px solid #e2e8f0; text-align: center; color: #64748b; font-size: 11px; }
          .privacy-note { background: #dbeafe; border-left: 4px solid #2563eb; padding: 15px; margin-top: 20px; font-size: 12px; color: #1e40af; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Overall Performance Report</h1>
          <p>Government Institute of Electronics - Secunderabad</p>
          <p>Feedback Management System</p>
        </div>

        <div class="info-section">
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">Branch</div>
              <div class="info-value">${selectedBranch}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Semester</div>
              <div class="info-value">${selectedSemester}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Batch</div>
              <div class="info-value">${selectedBatch || 'All Batches'}</div>
            </div>
          </div>
        </div>

        <div style="text-align: center; margin-bottom: 30px;">
          <div class="summary-card green" style="display: inline-block; max-width: 400px;">
            <div class="summary-label">Overall Average Rating</div>
            <div class="summary-value" style="font-size: 48px;">${performanceData.overallAvg}</div>
            <div class="summary-label">Out of 5.0</div>
          </div>
        </div>

        <h2 style="color: #1e40af; margin-top: 30px;">Subject-wise Performance</h2>
        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Subject</th>
              <th>Code</th>
              <th style="text-align: center;">Average Rating</th>
            </tr>
          </thead>
          <tbody>
            ${performanceData.facultyPerformance.map((perf: any, index: number) => {
              const rating = parseFloat(perf.avgRating);
              const ratingClass = rating >= 4.5 ? 'rating-excellent' :
                                 rating >= 4.0 ? 'rating-good' :
                                 rating >= 3.5 ? 'rating-average' :
                                 rating >= 3.0 ? 'rating-below' : 'rating-poor';
              const rankClass = index === 0 ? 'rank-1' :
                               index === 1 ? 'rank-2' :
                               index === 2 ? 'rank-3' : 'rank-other';
              return `
                <tr>
                  <td><span class="rank ${rankClass}">${index + 1}</span></td>
                  <td><strong>${perf.subject}</strong></td>
                  <td>${perf.subcode}</td>
                  <td style="text-align: center;"><span class="rating-badge ${ratingClass}">${perf.avgRating} / 5.0</span></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>

        <div class="privacy-note">
          <strong>🔒 Privacy Note:</strong> All feedback is completely anonymous. Student identities are hidden to maintain confidentiality and encourage honest feedback.
        </div>

        <div class="footer">
          <p><strong>Generated on:</strong> ${new Date().toLocaleString()}</p>
          <p>© 2025 Team SYE - GIOES Feedback Management System</p>
        </div>
      </body>
      </html>
    `;

    // Create a new window and print
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(htmlContent);
      printWindow.document.close();
      
      // Wait for content to load then trigger print
      printWindow.onload = () => {
        printWindow.print();
      };
    }
  };

  const fetchPerformanceData = async () => {
    setLoading(true);
    try {
      // Ensure semester is always treated as a string
      const semesterString = String(selectedSemester);
      
      console.log('🔍 OverallPerformance Query Debug:', {
        selectedBranch,
        selectedSemester,
        semesterString,
        selectedBatch
      });
      
      // Fetch all feedback for the selected criteria
      const feedbackRef = collection(db, 'feedback');
      let feedbackQuery = query(
        feedbackRef,
        where('branch', '==', selectedBranch),
        where('semester', '==', semesterString)
      );

      const feedbackSnapshot = await getDocs(feedbackQuery);
      
      // Filter by batch if selected
      let feedbackDocs = feedbackSnapshot.docs;
      if (selectedBatch) {
        const usersRef = collection(db, 'users');
        const userQuery = query(usersRef, where('batch', '==', selectedBatch));
        const userSnapshot = await getDocs(userQuery);
        const batchPins = new Set(userSnapshot.docs.map(doc => doc.data().pin));
        feedbackDocs = feedbackDocs.filter(doc => batchPins.has(doc.data().pin));
      }

      // Fetch faculty subjects
      const facultyRef = collection(db, 'faculty_subjects');
      const facultyQuery = query(
        facultyRef,
        where('branch', '==', selectedBranch),
        where('semester', '==', semesterString)
      );
      const facultySnapshot = await getDocs(facultyQuery);
      const facultyData = facultySnapshot.docs.map(doc => ({
        subject: doc.data().subject,
        subcode: doc.data().subcode,
        faculty: doc.data().faculty,
      }));

      console.log('📊 Query Results:', {
        feedbackCount: feedbackDocs.length,
        facultyCount: facultyData.length,
        facultySubjects: facultyData.map(f => f.subcode)
      });

      // Calculate overall statistics
      const totalSubmissions = feedbackDocs.length;
      const facultyPerformance: any = {};

      // Initialize faculty performance
      facultyData.forEach(faculty => {
        facultyPerformance[faculty.subcode] = {
          subject: faculty.subject,
          subcode: faculty.subcode,
          faculty: faculty.faculty,
          totalRatings: 0,
          sumRatings: 0,
          avgRating: 0,
          uniqueStudents: new Set(), // Track unique students
          ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
        };
      });

      // Process all feedback
      feedbackDocs.forEach(doc => {
        const feedback = doc.data();
        if (feedback.ratings) {
          feedback.ratings.forEach((rating: any) => {
            if (facultyPerformance[rating.subcode]) {
              facultyPerformance[rating.subcode].totalRatings++;
              facultyPerformance[rating.subcode].sumRatings += rating.rating;
              facultyPerformance[rating.subcode].uniqueStudents.add(feedback.pin); // Track unique student
              facultyPerformance[rating.subcode].ratingDistribution[rating.rating]++;
            }
          });
        }
      });

      // Calculate averages and convert Set to count
      Object.keys(facultyPerformance).forEach(subcode => {
        const perf = facultyPerformance[subcode];
        if (perf.totalRatings > 0) {
          perf.avgRating = (perf.sumRatings / perf.totalRatings).toFixed(2);
        }
        perf.responseCount = perf.uniqueStudents.size; // Number of unique students
        delete perf.uniqueStudents; // Remove Set before storing
      });

      // Sort by average rating
      const sortedPerformance = Object.values(facultyPerformance).sort(
        (a: any, b: any) => b.avgRating - a.avgRating
      );

      // Calculate overall average
      const overallAvg = sortedPerformance.length > 0
        ? (sortedPerformance.reduce((sum: number, p: any) => sum + parseFloat(p.avgRating), 0) / sortedPerformance.length).toFixed(2)
        : '0.00';

      setPerformanceData({
        totalSubmissions,
        facultyPerformance: sortedPerformance,
        overallAvg,
      });
    } catch (err) {
      console.error('Error fetching performance data:', err);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-all shadow-sm"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl">
              <TrendingUp size={32} className="text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Overall Performance</h2>
              <p className="text-gray-600">Anonymous feedback analysis by batch and semester</p>
            </div>
          </div>

          {/* Filters */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Branch *
              </label>
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                Select Semester *
              </label>
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Choose Semester</option>
                {SEMESTERS.map((semester) => (
                  <option key={semester} value={semester}>
                    Semester {semester}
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
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Analyzing performance data...</p>
            </div>
          ) : !selectedBranch || !selectedSemester ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <BarChart3 size={48} className="mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600">Please select branch and semester to view performance</p>
            </div>
          ) : !performanceData || performanceData.totalSubmissions === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <Users size={48} className="mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600">No feedback data available for the selected criteria</p>
            </div>
          ) : (
            <>
              {/* Download Button */}
              <div className="mb-6">
                <button
                  onClick={downloadPDF}
                  className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all shadow-lg font-semibold"
                >
                  <Download size={20} />
                  Download PDF Report
                </button>
              </div>

              {/* Summary Card */}
              <div className="max-w-md mx-auto mb-8">
                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-8 text-white text-center shadow-xl">
                  <div className="flex items-center justify-center mb-4">
                    <Award size={48} />
                  </div>
                  <p className="text-green-100 text-lg mb-2">Overall Average Rating</p>
                  <div className="text-6xl font-bold mb-2">{performanceData.overallAvg}</div>
                  <p className="text-green-200">Out of 5.0</p>
                </div>
              </div>

              {/* Faculty Performance Table */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Subject-wise Performance</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-slate-50">
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Rank</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Subject</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Subject Code</th>
                        <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">Average Rating</th>
                      </tr>
                    </thead>
                    <tbody>
                      {performanceData.facultyPerformance.map((perf: any, index: number) => (
                        <tr key={perf.subcode} className="border-t border-gray-200 hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                              index === 0 ? 'bg-yellow-400 text-yellow-900' :
                              index === 1 ? 'bg-gray-300 text-gray-700' :
                              index === 2 ? 'bg-orange-300 text-orange-900' :
                              'bg-gray-100 text-gray-600'
                            }`}>
                              {index + 1}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-800 font-medium">{perf.subject}</td>
                          <td className="px-6 py-4 text-sm text-gray-600 font-mono">{perf.subcode}</td>
                          <td className="px-6 py-4 text-center">
                            <span className={`inline-block px-4 py-2 rounded-full font-bold text-lg ${
                              parseFloat(perf.avgRating) >= 4.5 ? 'bg-green-100 text-green-700' :
                              parseFloat(perf.avgRating) >= 4.0 ? 'bg-blue-100 text-blue-700' :
                              parseFloat(perf.avgRating) >= 3.5 ? 'bg-yellow-100 text-yellow-700' :
                              parseFloat(perf.avgRating) >= 3.0 ? 'bg-orange-100 text-orange-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {perf.avgRating} / 5.0
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Info Note */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>🔒 Privacy Note:</strong> All feedback is completely anonymous. Student identities (PIN numbers) are hidden to maintain confidentiality and encourage honest feedback.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
