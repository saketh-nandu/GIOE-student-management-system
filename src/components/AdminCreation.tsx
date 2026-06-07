import { useState } from 'react';
import { UserPlus, Shield, ArrowLeft } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';

interface AdminCreationProps {
  onBack: () => void;
}

export default function AdminCreation({ onBack }: AdminCreationProps) {
  const [pin, setPin] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [branches, setBranches] = useState<string[]>([]);
  const [newBranch, setNewBranch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const validatePIN = (pin: string) => {
    return /^\d{5}-admin-\d{3}$/.test(pin.toLowerCase());
  };

  const addBranch = () => {
    if (newBranch.trim() && !branches.includes(newBranch.trim().toUpperCase())) {
      setBranches([...branches, newBranch.trim().toUpperCase()]);
      setNewBranch('');
    }
  };

  const removeBranch = (branch: string) => {
    setBranches(branches.filter(b => b !== branch));
  };

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validatePIN(pin)) {
      setError('Invalid PIN format. Expected: 00000-admin-001');
      return;
    }

    if (!name.trim()) {
      setError('Please enter admin name');
      return;
    }

    if (branches.length === 0) {
      setError('Please add at least one branch');
      return;
    }

    if (!password.trim() || password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const usersRef = collection(db, 'users');
      
      // Check if PIN already exists
      const q = query(usersRef, where('pin', '==', pin));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        setError('PIN already exists. Please use a different PIN.');
        setLoading(false);
        return;
      }

      // Create new admin
      const newAdmin = {
        pin,
        password,
        name,
        branches, // Array of branches this admin can access
        isAdmin: true,
        createdAt: new Date().toISOString(),
      };

      await addDoc(usersRef, newAdmin);

      setSuccess(`Admin created successfully! PIN: ${pin}`);
      
      // Reset form
      setPin('');
      setPassword('');
      setName('');
      setBranches([]);
    } catch (err) {
      console.error('Error creating admin:', err);
      setError('Failed to create admin. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 py-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all"
        >
          <ArrowLeft size={20} />
          Logout
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl">
              <UserPlus size={32} className="text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Developer Panel</h2>
              <p className="text-gray-600">Create branch-specific admin accounts</p>
            </div>
          </div>

          <form onSubmit={handleCreateAdmin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Admin PIN *
              </label>
              <input
                type="text"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="00000-admin-001"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
              <p className="text-xs text-gray-500 mt-1">Format: 5digits-admin-3digits</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Admin Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter admin name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password *
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password (min 6 characters)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Branches * (Admin will only see data from these branches)
              </label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newBranch}
                  onChange={(e) => setNewBranch(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addBranch())}
                  placeholder="e.g., EV-C21, EV-C24"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={addBranch}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all font-semibold"
                >
                  Add
                </button>
              </div>
              
              {branches.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {branches.map((branch) => (
                    <div
                      key={branch}
                      className="flex items-center gap-2 bg-purple-100 text-purple-700 px-3 py-2 rounded-lg"
                    >
                      <span className="font-semibold">{branch}</span>
                      <button
                        type="button"
                        onClick={() => removeBranch(branch)}
                        className="text-purple-900 hover:text-red-600 font-bold"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <p className="text-xs text-gray-500 mt-2">
                Example: For EV department, add EV-C21, EV-C24. Admin will only see feedback from students with PINs like xxxxx-ev-xxx
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                {success}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Creating Admin...
                </>
              ) : (
                <>
                  <Shield size={20} />
                  Create Admin Account
                </>
              )}
            </button>
          </form>

          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>ℹ️ How Branch Access Works:</strong>
            </p>
            <ul className="text-sm text-blue-700 mt-2 space-y-1 list-disc list-inside">
              <li>Admin will only see feedback from students whose PIN contains the branch code</li>
              <li>Example: EV-C21 admin sees students with PINs like 23054-ev-001</li>
              <li>Multiple branches can be assigned to one admin</li>
              <li>Super admin (AI-C21, AI-C24, ECE-C21, ECE-C24) sees all data</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
