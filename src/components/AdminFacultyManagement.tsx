import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X, BookOpen, Users } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';

interface AdminFacultyManagementProps {
  adminBranches: string[];
}

export default function AdminFacultyManagement({ adminBranches }: AdminFacultyManagementProps) {
  const [faculties, setFaculties] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filter, setFilter] = useState({ branch: '', semester: '' });

  const [formData, setFormData] = useState({
    branch: '',
    semester: '',
    subject: '',
    subcode: '',
    isActive: true
  });

  const SEMESTERS = ['1', '2', '3', '4', '5'];

  useEffect(() => {
    fetchFaculties();
  }, [filter]);

  const fetchFaculties = async () => {
    setLoading(true);
    try {
      const facultyRef = collection(db, 'faculty_subjects');
      const querySnapshot = await getDocs(facultyRef);
      
      let facultyData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // Filter by admin's allowed branches first
      facultyData = facultyData.filter(f => adminBranches.includes(f.branch));

      // Apply additional filters
      if (filter.branch) {
        facultyData = facultyData.filter(f => f.branch === filter.branch);
      }
      if (filter.semester) {
        facultyData = facultyData.filter(f => f.semester === filter.semester);
      }

      // Sort by branch, semester, subcode
      facultyData.sort((a, b) => {
        if (a.branch !== b.branch) return a.branch.localeCompare(b.branch);
        if (a.semester !== b.semester) return parseInt(a.semester) - parseInt(b.semester);
        return a.subcode.localeCompare(b.subcode);
      });

      setFaculties(facultyData);
    } catch (err) {
      console.error('Error fetching faculties:', err);
    }
    setLoading(false);
  };

  const handleAdd = async () => {
    if (!formData.branch || !formData.semester || !formData.subject || !formData.subcode) {
      alert('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'faculty_subjects'), {
        ...formData,
        faculty: '', // Empty faculty field
        isActive: formData.isActive ?? true
      });
      
      setShowAddForm(false);
      resetForm();
      await fetchFaculties();
      alert('Faculty added successfully!');
    } catch (err) {
      console.error('Error adding faculty:', err);
      alert('Failed to add faculty');
    }
    setLoading(false);
  };

  const handleEdit = async (id: string) => {
    setLoading(true);
    try {
      const facultyRef = doc(db, 'faculty_subjects', id);
      await updateDoc(facultyRef, formData);
      
      setEditingId(null);
      resetForm();
      await fetchFaculties();
      alert('Faculty updated successfully!');
    } catch (err) {
      console.error('Error updating faculty:', err);
      alert('Failed to update faculty');
    }
    setLoading(false);
  };

  const handleDelete = async (id: string, subcode: string) => {
    if (!confirm(`Are you sure you want to delete ${subcode}?`)) {
      return;
    }

    setLoading(true);
    try {
      await deleteDoc(doc(db, 'faculty_subjects', id));
      await fetchFaculties();
      alert('Faculty deleted successfully!');
    } catch (err) {
      console.error('Error deleting faculty:', err);
      alert('Failed to delete faculty');
    }
    setLoading(false);
  };

  const toggleActive = async (id: string, currentStatus: boolean) => {
    setLoading(true);
    try {
      const facultyRef = doc(db, 'faculty_subjects', id);
      await updateDoc(facultyRef, { isActive: !currentStatus });
      await fetchFaculties();
    } catch (err) {
      console.error('Error toggling status:', err);
      alert('Failed to update status');
    }
    setLoading(false);
  };

  const startEdit = (faculty: any) => {
    setEditingId(faculty.id);
    setFormData({
      branch: faculty.branch,
      semester: faculty.semester,
      subject: faculty.subject,
      subcode: faculty.subcode,
      isActive: faculty.isActive ?? true
    });
  };

  const resetForm = () => {
    setFormData({
      branch: '',
      semester: '',
      subject: '',
      subcode: '',
      isActive: true
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
            <BookOpen size={28} className="text-blue-600" />
            Subject Management
          </h2>
          <p className="text-gray-600 mt-1">Add, edit, or remove subjects</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all flex items-center gap-2"
        >
          <Plus size={20} />
          Add New Subject
        </button>
      </div>

      {/* Add/Edit Form */}
      {(showAddForm || editingId) && (
        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            {editingId ? 'Edit Subject' : 'Add New Subject'}
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Branch</label>
              <select
                value={formData.branch}
                onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Branch</option>
                {adminBranches.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Semester</label>
              <select
                value={formData.semester}
                onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Semester</option>
                {SEMESTERS.map(s => <option key={s} value={s}>Semester {s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subject Code</label>
              <input
                type="text"
                value={formData.subcode}
                onChange={(e) => setFormData({ ...formData, subcode: e.target.value.toUpperCase() })}
                placeholder="CS-301"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subject Name</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Data Structures"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center md:col-span-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Active (Show in feedback)</span>
              </label>
            </div>
          </div>
          <div className="flex gap-4 mt-4">
            <button
              onClick={() => editingId ? handleEdit(editingId) : handleAdd()}
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center gap-2"
            >
              <Save size={18} />
              {editingId ? 'Update' : 'Add'} Subject
            </button>
            <button
              onClick={() => {
                setShowAddForm(false);
                setEditingId(null);
                resetForm();
              }}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-all flex items-center gap-2"
            >
              <X size={18} />
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Branch</label>
          <select
            value={filter.branch}
            onChange={(e) => setFilter({ ...filter, branch: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Branches</option>
            {adminBranches.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Semester</label>
          <select
            value={filter.semester}
            onChange={(e) => setFilter({ ...filter, semester: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Semesters</option>
            {SEMESTERS.map(s => <option key={s} value={s}>Semester {s}</option>)}
          </select>
        </div>
      </div>

      {/* Faculty List */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      ) : faculties.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <Users size={48} className="mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600">No faculty found</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Branch</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Sem</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Code</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Subject</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Status</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {faculties.map((faculty) => (
                <tr key={faculty.id} className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-800">{faculty.branch}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{faculty.semester}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 font-mono">{faculty.subcode}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{faculty.subject}</td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => toggleActive(faculty.id, faculty.isActive ?? true)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        faculty.isActive !== false
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {faculty.isActive !== false ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => startEdit(faculty)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(faculty.id, faculty.subcode)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        title="Delete"
                      >
                        <Trash2 size={16} />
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
          <li>Only "Active" subjects will appear in student feedback forms</li>
          <li>Use "Inactive" status to temporarily disable subjects without deleting them</li>
          <li>Deleting a faculty will permanently remove it from the system</li>
          <li>Students can only see active subjects for their running semester</li>
        </ul>
      </div>
    </div>
  );
}
