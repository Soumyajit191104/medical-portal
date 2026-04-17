import React, { useState } from "react";
import {
  Moon,
  Sun,
  LogOut,
  Heart,
  Search,
  User,
  Calendar,
  FileText,
} from "lucide-react";
import { User as UserType, MedicalRecord } from "../types";
import { mockMedicalRecords, mockPatients } from "../data/mockData";

interface DoctorDashboardProps {
  user: UserType;
  onSignOut: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

const DoctorDashboard: React.FC<DoctorDashboardProps> = ({
  user,
  onSignOut,
  darkMode,
  onToggleDarkMode,
}) => {
  const [patientVitaId, setPatientVitaId] = useState("");
  const [searchedPatient, setSearchedPatient] = useState<any>(null);
  const [patientRecords, setPatientRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(false);

  // const handleSearchPatient = async () => {
  //   if (!patientVitaId.trim()) return;

  //   setLoading(true);

  //   try {
  //     // First: Fetch Patient Details
  //     const response = await fetch(
  //       `http://localhost:8080/api/patient/${patientVitaId.trim()}`
  //     );

  //     if (!response.ok) {
  //       throw new Error("Patient not found");
  //     }

  //     const patient = await response.json();
  //     setSearchedPatient(patient);

  //     // Then: Fetch Patient's Records (from a separate endpoint)
  //     const recordsResponse = await fetch(
  //       `http://localhost:8080/api/records/${patientVitaId.trim()}`
  //     );

  //     if (!recordsResponse.ok) {
  //       throw new Error("Error fetching medical records");
  //     }

  //     const records = await recordsResponse.json();
  //     setPatientRecords(records || []);
  //   } catch (error) {
  //     console.error(error);
  //     setSearchedPatient(null);
  //     setPatientRecords([]);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSearchPatient = async () => {
    if (!patientVitaId.trim()) return;

    setLoading(true);

    try {
      // Step 1: Get Patient Info
      const response = await fetch(
        `http://localhost:8080/api/patient/${patientVitaId.trim()}`
      );

      if (!response.ok) throw new Error("Patient not found");

      const patient = await response.json();
      setSearchedPatient(patient);

      // Step 2: Try fetching records — optional
      try {
        const recordsResponse = await fetch(
          `http://localhost:8080/api/records/${patientVitaId.trim()}`
        );

        if (!recordsResponse.ok) {
          setPatientRecords([]); // fallback if no records found
        } else {
          const records = await recordsResponse.json();
          setPatientRecords(records || []);
        }
      } catch (err) {
        console.warn("Error fetching records:", err);
        setPatientRecords([]);
      }
    } catch (error) {
      console.error("Patient not found or server error:", error);
      setSearchedPatient(null);
      setPatientRecords([]);
    } finally {
      setLoading(false);
    }
  };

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
                  Doctor Dashboard
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Welcome, {user.name}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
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
        {/* Search Patient */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Access Patient Records
          </h2>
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
                <span>{loading ? "Searching..." : "Search"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Patient Information */}
        {searchedPatient && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm mb-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Patient Information
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-full">
                  <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Full Name
                  </p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {searchedPatient.name}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="bg-green-100 dark:bg-green-900 p-2 rounded-full">
                  <Calendar className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Date of Birth
                  </p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {searchedPatient.dateOfBirth}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="bg-purple-100 dark:bg-purple-900 p-2 rounded-full">
                  <FileText className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Vita ID
                  </p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {searchedPatient.vitaId}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="bg-teal-100 dark:bg-teal-900 p-2 rounded-full">
                  <User className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Gender
                  </p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {searchedPatient.gender}
                  </p>
                </div>
              </div>
            </div>

            {searchedPatient.allergies &&
              searchedPatient.allergies.length > 0 && (
                <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <h4 className="font-medium text-red-800 dark:text-red-200 mb-2">
                    ⚠️ Known Allergies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {searchedPatient.allergies.map(
                      (allergy: string, index: number) => (
                        <span
                          key={index}
                          className="bg-red-200 dark:bg-red-800 text-red-800 dark:text-red-200 px-2 py-1 rounded text-sm"
                        >
                          {allergy}
                        </span>
                      )
                    )}
                  </div>
                </div>
              )}
          </div>
        )}

        {/* Patient Records */}
        {searchedPatient && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
              Medical History ({patientRecords.length} records)
            </h3>

            {patientRecords.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No records found
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  This patient has no medical records in the system yet.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {patientRecords.map((record) => (
                  <div
                    key={record.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200"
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
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                          {record.title}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-300 mb-3">
                          {record.description}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Uploaded by: {record.uploadedBy}
                        </p>
                      </div>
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
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Search Patient Records
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Enter a patient's Vita ID above to view their medical history and
              records.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default DoctorDashboard;
