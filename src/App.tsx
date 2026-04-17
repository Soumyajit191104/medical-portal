import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import LandingPage from './components/LandingPage';
import SignInPage from './components/SignInPage';
import PatientDashboard from './components/PatientDashboard';
import DoctorDashboard from './components/DoctorDashboard';
import HospitalDashboard from './components/HospitalDashboard';
import { User, UserRole } from './types';

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<'landing' | 'signin' | 'dashboard'>('landing');
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSignIn = (user: User) => {
    setCurrentUser(user);
    setCurrentPage('dashboard');
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setCurrentPage('landing');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'signin':
        return (
          <SignInPage
            onSignIn={handleSignIn}
            onBack={() => setCurrentPage('landing')}
            darkMode={darkMode}
            onToggleDarkMode={toggleDarkMode}
          />
        );
      case 'dashboard':
        if (!currentUser) return null;
        switch (currentUser.role) {
          case 'patient':
            return (
              <PatientDashboard
                user={currentUser}
                onSignOut={handleSignOut}
                darkMode={darkMode}
                onToggleDarkMode={toggleDarkMode}
              />
            );
          case 'doctor':
            return (
              <DoctorDashboard
                user={currentUser}
                onSignOut={handleSignOut}
                darkMode={darkMode}
                onToggleDarkMode={toggleDarkMode}
              />
            );
          case 'hospital':
          case 'diagnostic':
            return (
              <HospitalDashboard
                user={currentUser}
                onSignOut={handleSignOut}
                darkMode={darkMode}
                onToggleDarkMode={toggleDarkMode}
              />
            );
          default:
            return null;
        }
      default:
        return (
          <LandingPage
            onNavigateToSignIn={() => setCurrentPage('signin')}
            darkMode={darkMode}
            onToggleDarkMode={toggleDarkMode}
          />
        );
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'dark bg-gray-900' : 'bg-gray-50'
    }`}>
      {renderCurrentPage()}
    </div>
  );
}

export default App;