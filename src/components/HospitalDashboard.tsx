import React, { useState } from 'react';
import { Moon, Sun, LogOut, Heart, Search, Upload, Trash2, Plus, FileText, User, Calendar, X } from 'lucide-react';
import { User as UserType, MedicalRecord } from '../types';
import { mockMedicalRecords, mockPatients } from '../data/mockData';

interface HospitalDashboardProps {
  user: UserType;
  onSignOut: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

const HospitalDashboard: React.FC<HospitalDashboardProps> = ({ user, onSignOut, darkMode, onToggleDarkMode }) => {
  const [patientVitaId, setPatientVitaId] = useState('');
  const [searchedPatient, setSearchedPatient] = useState<any>(null);
  const [patientRecords, setPatientRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    type: 'prescription' as MedicalRecord['type'],
    title: '',
    description: '',
    file: null as File | null
  });

  const handleSearchPatient = async () => {
    if (!patientVitaId.trim()) return;
    
    setLoading(true);
    
    setTimeout(() => {
      const patient = mockPatients.find(p => p.vitaId === patientVitaId.trim());
      const records = mockMedicalRecords
        .filter(record => record.patientVitaId === patientVitaId.trim())
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      
      setSearchedPatient(patient);
      setPatientRecords(records);
      setLoading(false);
    }, 1000);
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchedPatient || !uploadForm.title || !uploadForm.description) return;

    const newRecord: MedicalRecord = {
      id: `record_${Date.now()}`,
      patientVitaId: searchedPatient.vitaId,
      type: uploadForm.type,
      title: uploadForm.title,
      description: uploadForm.description,
      date: new Date().toISOString(),
      uploadedBy: user.name
    };

    setPatientRecords([newRecord, ...patientRecords]);
    setUploadForm({
      type: 'prescription',
      title: '',
      description: '',
      file: null
    });
    setShowUploadForm(false);
    
    alert('Record uploaded successfully!');
  };

  const handleDelete = (recordId: string) => {
    if (window.confirm('Are you sure you want to delete this record? This action cannot be undone.')) {
      setPatientRecords(patientRecords.filter(record => record.id !== recordId));
      alert('Record deleted successfully!');
    }
  };

  const getRecordTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      prescription: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
      blood_test: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
      mri: 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200',
      x_ray: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200',
      ultrasound: 'bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200',
      ct_scan: 'bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200',
      other: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
    };
    return colors[type] || colors.other;
  };

  const formatRecordType = (type: string) => {
    return type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const recordTypes: MedicalRecord['type'][] = ['prescription', 'blood_test', 'mri', 'x_ray', 'ultrasound', 'ct_scan', 'other'];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Heart className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  {user.role === 'hospital' ? 'Hospital' : 'Diagnostic Centre'} Dashboard
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">Welcome, {user.name}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={onToggleDarkMode}
                className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={onSignOut}
                className="flex items-center space-x-2 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors duration-200"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Patient */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Manage Patient Records</h2>
          <div className="flex space-x-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Patient Vita ID
              </label>
              <input
                type="text"
                value={patientVitaId}
                onChange={(e) => setPatientVitaId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Enter patient's Vita ID"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={handleSearchPatient}
                disabled={loading || !patientVitaId.trim()}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                <Search className="w-4 h-4" />
                <span>{loading ? 'Searching...' : 'Search'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Patient Information */}
        {searchedPatient && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm mb-8">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Patient Information</h3>
              <button
                onClick={() => setShowUploadForm(true)}
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
              >
                <Plus className="w-4 h-4" />
                <span>Add Record</span>
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-full">
                  <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Full Name</p>
                  <p className="font-medium text-gray-900 dark:text-white">{searchedPatient.name}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="bg-green-100 dark:bg-green-900 p-2 rounded-full">
                  <Calendar className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Date of Birth</p>
                  <p className="font-medium text-gray-900 dark:text-white">{searchedPatient.dateOfBirth}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="bg-purple-100 dark:bg-purple-900 p-2 rounded-full">
                  <FileText className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Vita ID</p>
                  <p className="font-medium text-gray-900 dark:text-white">{searchedPatient.vitaId}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="bg-teal-100 dark:bg-teal-900 p-2 rounded-full">
                  <User className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Gender</p>
                  <p className="font-medium text-gray-900 dark:text-white">{searchedPatient.gender}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Upload Form Modal */}
        {showUploadForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Upload Medical Record</h3>
                <button
                  onClick={() => setShowUploadForm(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleUpload} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Record Type
                  </label>
                  <select
                    value={uploadForm.type}
                    onChange={(e) => setUploadForm({ ...uploadForm, type: e.target.value as MedicalRecord['type'] })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    {recordTypes.map(type => (
                      <option key={type} value={type}>
                        {formatRecordType(type)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    required
                    value={uploadForm.title}
                    onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter record title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    required
                    value={uploadForm.description}
                    onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    rows={3}
                    placeholder="Enter detailed description"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Upload Medical Report
                  </label>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    <input
                      type="file"
                      onChange={(e) => setUploadForm({ ...uploadForm, file: e.target.files?.[0] || null })}
                      className="w-full"
                      accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.dicom"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                      Supported formats: PDF, JPG, PNG, DOC, DOCX, DICOM (Max 50MB)
                    </p>
                    {uploadForm.file && (
                      <div className="mt-2 flex items-center space-x-2 text-sm text-green-600 dark:text-green-400">
                        <Upload className="w-4 h-4" />
                        <span>{uploadForm.file.name} ({(uploadForm.file.size / 1024 / 1024).toFixed(2)} MB)</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                    <p><strong>File Upload Guidelines:</strong></p>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li>Lab reports: PDF format preferred</li>
                      <li>X-rays/MRI/CT scans: DICOM, JPG, or PNG</li>
                      <li>Prescriptions: PDF or clear photo (JPG/PNG)</li>
                      <li>Ensure patient information is clearly visible</li>
                    </ul>
                  </div>
                </div>

                <div className="flex space-x-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium transition-colors duration-200"
                  >
                    Upload Record
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowUploadForm(false)}
                    className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 rounded-lg font-medium transition-colors duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Patient Records */}
        {searchedPatient && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
              Medical Records ({patientRecords.length} records)
            </h3>

            {patientRecords.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No records found</h4>
                <p className="text-gray-600 dark:text-gray-300">
                  This patient has no medical records yet. Use the "Add Record" button to upload their first record.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {patientRecords.map((record) => (
                  <div key={record.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRecordTypeColor(record.type)}`}>
                            {formatRecordType(record.type)}
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {new Date(record.date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                        <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">{record.title}</h4>
                        <p className="text-gray-600 dark:text-gray-300 mb-3">{record.description}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Uploaded by: {record.uploadedBy}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDelete(record.id)}
                        className="ml-4 flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {!searchedPatient && !loading && (
          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-sm text-center">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Search Patient Records</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Enter a patient's Vita ID above to view, upload, and manage their medical records.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default HospitalDashboard;