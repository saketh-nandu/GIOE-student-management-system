import { useState, useEffect } from 'react';
import { Trash2, AlertTriangle, Users, Database, Download } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';

interface AdminDeleteDataProps {
  adminBranches: string[];
}

export default function AdminDeleteData({ adminBranches }: AdminDeleteDataProps) {
  const [selectedBatch, setSelectedBatch] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('');
  const [feedbackData, setFeedbackData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [semesterDeleting, setSemesterDeleting] = useState<string | null>(null);
  const [showSemesterConfirmation, setShowSemesterConfirmation] = useState<{semester: string, count: number} | null>(null);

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
    if (selectedBatch && selectedBranch) {
      fetchFeedbackByBatch();
    } else {
      setFeedbackData([]);
    }
  }, [selectedBatch, selectedBranch]);

  const fetchFeedbackByBatch = async () => {
    setLoading(true);
    try {
      // First, get all users from the selected batch and branch
      const usersRef = collection(db, 'users');
      const userQuery = query(
        usersRef, 
        where('batch', '==', selectedBatch),
        where('branch', '==', selectedBranch)
      );
      const userSnapshot = await getDocs(userQuery);
      
      const batchPins = userSnapshot.docs.map(doc => doc.data().pin);

      if (batchPins.length === 0) {
        setFeedbackData([]);
        setLoading(false);
        return;
      }

      // Fetch all feedback for selected branch
      const feedbackRef = collection(db, 'feedback');
      const feedbackQuery = query(
        feedbackRef,
        where('branch', '==', selectedBranch)
      );
      const feedbackSnapshot = await getDocs(feedbackQuery);
      
      // Filter feedback by batch PINs
      const batchFeedback = feedbackSnapshot.docs
        .filter(doc => {
          const data = doc.data();
          return batchPins.includes(data.pin);
        })
        .map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));

      setFeedbackData(batchFeedback);
    } catch (err) {
      console.error('Error fetching feedback:', err);
    }
    setLoading(false);
  };

  const handleBulkDelete = async () => {
    if (!selectedBatch || feedbackData.length === 0) return;

    setDeleting(true);
    try {
      // Delete all feedback documents
      const deletePromises = feedbackData.map(feedback => 
        deleteDoc(doc(db, 'feedback', feedback.id))
      );

      await Promise.all(deletePromises);

      alert(`Successfully deleted ${feedbackData.length} feedback records from batch ${selectedBatch}`);
      setFeedbackData([]);
      setSelectedBatch('');
      setShowConfirmation(false);
    } catch (err) {
      console.error('Error deleting feedback:', err);
      alert('Failed to delete feedback. Please try again.');
    }
    setDeleting(false);
  };

  const handleSemesterDelete = async (semester: string) => {
    if (!selectedBatch || !selectedBranch) return;

    setSemesterDeleting(semester);
    try {
      // Filter feedback for specific semester
      const semesterFeedback = feedbackData.filter(feedback => 
        feedback.semester === semester
      );

      // Delete semester-specific feedback documents
      const deletePromises = semesterFeedback.map(feedback => 
        deleteDoc(doc(db, 'feedback', feedback.id))
      );

      await Promise.all(deletePromises);

      alert(`Successfully deleted ${semesterFeedback.length} feedback records from ${selectedBranch} - Semester ${semester}`);
      
      // Refresh data
      await fetchFeedbackByBatch();
      setShowSemesterConfirmation(null);
    } catch (err) {
      console.error('Error deleting semester feedback:', err);
      alert('Failed to delete semester feedback. Please try again.');
    }
    setSemesterDeleting(null);
  };

  // Group feedback by semester and branch
  const groupedData = feedbackData.reduce((acc: any, feedback) => {
    const key = `${feedback.branch}-Sem${feedback.semester}`;
    if (!acc[key]) {
      acc[key] = {
        branch: feedback.branch,
        semester: feedback.semester,
        count: 0,
      };
    }
    acc[key].count++;
    return acc;
  }, {});

  const groupedArray = Object.values(groupedData);

  const handleDownloadAllSemesters = async () => {
    if (!selectedBatch || !selectedBranch) return;

    setLoading(true);
    try {
      // Fetch ALL users from the selected batch and branch
      const usersRef = collection(db, 'users');
      const userQuery = query(
        usersRef, 
        where('batch', '==', selectedBatch),
        where('branch', '==', selectedBranch)
      );
      const userSnapshot = await getDocs(userQuery);
      
      const batchPins = userSnapshot.docs.map(doc => doc.data().pin);

      if (batchPins.length === 0) {
        alert('No users found for this batch and branch');
        setLoading(false);
        return;
      }

      // Fetch ALL feedback for this batch and branch (all semesters)
      const feedbackRef = collection(db, 'feedback');
      const feedbackQuery = query(
        feedbackRef,
        where('branch', '==', selectedBranch)
      );
      const feedbackSnapshot = await getDocs(feedbackQuery);
      
      // Filter feedback by batch PINs
      const allBatchFeedback = feedbackSnapshot.docs
        .filter(doc => {
          const data = doc.data();
          return batchPins.includes(data.pin);
        })
        .map(doc => doc.data());

      if (allBatchFeedback.length === 0) {
        alert('No feedback found for this batch and branch');
        setLoading(false);
        return;
      }

      console.log('Total feedback records:', allBatchFeedback.length);
      console.log('First feedback sample:', allBatchFeedback[0]);

      // Fetch faculty_subjects to get subject and faculty names
      const facultySubjectsRef = collection(db, 'faculty_subjects');
      const facultyQuery = query(facultySubjectsRef, where('branch', '==', selectedBranch));
      const facultySnapshot = await getDocs(facultyQuery);
      const facultyMap: any = {};
      facultySnapshot.docs.forEach(doc => {
        const data = doc.data();
        facultyMap[data.subcode] = {
          subject: data.subject,
          faculty: data.faculty
        };
      });

      // Group by semester and calculate averages per subject
      const semesterData: any = {};
      
      allBatchFeedback.forEach(feedback => {
        const semester = feedback.semester || 'Unknown';
        
        if (!semesterData[semester]) {
          semesterData[semester] = {};
        }
        
        // Process ratings array
        if (feedback.ratings && Array.isArray(feedback.ratings)) {
          // Group ratings by subcode first
          const ratingsBySubcode: any = {};
          
          feedback.ratings.forEach((rating: any) => {
            const subcode = rating.subcode || 'Unknown';
            
            if (!ratingsBySubcode[subcode]) {
              ratingsBySubcode[subcode] = {};
            }
            
            // Store rating by questionId (q1, q2, etc.)
            ratingsBySubcode[subcode][rating.questionId] = rating.rating;
          });
          
          // Now process each subject
          Object.keys(ratingsBySubcode).forEach(subcode => {
            if (!semesterData[semester][subcode]) {
              // Get subject and faculty info from facultyMap
              const facultyInfo = facultyMap[subcode] || { subject: 'Unknown', faculty: 'Unknown' };
              
              semesterData[semester][subcode] = {
                subject: facultyInfo.subject,
                faculty: facultyInfo.faculty,
                subcode: subcode,
                totalQ1: 0,
                totalQ2: 0,
                totalQ3: 0,
                totalQ4: 0,
                totalQ5: 0,
                totalQ6: 0,
                totalQ7: 0,
                totalQ8: 0,
                totalQ9: 0,
                totalQ10: 0,
                totalQ11: 0,
                count: 0
              };
            }
            
            const sub = semesterData[semester][subcode];
            const ratings = ratingsBySubcode[subcode];
            
            sub.totalQ1 += ratings.q1 || 0;
            sub.totalQ2 += ratings.q2 || 0;
            sub.totalQ3 += ratings.q3 || 0;
            sub.totalQ4 += ratings.q4 || 0;
            sub.totalQ5 += ratings.q5 || 0;
            sub.totalQ6 += ratings.q6 || 0;
            sub.totalQ7 += ratings.q7 || 0;
            sub.totalQ8 += ratings.q8 || 0;
            sub.totalQ9 += ratings.q9 || 0;
            sub.totalQ10 += ratings.q10 || 0;
            sub.totalQ11 += ratings.q11 || 0;
            sub.count++;
          });
        }
      });

      console.log('Semester data:', semesterData);

      // Generate HTML tables for each semester
      const semesterTables = Object.keys(semesterData).sort().map((semester) => {
        const subjects = Object.values(semesterData[semester]);
        
        console.log(`Semester ${semester} has ${subjects.length} subjects`);
        
        if (subjects.length === 0) return '';

        const rows = subjects.map((sub: any) => {
          const avgQ1 = (sub.totalQ1 / sub.count).toFixed(2);
          const avgQ2 = (sub.totalQ2 / sub.count).toFixed(2);
          const avgQ3 = (sub.totalQ3 / sub.count).toFixed(2);
          const avgQ4 = (sub.totalQ4 / sub.count).toFixed(2);
          const avgQ5 = (sub.totalQ5 / sub.count).toFixed(2);
          const avgQ6 = (sub.totalQ6 / sub.count).toFixed(2);
          const avgQ7 = (sub.totalQ7 / sub.count).toFixed(2);
          const avgQ8 = (sub.totalQ8 / sub.count).toFixed(2);
          const avgQ9 = (sub.totalQ9 / sub.count).toFixed(2);
          const avgQ10 = (sub.totalQ10 / sub.count).toFixed(2);
          const avgQ11 = (sub.totalQ11 / sub.count).toFixed(2);
          const overallAvg = ((parseFloat(avgQ1) + parseFloat(avgQ2) + parseFloat(avgQ3) + 
                              parseFloat(avgQ4) + parseFloat(avgQ5) + parseFloat(avgQ6) + 
                              parseFloat(avgQ7) + parseFloat(avgQ8) + parseFloat(avgQ9) + 
                              parseFloat(avgQ10) + parseFloat(avgQ11)) / 11).toFixed(2);
          
          const ratingClass = parseFloat(overallAvg) >= 4.5 ? 'rating-excellent' :
                             parseFloat(overallAvg) >= 4.0 ? 'rating-good' :
                             parseFloat(overallAvg) >= 3.5 ? 'rating-average' :
                             parseFloat(overallAvg) >= 3.0 ? 'rating-below' : 'rating-poor';
          
          return `
            <tr>
              <td>${sub.subcode}</td>
              <td><strong>${sub.subject}</strong></td>
              <td style="text-align: center;">${sub.count}</td>
              <td style="text-align: center;">${avgQ1}</td>
              <td style="text-align: center;">${avgQ2}</td>
              <td style="text-align: center;">${avgQ3}</td>
              <td style="text-align: center;">${avgQ4}</td>
              <td style="text-align: center;">${avgQ5}</td>
              <td style="text-align: center;">${avgQ6}</td>
              <td style="text-align: center;">${avgQ7}</td>
              <td style="text-align: center;">${avgQ8}</td>
              <td style="text-align: center;">${avgQ9}</td>
              <td style="text-align: center;">${avgQ10}</td>
              <td style="text-align: center;">${avgQ11}</td>
              <td style="text-align: center;"><span class="${ratingClass}">${overallAvg}</span></td>
            </tr>
          `;
        }).join('');

        return `
          <div class="semester-section">
            <div class="semester-title">${selectedBranch} - Semester ${semester}</div>
            <p class="semester-subtitle">Average ratings across all students</p>
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Subject</th>
                  <th style="text-align: center;">Responses</th>
                  <th style="text-align: center;">Q1</th>
                  <th style="text-align: center;">Q2</th>
                  <th style="text-align: center;">Q3</th>
                  <th style="text-align: center;">Q4</th>
                  <th style="text-align: center;">Q5</th>
                  <th style="text-align: center;">Q6</th>
                  <th style="text-align: center;">Q7</th>
                  <th style="text-align: center;">Q8</th>
                  <th style="text-align: center;">Q9</th>
                  <th style="text-align: center;">Q10</th>
                  <th style="text-align: center;">Q11</th>
                  <th style="text-align: center;">Overall Avg</th>
                </tr>
              </thead>
              <tbody>
                ${rows}
              </tbody>
            </table>
          </div>
        `;
      }).join('');

      // Add questions legend at the end
      const questionsLegend = `
        <div class="questions-section">
          <h2>Feedback Questions Reference</h2>
          <ol>
            <li><strong>Q1:</strong> How the Teacher covered entire Syllabus as prescribed by University/College/Board?</li>
            <li><strong>Q2:</strong> How the Teacher covered relevant topics beyond syllabus?</li>
            <li><strong>Q3:</strong> Effectiveness of Teacher in terms of Technical Content / Course Material</li>
            <li><strong>Q4:</strong> Effectiveness of Teacher in terms of Communication and Presentation Skills</li>
            <li><strong>Q5:</strong> Effectiveness of Teacher in terms of use of Technology</li>
            <li><strong>Q6:</strong> Pace on which contents were covered</li>
            <li><strong>Q7:</strong> Motivation and Inspiration for students to learn</li>
            <li><strong>Q8:</strong> Support for the development of Students skill in terms of Practical Demonstration</li>
            <li><strong>Q9:</strong> Support for the development of Students skill in terms of Hands on Training</li>
            <li><strong>Q10:</strong> Clarity of expectations of students</li>
            <li><strong>Q11:</strong> Willingness to offer help and advice to Students</li>
          </ol>
          <div class="rating-scale">
            <p><strong>Rating Scale:</strong> 1 = Poor, 2 = Below Average, 3 = Average, 4 = Good, 5 = Excellent</p>
          </div>
        </div>
      `;

      // Create HTML content for PDF
      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>Batch Feedback Report - All Semesters</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
              padding: 30px; 
              background: white;
              color: #1e293b;
            }
            .header { 
              text-align: center; 
              margin-bottom: 40px; 
              border-bottom: 4px solid #2563eb; 
              padding-bottom: 25px; 
            }
            .header h1 { 
              color: #1e40af; 
              margin-bottom: 10px; 
              font-size: 32px; 
              font-weight: 700;
            }
            .header .institute { 
              color: #475569; 
              font-size: 18px; 
              margin-bottom: 15px;
              font-weight: 500;
            }
            .header .info { 
              color: #64748b; 
              font-size: 14px; 
              margin: 8px 0;
            }
            .header .info strong { 
              color: #334155; 
            }
            
            .semester-section {
              margin-bottom: 50px;
              page-break-inside: avoid;
            }
            
            .semester-title {
              background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
              color: white;
              padding: 15px 20px;
              border-radius: 8px;
              margin-bottom: 10px;
              font-size: 20px;
              font-weight: 700;
            }
            
            .semester-subtitle {
              color: #64748b;
              font-size: 14px;
              margin-bottom: 20px;
              padding-left: 5px;
            }
            
            table { 
              width: 100%; 
              border-collapse: collapse; 
              margin-top: 15px; 
              box-shadow: 0 1px 3px rgba(0,0,0,0.1);
              border-radius: 8px;
              overflow: hidden;
            }
            
            thead {
              background: linear-gradient(135deg, #1e40af 0%, #2563eb 100%);
            }
            
            th { 
              color: white; 
              padding: 12px 10px; 
              text-align: left; 
              font-size: 11px; 
              font-weight: 600;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            
            th[style*="text-align: center"] {
              text-align: center !important;
            }
            
            tbody tr {
              border-bottom: 1px solid #e2e8f0;
            }
            
            tbody tr:nth-child(even) {
              background: #f8fafc;
            }
            
            tbody tr:hover {
              background: #f1f5f9;
            }
            
            td { 
              padding: 10px; 
              font-size: 11px;
              color: #334155;
            }
            
            td:first-child {
              font-weight: 600;
              color: #1e40af;
            }
            
            td strong {
              color: #1e293b;
            }
            
            .rating-excellent { 
              background: #10b981; 
              color: white; 
              padding: 6px 12px; 
              border-radius: 6px; 
              font-weight: 700;
              display: inline-block;
            }
            
            .rating-good { 
              background: #3b82f6; 
              color: white; 
              padding: 6px 12px; 
              border-radius: 6px; 
              font-weight: 700;
              display: inline-block;
            }
            
            .rating-average { 
              background: #f59e0b; 
              color: white; 
              padding: 6px 12px; 
              border-radius: 6px; 
              font-weight: 700;
              display: inline-block;
            }
            
            .rating-below { 
              background: #f97316; 
              color: white; 
              padding: 6px 12px; 
              border-radius: 6px; 
              font-weight: 700;
              display: inline-block;
            }
            
            .rating-poor { 
              background: #ef4444; 
              color: white; 
              padding: 6px 12px; 
              border-radius: 6px; 
              font-weight: 700;
              display: inline-block;
            }
            
            .questions-section {
              margin-top: 50px;
              padding: 25px;
              background: #f8fafc;
              border-radius: 12px;
              border: 2px solid #e2e8f0;
              page-break-before: always;
            }
            
            .questions-section h2 {
              color: #1e40af;
              margin-bottom: 25px;
              font-size: 24px;
              font-weight: 700;
              border-bottom: 3px solid #3b82f6;
              padding-bottom: 10px;
            }
            
            .questions-section ol {
              line-height: 2.2;
              color: #334155;
              padding-left: 25px;
            }
            
            .questions-section li {
              margin-bottom: 8px;
              font-size: 13px;
            }
            
            .questions-section li strong {
              color: #1e40af;
              font-weight: 700;
            }
            
            .rating-scale {
              margin-top: 25px;
              padding: 18px;
              background: white;
              border-left: 5px solid #3b82f6;
              border-radius: 8px;
              box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            }
            
            .rating-scale p {
              margin: 0;
              color: #475569;
              font-size: 13px;
              line-height: 1.6;
            }
            
            .rating-scale strong {
              color: #1e40af;
              font-weight: 700;
            }
            
            .footer { 
              margin-top: 50px; 
              padding-top: 25px; 
              border-top: 3px solid #e2e8f0; 
              text-align: center; 
              color: #64748b; 
              font-size: 12px;
            }
            
            @media print {
              body { padding: 20px; }
              .semester-section { page-break-inside: avoid; }
              .questions-section { page-break-before: always; }
              @page { margin: 1.5cm; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Batch Feedback Report - All Semesters</h1>
            <p class="institute">Government Institute of Electronics - Secunderabad</p>
            <p class="info"><strong>Branch:</strong> ${selectedBranch} | <strong>Batch:</strong> ${selectedBatch} | <strong>Total Records:</strong> ${allBatchFeedback.length}</p>
            <p class="info"><strong>Generated:</strong> ${new Date().toLocaleString()}</p>
          </div>

          ${semesterTables}

          ${questionsLegend}

          <div class="footer">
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

      setLoading(false);
    } catch (err) {
      console.error('Error downloading feedback:', err);
      alert('Failed to download feedback. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-gradient-to-br from-red-500 to-red-600 p-3 rounded-xl">
          <Trash2 size={32} className="text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Delete Feedback Data</h2>
          <p className="text-gray-600">Permanently remove feedback records by batch</p>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8">
        <div className="flex items-start gap-3">
          <AlertTriangle size={24} className="text-red-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-red-800 font-semibold mb-1">⚠️ Warning: Irreversible Action</h3>
            <p className="text-red-700 text-sm">
              Deleting feedback data is permanent and cannot be undone. All feedback records from the selected batch will be permanently removed from the database. Please proceed with caution.
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Branch *
          </label>
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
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
            Select Batch *
          </label>
          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="">Choose Batch</option>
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
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading feedback data...</p>
        </div>
      ) : !selectedBatch || !selectedBranch ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <Database size={48} className="mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600">Please select branch and batch to view feedback data</p>
        </div>
      ) : feedbackData.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <Users size={48} className="mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600">No feedback data found for {selectedBranch} - Batch {selectedBatch}</p>
        </div>
      ) : (
        <>
          {/* Summary */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <p className="text-sm text-green-600 mb-1">Selected Branch</p>
              <p className="text-2xl font-bold text-green-700">{selectedBranch}</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <p className="text-sm text-blue-600 mb-1">Selected Batch</p>
              <p className="text-2xl font-bold text-blue-700">{selectedBatch}</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <p className="text-sm text-red-600 mb-1">Total Feedback Records</p>
              <p className="text-2xl font-bold text-red-700">{feedbackData.length}</p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
              <p className="text-sm text-purple-600 mb-1">Unique Students</p>
              <p className="text-2xl font-bold text-purple-700">
                {new Set(feedbackData.map(f => f.pin)).size}
              </p>
            </div>
          </div>

          {/* Breakdown by Branch and Semester */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Feedback Breakdown</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Branch</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Semester</th>
                    <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">Feedback Count</th>
                    <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {groupedArray.map((group: any, index) => (
                    <tr key={index} className="border-t border-gray-200 hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-800 font-medium">{group.branch}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">Semester {group.semester}</td>
                      <td className="px-6 py-4 text-center text-sm text-gray-600 font-semibold">{group.count}</td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => setShowSemesterConfirmation({semester: group.semester, count: group.count})}
                          disabled={semesterDeleting === group.semester}
                          className="flex items-center gap-1 px-3 py-2 bg-red-500 text-white text-xs rounded-lg hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed mx-auto"
                        >
                          {semesterDeleting === group.semester ? (
                            <>
                              <div className="animate-spin rounded-full h-3 w-3 border-b border-white"></div>
                              Deleting...
                            </>
                          ) : (
                            <>
                              <Trash2 size={12} />
                              Delete Semester
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Action Buttons */}
          {!showConfirmation ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleDownloadAllSemesters}
                disabled={loading}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all shadow-lg font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    Downloading...
                  </>
                ) : (
                  <>
                    <Download size={24} />
                    Download All Semesters
                  </>
                )}
              </button>
              <button
                onClick={() => setShowConfirmation(true)}
                disabled={loading}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all shadow-lg font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Trash2 size={24} />
                Delete All Feedback from Batch {selectedBatch}
              </button>
            </div>
          ) : (
            <div className="bg-red-50 border-2 border-red-500 rounded-xl p-6">
              <div className="text-center mb-6">
                <AlertTriangle size={48} className="mx-auto mb-4 text-red-600" />
                <h3 className="text-2xl font-bold text-red-800 mb-2">Final Confirmation</h3>
                <p className="text-red-700 mb-4">
                  You are about to permanently delete <strong>{feedbackData.length} feedback records</strong> from batch <strong>{selectedBatch}</strong>.
                </p>
                <p className="text-red-600 text-sm font-semibold">
                  This action CANNOT be undone. Are you absolutely sure?
                </p>
              </div>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => setShowConfirmation(false)}
                  disabled={deleting}
                  className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-all font-semibold disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleBulkDelete}
                  disabled={deleting}
                  className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all font-semibold disabled:opacity-50"
                >
                  {deleting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 size={20} />
                      Yes, Delete Permanently
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Semester Confirmation Dialog */}
      {showSemesterConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
            <div className="text-center mb-6">
              <AlertTriangle size={48} className="mx-auto mb-4 text-red-600" />
              <h3 className="text-2xl font-bold text-red-800 mb-2">Delete Semester Feedback</h3>
              <p className="text-red-700 mb-4">
                You are about to permanently delete <strong>{showSemesterConfirmation.count} feedback records</strong> from <strong>{selectedBranch} - Semester {showSemesterConfirmation.semester}</strong>.
              </p>
              <p className="text-red-600 text-sm font-semibold">
                This action CANNOT be undone. Are you sure?
              </p>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setShowSemesterConfirmation(null)}
                disabled={semesterDeleting !== null}
                className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-all font-semibold disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handleSemesterDelete(showSemesterConfirmation.semester)}
                disabled={semesterDeleting !== null}
                className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all font-semibold disabled:opacity-50"
              >
                {semesterDeleting === showSemesterConfirmation.semester ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={20} />
                    Yes, Delete Semester
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
