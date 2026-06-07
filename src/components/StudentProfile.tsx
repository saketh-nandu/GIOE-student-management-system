import { useState } from 'react';
import { User, BookOpen, Calendar, ArrowLeft, Save, Trash2, AlertTriangle, Shield, Lock } from 'lucide-react';
import { db } from '../lib/firebase';
import { doc, updateDoc, deleteDoc, collection, query, where, getDocs } from 'firebase/firestore';

interface StudentProfileProps {
  userData: any;
  onBack: () => void;
  onUpdate: (updatedData: any) => void;
}

export default function StudentProfile({ userData, onBack, onUpdate }: StudentProfileProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(userData.name);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  // Security questions state
  const [editingSecurity, setEditingSecurity] = useState(false);
  const [securityQuestion1, setSecurityQuestion1] = useState(userData.securityQuestion1 || '');
  const [securityAnswer1, setSecurityAnswer1] = useState('');
  const [securityQuestion2, setSecurityQuestion2] = useState(userData.securityQuestion2 || '');
  const [securityAnswer2, setSecurityAnswer2] = useState('');

  const SECURITY_QUESTIONS = [
    "What is your mother's maiden name?",
    "What was the name of your first pet?",
    "In which city were you born?",
    "What is your favorite movie?",
    "What was the name of your elementary school?",
    "What is your favorite food?",
    "What was your childhood nickname?",
    "What is the name of your best friend?",
    "What was your first car model?",
    "What is your favorite color?"
  ];

  const handleSave = async () => {
    if (!name.trim()) {
      setError('Name cannot be empty');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const userRef = doc(db, 'users', userData.id);
      await updateDoc(userRef, {
        name: name.trim()
      });

      const updatedData = { ...userData, name: name.trim() };
      onUpdate(updatedData);
      setSuccess('Profile updated successfully!');
      setEditing(false);
    } catch (err) {
      console.error('Error updating profile:', err);
      setError('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    setLoading(true);
    setError('');

    try {
      // Delete user account
      const userRef = doc(db, 'users', userData.id);
      await deleteDoc(userRef);

      // Delete all feedback submitted by this user
      const feedbackRef = collection(db, 'feedback');
      const q = query(feedbackRef, where('pin', '==', userData.pin));
      const feedbackSnapshot = await getDocs(q);
      
      const deletePromises = feedbackSnapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(deletePromises);

      // Logout and redirect
      localStorage.removeItem('userData');
      alert('Account deleted successfully!');
      window.location.href = '/';
    } catch (err) {
      console.error('Error deleting account:', err);
      setError('Failed to delete account. Please try again.');
      setLoading(false);
    }
  };

  const handleSaveSecurityQuestions = async () => {
    if (!securityQuestion1 || !securityAnswer1 || !securityQuestion2 || !securityAnswer2) {
      setError('Please fill in both security questions and answers');
      return;
    }

    if (securityQuestion1 === securityQuestion2) {
      setError('Please select different questions');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const userRef = doc(db, 'users', userData.id);
      await updateDoc(userRef, {
        securityQuestion1,
        securityAnswer1: securityAnswer1.toLowerCase().trim(),
        securityQuestion2,
        securityAnswer2: securityAnswer2.toLowerCase().trim(),
      });

      const updatedData = { 
        ...userData, 
        securityQuestion1,
        securityAnswer1: securityAnswer1.toLowerCase().trim(),
        securityQuestion2,
        securityAnswer2: securityAnswer2.toLowerCase().trim(),
      };
      onUpdate(updatedData);
      setSuccess('Security questions updated successfully!');
      setEditingSecurity(false);
      setSecurityAnswer1('');
      setSecurityAnswer2('');
    } catch (err) {
      console.error('Error updating security questions:', err);
      setError('Failed to update security questions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-4 py-8">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-all shadow-sm"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 p-4 rounded-full">
                <User size={32} className="text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
                <p className="text-gray-600">Student Information</p>
              </div>
            </div>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
              >
                Edit Profile
              </button>
            )}
          </div>

          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
              {success}
            </div>
          )}

          <div className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              {editing ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-800 font-medium">
                  {userData.name}
                </div>
              )}
            </div>

            {/* PIN */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                PIN Number
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-800 font-mono">
                {userData.pin}
              </div>
            </div>

            {/* Curriculum */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <BookOpen size={18} />
                Curriculum
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-800 font-medium">
                {userData.curriculum}
              </div>
            </div>

            {/* Branch */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Branch
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-800 font-medium">
                {userData.branch}
              </div>
            </div>

            {/* Running Semester */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Calendar size={18} />
                Current Running Semester
              </label>
              <div className="px-4 py-3 bg-blue-50 border-2 border-blue-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-blue-600">
                    Semester {userData.runningSemester}
                  </span>
                  <span className="text-sm text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                    Active
                  </span>
                </div>
                <p className="text-xs text-gray-600 mt-2">
                  You can only submit feedback for your current running semester
                </p>
              </div>
            </div>

            {/* Account Info */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Account Created
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-600 text-sm">
                {new Date(userData.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>

            {/* Security Questions Section */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-yellow-100 p-3 rounded-full">
                      <Shield size={24} className="text-yellow-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-yellow-800">
                        Security Questions
                      </h3>
                      <p className="text-sm text-yellow-700">
                        {userData.securityQuestion1 ? 'Manage your password recovery questions' : 'Set up security questions for password recovery'}
                      </p>
                    </div>
                  </div>
                  {!editingSecurity && (
                    <button
                      onClick={() => setEditingSecurity(true)}
                      className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-all flex items-center gap-2"
                    >
                      <Lock size={16} />
                      {userData.securityQuestion1 ? 'Update' : 'Set Up'}
                    </button>
                  )}
                </div>

                {!userData.securityQuestion1 && !editingSecurity && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-sm text-red-700">
                      <strong>⚠️ Important:</strong> You haven't set up security questions yet. 
                      These are required for password recovery if you forget your password.
                    </p>
                  </div>
                )}

                {userData.securityQuestion1 && !editingSecurity && (
                  <div className="space-y-3">
                    <div className="bg-white border border-yellow-200 rounded-lg p-4">
                      <p className="text-sm font-medium text-gray-700 mb-1">Question 1:</p>
                      <p className="text-sm text-gray-600">{userData.securityQuestion1}</p>
                    </div>
                    <div className="bg-white border border-yellow-200 rounded-lg p-4">
                      <p className="text-sm font-medium text-gray-700 mb-1">Question 2:</p>
                      <p className="text-sm text-gray-600">{userData.securityQuestion2}</p>
                    </div>
                    <p className="text-xs text-yellow-700">
                      ✅ Security questions are set up. You can use these to recover your password if needed.
                    </p>
                  </div>
                )}

                {editingSecurity && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Security Question 1
                      </label>
                      <select
                        value={securityQuestion1}
                        onChange={(e) => setSecurityQuestion1(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                        required
                      >
                        <option value="">Select a question</option>
                        {SECURITY_QUESTIONS.map((q, index) => (
                          <option key={index} value={q}>{q}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Answer 1
                      </label>
                      <input
                        type="text"
                        value={securityAnswer1}
                        onChange={(e) => setSecurityAnswer1(e.target.value)}
                        placeholder="Enter your answer"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Security Question 2
                      </label>
                      <select
                        value={securityQuestion2}
                        onChange={(e) => setSecurityQuestion2(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                        required
                      >
                        <option value="">Select a different question</option>
                        {SECURITY_QUESTIONS.filter(q => q !== securityQuestion1).map((q, index) => (
                          <option key={index} value={q}>{q}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Answer 2
                      </label>
                      <input
                        type="text"
                        value={securityAnswer2}
                        onChange={(e) => setSecurityAnswer2(e.target.value)}
                        placeholder="Enter your answer"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                        required
                      />
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={handleSaveSecurityQuestions}
                        disabled={loading}
                        className="bg-yellow-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-yellow-700 transition-all disabled:opacity-50 flex items-center gap-2"
                      >
                        <Save size={16} />
                        {loading ? 'Saving...' : 'Save Questions'}
                      </button>
                      <button
                        onClick={() => {
                          setEditingSecurity(false);
                          setSecurityQuestion1(userData.securityQuestion1 || '');
                          setSecurityQuestion2(userData.securityQuestion2 || '');
                          setSecurityAnswer1('');
                          setSecurityAnswer2('');
                          setError('');
                        }}
                        className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                      >
                        Cancel
                      </button>
                    </div>

                    <p className="text-xs text-yellow-700">
                      💡 Choose questions you'll remember the answers to. Answers are case-insensitive.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {editing && (
              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Save size={20} />
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  onClick={() => {
                    setEditing(false);
                    setName(userData.name);
                    setError('');
                  }}
                  className="px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
              </div>
            )}

            {/* Delete Account Section - Only for Final Semester */}
            {parseInt(userData.runningSemester) >= 5 && (
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-red-100 p-3 rounded-full">
                      <AlertTriangle size={24} className="text-red-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-red-800 mb-2">
                        Delete Account
                      </h3>
                      <p className="text-sm text-red-700 mb-4">
                        You are in the final semester. If you have completed your program, you can delete your account. 
                        This action is permanent and will remove all your data including feedback submissions.
                      </p>
                      
                      {!showDeleteConfirm ? (
                        <button
                          onClick={() => setShowDeleteConfirm(true)}
                          className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition-all flex items-center gap-2"
                        >
                          <Trash2 size={18} />
                          Delete My Account
                        </button>
                      ) : (
                        <div className="space-y-3">
                          <p className="text-sm font-bold text-red-800">
                            Are you absolutely sure? This cannot be undone!
                          </p>
                          <div className="flex gap-3">
                            <button
                              onClick={handleDeleteAccount}
                              disabled={loading}
                              className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition-all disabled:opacity-50"
                            >
                              {loading ? 'Deleting...' : 'Yes, Delete Forever'}
                            </button>
                            <button
                              onClick={() => setShowDeleteConfirm(false)}
                              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
