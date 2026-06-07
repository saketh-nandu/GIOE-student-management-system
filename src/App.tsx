import { useState, useEffect } from 'react';
import { GraduationCap, Shield, User, LogOut, History } from 'lucide-react';
import MainAuth from './components/MainAuth';
import StudentFeedback from './pages/StudentFeedback';
import AdminPanel from './pages/AdminPanel';
import StudentProfile from './components/StudentProfile';
import FeedbackHistory from './components/FeedbackHistory';
import DeveloperPanel from './components/DeveloperPanel';
import AdminCreation from './components/AdminCreation';
// import { useRealtimeUserData } from './hooks/useRealtimeUserData';

type View = 'auth' | 'home' | 'student' | 'admin' | 'profile' | 'history' | 'developer' | 'devadmin';

function App() {
  const [view, setView] = useState<View>('auth');
  const [userData, setUserData] = useState<any>(null);
  const [feedbackKey, setFeedbackKey] = useState(0);

  // Simple real-time sync for student accounts
  useEffect(() => {
    if (!userData?.pin || userData?.isAdmin) {
      return;
    }

    const checkForUpdates = async () => {
      try {
        const { db } = await import('./lib/firebase');
        const { collection, query, where, getDocs } = await import('firebase/firestore');
        
        const usersRef = collection(db, 'users');
        const q = query(usersRef, where('pin', '==', userData.pin));
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
          const updatedUserDoc = querySnapshot.docs[0];
          const updatedUserData = {
            id: updatedUserDoc.id,
            ...updatedUserDoc.data()
          };
          
          // Check if semester changed
          if (updatedUserData.runningSemester !== userData.runningSemester) {
            console.log('🔄 Semester updated:', updatedUserData.runningSemester);
            
            // Update state and localStorage
            setUserData(updatedUserData);
            localStorage.setItem('userData', JSON.stringify(updatedUserData));
            
            // Show notification
            alert(`Your semester has been updated to Semester ${updatedUserData.runningSemester}`);
          }
        }
      } catch (error) {
        console.error('Error checking for updates:', error);
      }
    };

    // Check for updates every 10 seconds
    const interval = setInterval(checkForUpdates, 10000);
    
    return () => clearInterval(interval);
  }, [userData?.pin, userData?.runningSemester, userData?.isAdmin]);

  useEffect(() => {
    // Check if user is logged in (from localStorage)
    const savedUser = localStorage.getItem('userData');
    if (savedUser) {
      setUserData(JSON.parse(savedUser));
      setView('home');
    }
  }, []);

  const handleAuthSuccess = (user: any) => {
    setUserData(user);
    localStorage.setItem('userData', JSON.stringify(user));
    
    // If developer account, go directly to admin creation
    if (user.isDeveloper) {
      setView('devadmin');
    } else {
      setView('home');
    }
  };

  const handleLogout = () => {
    setUserData(null);
    localStorage.removeItem('userData');
    setView('auth');
  };

  const handleNavigation = (newView: View) => {
    setView(newView);
  };

  const handleProfileUpdate = (updatedData: any) => {
    setUserData(updatedData);
    localStorage.setItem('userData', JSON.stringify(updatedData));
  };

  if (view === 'auth') {
    return <MainAuth onAuthSuccess={handleAuthSuccess} onDeveloperAccess={() => setView('developer')} />;
  }

  if (view === 'developer') {
    return <DeveloperPanel onBack={() => setView('auth')} />;
  }

  if (view === 'devadmin') {
    return <AdminCreation onBack={handleLogout} />;
  }

  if (view === 'profile') {
    return (
      <StudentProfile
        userData={userData}
        onBack={() => setView('home')}
        onUpdate={handleProfileUpdate}
      />
    );
  }

  if (view === 'history') {
    return (
      <FeedbackHistory
        userData={userData}
        onSelectSemester={(semester) => {
          // Store selected semester and go to feedback
          console.log('Selected semester:', semester);
          sessionStorage.setItem('selectedSemester', semester);
          setFeedbackKey(prev => prev + 1); // Force remount
          setView('student');
        }}
        onBack={() => {
          sessionStorage.removeItem('selectedSemester');
          setView('home');
        }}
      />
    );
  }

  if (view === 'student') {
    return <StudentFeedback key={feedbackKey} userData={userData} onBack={() => {
      sessionStorage.removeItem('selectedSemester');
      setView('home');
    }} />;
  }

  if (view === 'admin') {
    return <AdminPanel userData={userData} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-slate-600">
      {/* Header with user info and logout */}
      <nav className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/gioe.png" 
              alt="GIOES Logo" 
              className="w-12 h-12 object-contain bg-white rounded-full p-1"
            />
            <div>
              <h1 className="text-white font-bold text-lg">GIOES Feedback System</h1>
              <p className="text-blue-100 text-xs">Welcome, {userData.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {!userData.isAdmin && (
              <button
                onClick={() => handleNavigation('profile')}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-all"
              >
                <User size={18} />
                Profile
              </button>
            )}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-all"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <img 
                src="/gioe.png" 
                alt="GIOES Logo" 
                className="w-40 h-40 object-contain"
              />
            </div>
            <h1 className="text-5xl font-bold text-white mb-4">
              {userData.isAdmin ? 'Admin Dashboard' : 'Student Portal'}
            </h1>
            <p className="text-xl text-blue-100">
              {userData.isAdmin 
                ? 'Manage feedback, analytics, and student semesters'
                : 'Share your feedback and help us improve education quality'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {!userData.isAdmin && (
              <>
                <button
                  onClick={() => handleNavigation('history')}
                  className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl hover:scale-105 transition-all duration-300 group"
                >
                  <div className="bg-blue-600 p-6 rounded-full w-24 h-24 mx-auto mb-6 group-hover:bg-blue-700 transition-colors">
                    <History size={48} className="text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-3">
                    Feedback History
                  </h2>
                  <p className="text-gray-600 mb-4">
                    View and submit feedback for all semesters
                  </p>
                  <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-semibold inline-block">
                    View History →
                  </div>
                </button>
              </>
            )}

            {userData.isAdmin && (
              <>
                <button
                  onClick={() => handleNavigation('admin')}
                  className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl hover:scale-105 transition-all duration-300 group"
                >
                  <div className="bg-slate-700 p-6 rounded-full w-24 h-24 mx-auto mb-6 group-hover:bg-slate-800 transition-colors">
                    <Shield size={48} className="text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-3">
                    Feedback Management
                  </h2>
                  <p className="text-gray-600 mb-6">
                    View submissions, analytics, and reports
                  </p>
                  <div className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-semibold inline-block">
                    Open →
                  </div>
                </button>
              </>
            )}

            {!userData.isAdmin && (
              <button
                onClick={() => handleNavigation('profile')}
                className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl hover:scale-105 transition-all duration-300 group"
              >
                <div className="bg-green-600 p-6 rounded-full w-24 h-24 mx-auto mb-6 group-hover:bg-green-700 transition-colors">
                  <User size={48} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  My Profile
                </h2>
                <p className="text-gray-600 mb-4">
                  View your information and current semester
                </p>
                <div className="bg-green-50 text-green-700 px-4 py-2 rounded-lg font-semibold inline-block">
                  View →
                </div>
              </button>
            )}
          </div>

          <div className="mt-12 text-center">
            <p className="text-blue-100 text-sm">
              © 2025 College Feedback Management System. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
