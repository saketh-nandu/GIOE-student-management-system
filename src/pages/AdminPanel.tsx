import { useState } from 'react';
import AdminDashboard from '../components/AdminDashboard';
import AdminSemesterManagement from '../components/AdminSemesterManagement';
import AdminFacultyManagement from '../components/AdminFacultyManagement';
import OverallPerformance from '../components/OverallPerformance';
import AdminDeleteData from '../components/AdminDeleteData';
import AcademicYearReport from '../components/AcademicYearReport';
import { Calendar, BarChart3, BookOpen, TrendingUp, Trash2, FileBarChart } from 'lucide-react';

interface AdminPanelProps {
  userData: any;
  onLogout: () => void;
}

export default function AdminPanel({ userData, onLogout }: AdminPanelProps) {
  const [tab, setTab] = useState<'feedback' | 'semester' | 'faculty' | 'performance' | 'delete' | 'academic'>('feedback');
  
  // Get admin's allowed branches - default to super admin branches if not specified
  const adminBranches = (userData?.branches && userData.branches.length > 0) 
    ? userData.branches 
    : ['AI-C21', 'AI-C24', 'ECE-C21', 'ECE-C24'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8 overflow-x-auto">
          <button
            onClick={() => setTab('performance')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
              tab === 'performance'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <TrendingUp size={20} />
            Overall Performance
          </button>
          <button
            onClick={() => setTab('feedback')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
              tab === 'feedback'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <BarChart3 size={20} />
            Feedback & Analytics
          </button>
          <button
            onClick={() => setTab('faculty')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
              tab === 'faculty'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <BookOpen size={20} />
            Subject Management
          </button>
          <button
            onClick={() => setTab('semester')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
              tab === 'semester'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Calendar size={20} />
            Semester Management
          </button>
          <button
            onClick={() => setTab('academic')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
              tab === 'academic'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <FileBarChart size={20} />
            Academic Year Report
          </button>
          <button
            onClick={() => setTab('delete')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
              tab === 'delete'
                ? 'bg-red-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Trash2 size={20} />
            Delete Data
          </button>
        </div>

        {/* Content */}
        {tab === 'performance' && <OverallPerformance adminBranches={adminBranches} onBack={() => setTab('feedback')} />}
        {tab === 'feedback' && <AdminDashboard adminBranches={adminBranches} onLogout={onLogout} />}
        {tab === 'faculty' && <AdminFacultyManagement adminBranches={adminBranches} />}
        {tab === 'semester' && <AdminSemesterManagement adminBranches={adminBranches} />}
        {tab === 'academic' && <AcademicYearReport adminBranches={adminBranches} />}
        {tab === 'delete' && <AdminDeleteData adminBranches={adminBranches} />}
      </div>
    </div>
  );
}
