import { useState, useEffect } from 'react';
import { Calendar, Users, ArrowRight, ArrowLeft, RefreshCw } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, getDocs, doc, updateDoc, query, where } from 'firebase/firestore';

interface AdminSemesterManagementProps {
  adminBranches: string[];
}

export default function AdminSemesterManagement({ adminBranches }: AdminSemesterManagementProps) {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState<string | null>(null);
  const [filter, setFilter] = useState({ branch: '', batch: '', semester: '' });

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
    fetchStudents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      if (!adminBranches || adminBranches.length === 0) {
        setStudents([]);
        setLoading(false);
        return;
      }

      const usersRef = collection(db, 'users');
      let q = query(usersRef, where('isAdmin', '==', false));

      const querySnapshot = await getDocs(q);
      
      let studentData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // Filter by admin's allowed branches first
      studentData = studentData.filter(s => adminBranches.includes(s.branch));

      // Apply additional filters
      if (filter.branch) {
        studentData = studentData.filter(s => s.branch === filter.branch);
      }
      if (filter.batch) {
        studentData = studentData.filter(s => s.batch === filter.batch);
      }
      if (filter.semester) {
        studentData = studentData.filter(s => s.runningSemester === filter.semester);
      }

      // Sort by running semester and name
      studentData.sort((a, b) => {
        if (a.runningSemester !== b.runningSemester) {
          return parseInt(a.runningSemester) - parseInt(b.runningSemester);
        }
        return a.name.localeCompare(b.name);
      });

      setStudents(studentData);
    } catch (err) {
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateSemester = async (studentId: string, currentSemester: string, action: 'promote' | 'degrade') => {
    const newSemester = action === 'promote' 
      ? (parseInt(currentSemester) + 1).toString()
      : (parseInt(currentSemester) - 1).toString();
    
    if (action === 'promote' && parseInt(newSemester) > 5) {
      alert('Student is already in final semester (5)');
      return;
    }

    if (action === 'degrade' && parseInt(newSemester) < 1) {
      alert('Student is already in first semester (1)');
      return;
    }

    setUpdating(studentId);
    try {
      const userRef = doc(db, 'users', studentId);
      await updateDoc(userRef, {
        runningSemester: newSemester
      });

      // Update local state
      setStudents(students.map(s => 
        s.id === studentId ? { ...s, runningSemester: newSemester } : s
      ));
    } catch (err) {
      console.error('Error updating semester:', err);
      alert('Failed to update semester');
    }
    setUpdating(null);
  };

  const updateAllSemesters = async (action: 'promote' | 'degrade') => {
    const actionText = action === 'promote' ? 'promote' : 'degrade';
    const directionText = action === 'promote' ? 'next' : 'previous';
    
    if (!confirm(`Are you sure you want to ${actionText} ALL students to the ${directionText} semester?`)) {
      return;
    }

    setLoading(true);
    try {
      const eligibleStudents = action === 'promote' 
        ? students.filter(s => parseInt(s.runningSemester) < 5)
        : students.filter(s => parseInt(s.runningSemester) > 1);

      if (eligibleStudents.length === 0) {
        alert(`No students eligible for ${actionText}ion`);
        setLoading(false);
        return;
      }

      const updates = eligibleStudents.map(async (student) => {
        const newSemester = action === 'promote' 
          ? (parseInt(student.runningSemester) + 1).toString()
          : (parseInt(student.runningSemester) - 1).toString();
        const userRef = doc(db, 'users', student.id);
        await updateDoc(userRef, { runningSemester: newSemester });
      });

      await Promise.all(updates);
      await fetchStudents();
      alert(`${eligibleStudents.length} students ${action === 'promote' ? 'promoted' : 'degraded'} to ${directionText} semester!`);
    } catch (err) {
      console.error('Error updating all semesters:', err);
      alert('Failed to update semesters');
    }
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
            <Calendar size={28} className="text-blue-600" />
            Semester Management
          </h2>
          <p className="text-gray-600 mt-1">Manage student running semesters</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => updateAllSemesters('degrade')}
            disabled={loading || students.length === 0 || students.filter(s => parseInt(s.runningSemester) > 1).length === 0}
            className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-all disabled:opacity-50 flex items-center gap-2"
            title="Move all eligible students to previous semester"
          >
            <ArrowLeft size={20} />
            Degrade All Students
          </button>
          <button
            onClick={() => updateAllSemesters('promote')}
            disabled={loading || students.length === 0 || students.filter(s => parseInt(s.runningSemester) < 5).length === 0}
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all disabled:opacity-50 flex items-center gap-2"
            title="Move all eligible students to next semester"
          >
            <RefreshCw size={20} />
            Promote All Students
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Branch
          </label>
          <select
            value={filter.branch}
            onChange={(e) => setFilter({ ...filter, branch: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Branches</option>
            {adminBranches.map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Batch
          </label>
          <select
            value={filter.batch}
            onChange={(e) => setFilter({ ...filter, batch: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Batches</option>
            {BATCHES.map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Semester
          </label>
          <select
            value={filter.semester}
            onChange={(e) => setFilter({ ...filter, semester: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Semesters</option>
            {['1', '2', '3', '4', '5'].map(s => (
              <option key={s} value={s}>Semester {s}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading students...</p>
        </div>
      ) : students.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <Users size={48} className="mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600">No students found</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">PIN</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Branch</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Batch</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">Current Semester</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-800 font-mono">{student.pin}</td>
                  <td className="px-6 py-4 text-sm text-gray-800">{student.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{student.branch}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{student.batch}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                      Semester {student.runningSemester}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      {/* Degrade Button */}
                      <button
                        onClick={() => updateSemester(student.id, student.runningSemester, 'degrade')}
                        disabled={updating === student.id || parseInt(student.runningSemester) <= 1}
                        className="bg-orange-600 text-white px-3 py-2 rounded-lg text-sm font-semibold hover:bg-orange-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1"
                        title={parseInt(student.runningSemester) <= 1 ? 'Already in first semester' : 'Move to previous semester'}
                      >
                        {updating === student.id ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        ) : (
                          <>
                            <ArrowLeft size={14} />
                            Degrade
                          </>
                        )}
                      </button>

                      {/* Promote Button */}
                      <button
                        onClick={() => updateSemester(student.id, student.runningSemester, 'promote')}
                        disabled={updating === student.id || parseInt(student.runningSemester) >= 5}
                        className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1"
                        title={parseInt(student.runningSemester) >= 5 ? 'Already in final semester' : 'Move to next semester'}
                      >
                        {updating === student.id ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        ) : (
                          <>
                            Promote
                            <ArrowRight size={14} />
                          </>
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-6 text-sm text-gray-600 bg-blue-50 p-4 rounded-lg">
        <p className="font-semibold mb-2">ℹ️ Information:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>Students can only submit feedback for their current running semester</li>
          <li>Use <span className="font-semibold text-blue-700">"Promote"</span> to move individual students to the next semester</li>
          <li>Use <span className="font-semibold text-orange-700">"Degrade"</span> to move individual students to the previous semester</li>
          <li>Use <span className="font-semibold text-green-700">"Promote All Students"</span> to move all eligible students to the next semester at once</li>
          <li>Use <span className="font-semibold text-orange-700">"Degrade All Students"</span> to move all eligible students to the previous semester at once</li>
          <li>Students in Semester 5 cannot be promoted further</li>
          <li>Students in Semester 1 cannot be degraded further</li>
          <li>Bulk operations only affect eligible students (buttons are disabled when no students are eligible)</li>
        </ul>
      </div>
    </div>
  );
}
