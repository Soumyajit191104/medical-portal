import React, { useState } from "react";
import {
  Moon,
  Sun,
  LogOut,
  Heart,
  Download,
  Filter,
  Search,
  Calendar,
  FileText,
  Upload,
  Plus,
  X,
} from "lucide-react";
import { User, MedicalRecord } from "../types";
import { mockMedicalRecords } from "../data/mockData";

interface PatientDashboardProps {
  user: User;
  onSignOut: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

const PatientDashboard: React.FC<PatientDashboardProps> = ({
  user,
  onSignOut,
  darkMode,
  onToggleDarkMode,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"date" | "type">("date");
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    type: "prescription" as MedicalRecord["type"],
    title: "",
    description: "",
    file: null as File | null,
  });
  const [userRecordsState, setUserRecordsState] = useState<MedicalRecord[]>(
    () =>
      mockMedicalRecords.filter(
        (record) => record.patientVitaId === user.vitaId
      )
  );

  // Filter and sort medical records
  const userRecords = userRecordsState;

  const filteredRecords = userRecords
    .filter(
      (record) =>
        (selectedType === "all" || record.type === selectedType) &&
        (searchTerm === "" ||
          record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          record.description.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      } else {
        return a.type.localeCompare(b.type);
      }
    });

  const recordTypes = [
    "all",
    "prescription",
    "blood_test",
    "mri",
    "x_ray",
    "ultrasound",
    "ct_scan",
    "other",
  ];

  const getRecordTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      prescription:
        "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200",
      blood_test: "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200",
      mri: "bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200",
      x_ray: "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200",
      ultrasound:
        "bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200",
      ct_scan:
        "bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200",
      other:
        "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200",
    };
    return colors[type] || colors.other;
  };

  const formatRecordType = (type: string) => {
    return type.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase());
  };

  const handleDownload = (record: MedicalRecord) => {
    // Mock download functionality
    alert(`Downloading ${record.title}...`);
  };

  const handleDownloadAll = () => {
    // Mock download all functionality
    alert("Downloading all medical records...");
  };

  const handleUploadPrescription = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadForm.title || !uploadForm.description) return;

    const newRecord: MedicalRecord = {
      id: `record_${Date.now()}`,
      patientVitaId: user.vitaId!,
      type: uploadForm.type,
      title: uploadForm.title,
      description: uploadForm.description,
      date: new Date().toISOString(),
      uploadedBy: `${user.name} (Self-uploaded)`,
    };

    setUserRecordsState([newRecord, ...userRecordsState]);
    setUploadForm({
      type: "prescription",
      title: "",
      description: "",
      file: null,
    });
    setShowUploadForm(false);

    alert("Prescription uploaded successfully!");
  };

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
                  Patient Dashboard
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Welcome, {user.name}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowUploadForm(true)}
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
              >
                <Plus className="w-4 h-4" />
                <span>Upload Prescription</span>
              </button>
              <button
                onClick={handleDownloadAll}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
              >
                <Download className="w-4 h-4" />
                <span>Download All</span>
              </button>
              <button
                onClick={onToggleDarkMode}
                className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                {darkMode ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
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
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <div className="flex items-center">
              <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-lg">
                <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Total Records
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {userRecords.length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <div className="flex items-center">
              <div className="bg-green-100 dark:bg-green-900 p-2 rounded-lg">
                <FileText className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Prescriptions
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {userRecords.filter((r) => r.type === "prescription").length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <div className="flex items-center">
              <div className="bg-red-100 dark:bg-red-900 p-2 rounded-lg">
                <FileText className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Test Reports
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {userRecords.filter((r) => r.type !== "prescription").length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <div className="flex items-center">
              <div className="bg-purple-100 dark:bg-purple-900 p-2 rounded-lg">
                <Calendar className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Latest Record
                </p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {userRecords.length > 0
                    ? new Date(userRecords[0].date).toLocaleDateString()
                    : "No records"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Upload Form Modal */}
        {showUploadForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Upload Prescription
                </h3>
                <button
                  onClick={() => setShowUploadForm(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleUploadPrescription} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Type
                  </label>
                  <select
                    value={uploadForm.type}
                    onChange={(e) =>
                      setUploadForm({
                        ...uploadForm,
                        type: e.target.value as MedicalRecord["type"],
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="prescription">Prescription</option>
                    <option value="other">Other</option>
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
                    onChange={(e) =>
                      setUploadForm({ ...uploadForm, title: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter prescription title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    required
                    value={uploadForm.description}
                    onChange={(e) =>
                      setUploadForm({
                        ...uploadForm,
                        description: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    rows={3}
                    placeholder="Enter detailed description"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Upload File
                  </label>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    <input
                      type="file"
                      onChange={(e) =>
                        setUploadForm({
                          ...uploadForm,
                          file: e.target.files?.[0] || null,
                        })
                      }
                      className="w-full"
                      accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                      Supported formats: PDF, JPG, PNG, DOC, DOCX (Max 10MB)
                    </p>
                    {uploadForm.file && (
                      <div className="mt-2 flex items-center space-x-2 text-sm text-green-600 dark:text-green-400">
                        <Upload className="w-4 h-4" />
                        <span>{uploadForm.file.name}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex space-x-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium transition-colors duration-200"
                  >
                    Upload Prescription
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

        {/* Filters and Search */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Search className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                <input
                  type="text"
                  placeholder="Search records..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {recordTypes.map((type) => (
                    <option key={type} value={type}>
                      {type === "all" ? "All Types" : formatRecordType(type)}
                    </option>
                  ))}
                </select>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "date" | "type")}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="date">Sort by Date</option>
                <option value="type">Sort by Type</option>
              </select>
            </div>
          </div>
        </div>

        {/* Medical Records */}
        <div className="space-y-4">
          {filteredRecords.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-sm text-center">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No records found
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {searchTerm || selectedType !== "all"
                  ? "Try adjusting your search or filters."
                  : "Your medical records will appear here once they are uploaded by healthcare providers."}
              </p>
            </div>
          ) : (
            filteredRecords.map((record) => (
              <div
                key={record.id}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${getRecordTypeColor(
                          record.type
                        )}`}
                      >
                        {formatRecordType(record.type)}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(record.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {record.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      {record.description}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Uploaded by: {record.uploadedBy}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDownload(record)}
                    className="ml-4 flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default PatientDashboard;
