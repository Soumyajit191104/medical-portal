import React, { useState } from 'react';
import { Moon, Sun, Menu, X, Heart, Shield, Users, Phone, Mail, MapPin, Github, Linkedin } from 'lucide-react';
import { mockHospitals } from '../data/mockData';

interface LandingPageProps {
  onNavigateToSignIn: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigateToSignIn, darkMode, onToggleDarkMode }) => {
  const [currentSection, setCurrentSection] = useState<'home' | 'about' | 'contact'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderHome = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-4 rounded-full">
            <Heart className="w-12 h-12 text-white" />
          </div>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
          Medical Portal
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
          A comprehensive platform for streamlined medical data management, connecting patients, doctors, hospitals, and diagnostic centres with secure, end-to-end encrypted access.
        </p>
        <button
          onClick={onNavigateToSignIn}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors duration-200"
        >
          Get Started
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200">
          <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg w-fit mb-4">
            <Shield className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Secure Access</h3>
          <p className="text-gray-600 dark:text-gray-300">
            End-to-end encryption and role-based access control ensure your medical data remains private and secure.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200">
          <div className="bg-teal-100 dark:bg-teal-900 p-3 rounded-lg w-fit mb-4">
            <Users className="w-8 h-8 text-teal-600 dark:text-teal-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Multi-Role Platform</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Designed for patients, doctors, hospitals, and diagnostic centres with tailored interfaces for each role.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200">
          <div className="bg-green-100 dark:bg-green-900 p-3 rounded-lg w-fit mb-4">
            <Heart className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Comprehensive Care</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Complete medical history management with easy access to prescriptions, reports, and diagnostic data.
          </p>
        </div>
      </div>
    </div>
  );

  const renderAbout = () => (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">About Medical Portal</h2>
      
      <div className="space-y-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Getting Started</h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2">Creating Your Vita ID</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Patients receive a unique Vita ID upon registration at any participating healthcare facility. This ID serves as your universal medical identifier across all platforms.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2">Login Process</h4>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                <li><strong>Patients:</strong> Use your Vita ID and password</li>
                <li><strong>Doctors:</strong> Use your medical registration number</li>
                <li><strong>Hospitals:</strong> Use your hospital affiliation number</li>
                <li><strong>Diagnostic Centres:</strong> Use your centre affiliation number</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Data Security</h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-semibold text-green-600 dark:text-green-400 mb-2">End-to-End Encryption</h4>
              <p className="text-gray-600 dark:text-gray-300">
                All medical data is encrypted both in transit and at rest using industry-standard AES-256 encryption protocols.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-green-600 dark:text-green-400 mb-2">Role-Based Access Control</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Each user type has specific permissions: patients can view their own data, doctors can view patient data with permission, and healthcare facilities can manage data for their patients.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-green-600 dark:text-green-400 mb-2">HIPAA Compliance</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Our platform adheres to all HIPAA regulations ensuring the highest standards of medical data privacy and security.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Contact Directory</h2>
      
      <div className="grid gap-8">
        {mockHospitals.map((hospital) => (
          <div key={hospital.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">{hospital.name}</h3>
                <div className="flex items-center text-gray-600 dark:text-gray-300 mb-1">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>{hospital.contact}</span>
                </div>
                <div className="flex items-center text-gray-600 dark:text-gray-300">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{hospital.address}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Doctors by Specialization</h4>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(
                  hospital.doctors.reduce((acc, doctor) => {
                    if (!acc[doctor.specialization]) {
                      acc[doctor.specialization] = [];
                    }
                    acc[doctor.specialization].push(doctor);
                    return acc;
                  }, {} as Record<string, typeof hospital.doctors>)
                ).map(([specialization, doctors]) => (
                  <div key={specialization} className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <h5 className="font-semibold text-blue-600 dark:text-blue-400 mb-2">{specialization}</h5>
                    <ul className="space-y-1">
                      {doctors.map((doctor) => (
                        <li key={doctor.id} className="text-sm text-gray-600 dark:text-gray-300">
                          <div className="font-medium">{doctor.name}</div>
                          <div className="text-xs">{doctor.contact}</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Navigation */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <Heart className="w-8 h-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900 dark:text-white">Medical Portal</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => setCurrentSection('home')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currentSection === 'home'
                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                    : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => setCurrentSection('about')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currentSection === 'about'
                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                    : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                }`}
              >
                About
              </button>
              <button
                onClick={() => setCurrentSection('contact')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currentSection === 'contact'
                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                    : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                }`}
              >
                Contact
              </button>
              <button
                onClick={onNavigateToSignIn}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Sign In
              </button>
              <button
                onClick={onToggleDarkMode}
                className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-2">
              <button
                onClick={onToggleDarkMode}
                className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 dark:border-gray-700 py-2">
              <div className="space-y-1">
                <button
                  onClick={() => { setCurrentSection('home'); setMobileMenuOpen(false); }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    currentSection === 'home'
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                      : 'text-gray-700 dark:text-gray-300'
                  }`}
                >
                  Home
                </button>
                <button
                  onClick={() => { setCurrentSection('about'); setMobileMenuOpen(false); }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    currentSection === 'about'
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                      : 'text-gray-700 dark:text-gray-300'
                  }`}
                >
                  About
                </button>
                <button
                  onClick={() => { setCurrentSection('contact'); setMobileMenuOpen(false); }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    currentSection === 'contact'
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                      : 'text-gray-700 dark:text-gray-300'
                  }`}
                >
                  Contact
                </button>
                <button
                  onClick={() => { onNavigateToSignIn(); setMobileMenuOpen(false); }}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium bg-blue-600 text-white"
                >
                  Sign In
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {currentSection === 'home' && renderHome()}
        {currentSection === 'about' && renderAbout()}
        {currentSection === 'contact' && renderContact()}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="w-6 h-6 text-blue-400" />
                <span className="text-xl font-bold">Medical Portal</span>
              </div>
              <p className="text-gray-300 mb-4">
                Secure, comprehensive medical data management platform connecting healthcare providers and patients.
              </p>
              <div className="text-sm text-gray-400">
                <p>Version 1.0.0</p>
                <p>Built with React, TypeScript, and Tailwind CSS</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Developer Contact</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>developer@medicalportal.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>+1 (555) 123-4567</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 Medical Portal. All rights reserved. HIPAA Compliant.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;