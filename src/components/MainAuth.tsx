import { useState } from 'react';
import { GraduationCap, LogIn, UserPlus, Shield } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, addDoc } from 'firebase/firestore';

interface MainAuthProps {
  onAuthSuccess: (userData: any) => void;
  onDeveloperAccess?: () => void;
}

export default function MainAuth({ onAuthSuccess, onDeveloperAccess }: MainAuthProps) {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot' | 'security'>('login');
  const [pin, setPin] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [curriculum, setCurriculum] = useState('');
  const [semester, setSemester] = useState('');
  const [batch, setBatch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  
  // Security questions state
  const [securityQuestion1, setSecurityQuestion1] = useState('');
  const [securityAnswer1, setSecurityAnswer1] = useState('');
  const [securityQuestion2, setSecurityQuestion2] = useState('');
  const [securityAnswer2, setSecurityAnswer2] = useState('');
  
  // Forgot password state
  const [forgotPin, setForgotPin] = useState('');
  const [userSecurityData, setUserSecurityData] = useState<any>(null);
  const [answer1, setAnswer1] = useState('');
  const [answer2, setAnswer2] = useState('');
  const [recoveredPassword, setRecoveredPassword] = useState('');

  const CURRICULUMS = ['C21', 'C24'];
  
  // Generate batch years from 2021 to present
  const generateBatches = () => {
    const currentYear = new Date().getFullYear();
    const batches = [];
    for (let year = 2021; year <= currentYear; year++) {
      batches.push(`${year}-${(year + 3).toString().slice(-2)}`);
    }
    return batches.reverse(); // Most recent first
  };
  
  const BATCHES = generateBatches();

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

  const validatePIN = (pin: string) => {
    // Allow admin PIN format: 00000-admin-001
    if (pin.toLowerCase().includes('admin')) {
      return /^\d{5}-admin-\d{3}$/.test(pin.toLowerCase());
    }
    // Regular student PIN format: 23054-ai-027
    const pinRegex = /^\d{5}-[a-zA-Z]{2,3}-\d{3}$/;
    return pinRegex.test(pin);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validatePIN(pin)) {
      setError('⚠️ Invalid PIN format. Expected format: 23054-ai-027');
      return;
    }

    if (!password.trim()) {
      setError('⚠️ Please enter your password to continue.');
      return;
    }

    setLoading(true);

    try {
      // Check for SYE meme panel access
      if (pin === '00000-sye-001' && password === '272833') {
        if (onDeveloperAccess) {
          onDeveloperAccess();
        }
        return;
      }

      // Check for developer panel access (admin creation)
      if (pin === '00000-dev-001' && password === 'dev@gioe2025') {
        // Navigate to developer admin creation panel
        const devUser = {
          pin: pin,
          name: 'Developer',
          isDeveloper: true,
          isAdmin: false,
        };
        onAuthSuccess(devUser);
        return;
      }

      // Check for admin login
      if (pin.toLowerCase().includes('admin')) {
        const usersRef = collection(db, 'users');
        const q = query(usersRef, where('pin', '==', pin));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const userDoc = querySnapshot.docs[0];
          const userData = userDoc.data();
          
          // Verify password
          if (userData.password !== password) {
            setError('⚠️ Incorrect password. Please check your password and try again.');
            setLoading(false);
            return;
          }

          onAuthSuccess({
            id: userDoc.id,
            ...userData
          });
          return;
        } else {
          setError('⚠️ Admin PIN not found. Please check your admin PIN.');
          setLoading(false);
          return;
        }
      }

      // Regular user login
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('pin', '==', pin));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        setError('⚠️ PIN not found. Please check your PIN or sign up for a new account.');
        setLoading(false);
        return;
      }

      const userDoc = querySnapshot.docs[0];
      const userData = userDoc.data();

      // Verify password
      if (userData.password !== password) {
        setError('⚠️ Incorrect password. Please check your password and try again.');
        setLoading(false);
        return;
      }

      onAuthSuccess({
        id: userDoc.id,
        ...userData
      });
    } catch (err) {
      console.error('Login error:', err);
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validatePIN(pin)) {
      setError('Invalid PIN format. Expected: 23054-ai-027');
      return;
    }

    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }

    if (!curriculum) {
      setError('Please select curriculum');
      return;
    }

    if (!semester) {
      setError('Please select semester');
      return;
    }

    if (!batch) {
      setError('Please select batch');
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
        setError('⚠️ Account already exists with this PIN number. Please use a different PIN or login with existing account.');
        setLoading(false);
        return;
      }

      // Extract branch from PIN (e.g., "23054-ai-027" -> "AI")
      const branchMatch = pin.match(/-([a-zA-Z]{2,3})-/);
      let branch = branchMatch ? branchMatch[1].toUpperCase() : '';
      
      // Map branch codes to full names for database consistency
      const branchMapping: { [key: string]: string } = {
        'AI': 'AI',
        'EC': 'ECE',
        'EV': 'EV'
      };
      
      branch = branchMapping[branch] || branch;

      // Create new user
      const newUser = {
        pin,
        password,
        name,
        curriculum,
        batch,
        branch: `${branch}-${curriculum}`,
        runningSemester: semester,
        isAdmin: false,
        createdAt: new Date().toISOString(),
        securityQuestion1,
        securityAnswer1: securityAnswer1.toLowerCase().trim(),
        securityQuestion2,
        securityAnswer2: securityAnswer2.toLowerCase().trim(),
      };

      const docRef = await addDoc(usersRef, newUser);

      onAuthSuccess({
        id: docRef.id,
        ...newUser
      });
    } catch (err) {
      console.error('Signup error:', err);
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validatePIN(forgotPin)) {
      setError('Invalid PIN format. Expected: 23054-ai-027');
      return;
    }

    setLoading(true);

    try {
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('pin', '==', forgotPin));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        setError('PIN not found. Please check your PIN or sign up.');
        setLoading(false);
        return;
      }

      const userDoc = querySnapshot.docs[0];
      const userData = userDoc.data();

      if (!userData.securityQuestion1 || !userData.securityQuestion2) {
        setError('Security questions not set for this account. Please contact admin.');
        setLoading(false);
        return;
      }

      setUserSecurityData(userData);
      setMode('security');
      setLoading(false);
    } catch (err) {
      console.error('Forgot password error:', err);
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  const handleSecurityQuestions = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!answer1.trim() || !answer2.trim()) {
      setError('Please answer both security questions');
      return;
    }

    const userAnswer1 = answer1.toLowerCase().trim();
    const userAnswer2 = answer2.toLowerCase().trim();

    if (userAnswer1 === userSecurityData.securityAnswer1 && userAnswer2 === userSecurityData.securityAnswer2) {
      setRecoveredPassword(userSecurityData.password);
      setSuccess('Security questions verified! Your password is displayed below.');
    } else {
      setError('Incorrect answers. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-slate-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="flex items-center justify-center mb-6">
          <img 
            src="/gioe.png" 
            alt="GIOES Logo" 
            className="w-32 h-32 object-contain"
          />
        </div>

        <h1 className="text-2xl font-bold text-center text-gray-800 mb-1">
          Government Institute of Electronics
        </h1>
        <p className="text-center text-sm text-gray-600 mb-4">
          Secunderabad - Feedback Management System
        </p>
        <p className="text-center text-gray-600 mb-8">
          {mode === 'login' && 'Login to continue'}
          {mode === 'signup' && 'Create your account'}
          {mode === 'forgot' && 'Recover your password'}
          {mode === 'security' && 'Answer security questions'}
        </p>

        {/* Toggle Buttons - Only show for login/signup modes */}
        {(mode === 'login' || mode === 'signup') && (
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => {
                setMode('login');
                setError('');
                setSuccess('');
              }}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                mode === 'login'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <LogIn size={18} className="inline mr-2" />
              Login
            </button>
            <button
              onClick={() => {
                setMode('signup');
                setError('');
                setSuccess('');
              }}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                mode === 'signup'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <UserPlus size={18} className="inline mr-2" />
              Sign Up
            </button>
          </div>
        )}

        {/* Login Form */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                PIN Number
              </label>
              <input
                type="text"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="23054-ai-027"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <p className="text-xs text-gray-500 mt-1">Format: 5digits-branch-3digits</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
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
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {loading ? 'Please wait...' : 'Login'}
          </button>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => {
                setMode('forgot');
                setError('');
                setSuccess('');
              }}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Forgot Password?
            </button>
          </div>
        </form>
        )}

        {/* Signup Form */}
        {mode === 'signup' && (
          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                PIN Number
              </label>
              <input
                type="text"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="23054-ai-027"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <p className="text-xs text-gray-500 mt-1">Format: 5digits-branch-3digits</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password (min 6 characters)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Curriculum
              </label>
              <select
                value={curriculum}
                onChange={(e) => setCurriculum(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Select Curriculum</option>
                {CURRICULUMS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">Your batch curriculum (C21 or C24)</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Semester
              </label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Select Semester</option>
                {['1', '2', '3', '4', '5'].map((s) => (
                  <option key={s} value={s}>Semester {s}</option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">Your current running semester</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Batch
              </label>
              <select
                value={batch}
                onChange={(e) => setBatch(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Select Batch</option>
                {BATCHES.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">Your admission batch year</p>
            </div>

            {/* Security Questions Section */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4">
              <h3 className="text-sm font-semibold text-yellow-800 mb-3">Security Questions (For Password Recovery)</h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Security Question 1
                  </label>
                  <select
                    value={securityQuestion1}
                    onChange={(e) => setSecurityQuestion1(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    required
                  />
                </div>
              </div>
              <p className="text-xs text-yellow-700 mt-2">These questions will help you recover your password if you forget it.</p>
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
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              {loading ? 'Please wait...' : 'Sign Up & Continue'}
            </button>
          </form>
        )}

        {/* Forgot Password Form */}
        {mode === 'forgot' && (
          <form onSubmit={handleForgotPassword} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                PIN Number
              </label>
              <input
                type="text"
                value={forgotPin}
                onChange={(e) => setForgotPin(e.target.value)}
                placeholder="23054-ai-027"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <p className="text-xs text-gray-500 mt-1">Enter your PIN to recover password</p>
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
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              {loading ? 'Please wait...' : 'Continue'}
            </button>

            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                  setSuccess('');
                }}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Back to Login
              </button>
            </div>
          </form>
        )}

        {/* Security Questions Form */}
        {mode === 'security' && userSecurityData && (
          <form onSubmit={handleSecurityQuestions} className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-blue-800">
                <strong>PIN:</strong> {userSecurityData.pin}<br/>
                <strong>Name:</strong> {userSecurityData.name}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Question 1: {userSecurityData.securityQuestion1}
              </label>
              <input
                type="text"
                value={answer1}
                onChange={(e) => setAnswer1(e.target.value)}
                placeholder="Enter your answer"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Question 2: {userSecurityData.securityQuestion2}
              </label>
              <input
                type="text"
                value={answer2}
                onChange={(e) => setAnswer2(e.target.value)}
                placeholder="Enter your answer"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {recoveredPassword && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-green-800 mb-2">
                  <strong>Your Password:</strong>
                </p>
                <div className="bg-white border border-green-300 rounded px-3 py-2 font-mono text-lg text-center">
                  {recoveredPassword}
                </div>
                <p className="text-xs text-green-700 mt-2">
                  Please save this password and use it to login.
                </p>
              </div>
            )}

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
              disabled={loading || recoveredPassword}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              {recoveredPassword ? 'Password Recovered' : 'Verify Answers'}
            </button>

            <div className="mt-4 text-center space-x-4">
              <button
                type="button"
                onClick={() => {
                  setMode('forgot');
                  setUserSecurityData(null);
                  setAnswer1('');
                  setAnswer2('');
                  setRecoveredPassword('');
                  setError('');
                  setSuccess('');
                }}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Back
              </button>
              {recoveredPassword && (
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setUserSecurityData(null);
                    setAnswer1('');
                    setAnswer2('');
                    setRecoveredPassword('');
                    setError('');
                    setSuccess('');
                  }}
                  className="text-green-600 hover:text-green-800 text-sm font-medium"
                >
                  Go to Login
                </button>
              )}
            </div>
          </form>
        )}

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            <Shield size={12} className="inline mr-1" />
            Secure authentication with Firebase
          </p>
        </div>
      </div>
    </div>
  );
}
