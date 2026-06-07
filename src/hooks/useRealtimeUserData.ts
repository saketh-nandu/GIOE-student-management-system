import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, query, where, onSnapshot, Unsubscribe } from 'firebase/firestore';

export function useRealtimeUserData(initialUserData: any) {
  const [userData, setUserData] = useState(initialUserData);

  useEffect(() => {
    // Always update userData when initialUserData changes
    setUserData(initialUserData);
  }, [initialUserData]);

  useEffect(() => {
    if (!initialUserData?.pin || initialUserData?.isAdmin) {
      // Don't set up real-time sync for admin users or if no PIN
      return;
    }

    let unsubscribe: Unsubscribe | undefined;

    const setupRealtimeSync = async () => {
      try {
        const usersRef = collection(db, 'users');
        const q = query(usersRef, where('pin', '==', initialUserData.pin));
        
        unsubscribe = onSnapshot(q, (querySnapshot) => {
          if (!querySnapshot.empty) {
            const updatedUserDoc = querySnapshot.docs[0];
            const updatedUserData = {
              id: updatedUserDoc.id,
              ...updatedUserDoc.data()
            };
            
            // Update state
            setUserData(updatedUserData);
            
            // Update localStorage
            localStorage.setItem('userData', JSON.stringify(updatedUserData));
            
            // Show notification to user about the update
            if (updatedUserData.runningSemester !== initialUserData.runningSemester) {
              const message = `Your semester has been updated to Semester ${updatedUserData.runningSemester}`;
              
              // Create a toast notification
              const toast = document.createElement('div');
              toast.className = 'fixed top-4 right-4 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
              toast.innerHTML = `
                <div style="display: flex; align-items: center; gap: 8px;">
                  <svg style="width: 20px; height: 20px;" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
                  </svg>
                  <span>${message}</span>
                </div>
              `;
              
              document.body.appendChild(toast);
              
              // Remove toast after 5 seconds
              setTimeout(() => {
                if (document.body.contains(toast)) {
                  document.body.removeChild(toast);
                }
              }, 5000);
            }
          }
        }, (error) => {
          console.error('Error in real-time user sync:', error);
        });
      } catch (error) {
        console.error('Error setting up real-time sync:', error);
      }
    };

    setupRealtimeSync();

    // Cleanup function
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [initialUserData?.pin, initialUserData?.isAdmin, initialUserData?.runningSemester]);

  return userData;
}