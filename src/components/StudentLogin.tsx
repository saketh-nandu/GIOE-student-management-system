import { useState } from 'react';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { BRANCHES, SEMESTERS } from '../types';
import { StudentInfo } from '../types';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

interface StudentLoginProps {
  onContinue: (studentInfo: StudentInfo) => void;
}

export default function StudentLogin({ onContinue }: StudentLoginProps) {
  const [pin, setPin] = useState('');
  const [branch, setBranch] = useState('');
  const [semester, setSemester] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validatePIN = (pin: string) => {
    // Format: 23054-ai-027 (5 digits, 2-3 letters, 3 digits)
    const pinRegex = /^\d{5}-[a-zA-Z]{2,3}-\d{3}$/;
    return pinRegex.test(pin);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validatePIN(pin)) {
      setError('Invalid PIN format. Expected format: 23054-ai-027 (5 digits-branch-3 digits)');
      return;
    }

    if (!branch || !semester) {
      setError('Please select both branch and semester');
      return;
    }

    setLoading(true);

    try {
      // Check if student already submitted feedback
      const feedbackRef = collection(db, 'feedback');
      const q = query(
        feedbackRef, 
        where('pin', '==', pin),
        where('branch', '==', branch),
        where('semester', '==', semester)
      );
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        setError('Feedback already submitted for this PIN, branch, and semester');
        setLoading(false);
        return;
      }

      // Continue to feedback form
      onContinue({ pin, branch, semester });
    } catch (err) {
      console.error('Error validating PIN:', err);
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="flex items-center justify-center mb-8">
          <div className="bg-blue-600 p-4 rounded-full">
            <GraduationCap size={40} className="text-white" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Student Feedback Portal
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Enter your details to submit feedback
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              PIN Number
            </label>
            <input
              type="text"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="23054-ai-027"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            />
            <p className="text-xs text-gray-500 mt-1">Format: 23054-ai-027 (5 digits-branch-3 digits)</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Branch
            </label>
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            >
              <option value="">Select Branch</option>
              {BRANCHES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Semester
            </label>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            >
              <option value="">Select Semester</option>
              {SEMESTERS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Validating...' : 'Continue'}
            <ArrowRight size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}
