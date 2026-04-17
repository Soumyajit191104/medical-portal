import React, { useState } from "react";
import { Moon, Sun, ArrowLeft, Heart } from "lucide-react";
import { User, UserRole } from "../types";

interface SignInPageProps {
  onSignIn: (user: User) => void;
  onBack: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

const SignInPage: React.FC<SignInPageProps> = ({
  onSignIn,
  onBack,
  darkMode,
  onToggleDarkMode,
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [credentials, setCredentials] = useState({
    vitaId: "",
    password: "",
    registrationNumber: "",
    affiliationNumber: "",
    name: "",
  });

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setCredentials({
      vitaId: "",
      password: "",
      registrationNumber: "",
      affiliationNumber: "",
      name: "",
    });
  };

  // const handleSignIn = async (e: React.FormEvent) => {
  //   e.preventDefault();

  //   // Construct the payload
  //   let loginPayload: Record<string, string> = {
  //     role: selectedRole || "",
  //     name: credentials.name,
  //   };

  //   if (selectedRole === "patient") {
  //     loginPayload.vitaID = credentials.vitaId;
  //     loginPayload.password = credentials.password;
  //   } else if (selectedRole === "doctor") {
  //     loginPayload.vitaID = credentials.vitaId; // you can use vitaId for now or add doctorId if needed
  //     loginPayload.password = credentials.password;
  //     loginPayload.registrationId = credentials.registrationNumber;
  //   } else if (selectedRole === "hospital" || selectedRole === "diagnostic") {
  //     loginPayload.vitaID = credentials.vitaId; // or use same field for consistency
  //     loginPayload.password = credentials.password;
  //     loginPayload.registrationId = credentials.affiliationNumber;
  //   }

  //   try {
  //     const response = await fetch("http://localhost:8080/api/auth/login", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify(loginPayload),
  //     });

  //     const data = await response.json();

  //     if (data.status === "success") {
  //       console.log("Logged in user:", data.user);
  //       onSignIn(data.user);
  //     } else {
  //       alert(data.message || "Login failed.");
  //     }
  //   } catch (error) {
  //     console.error("Error during login:", error);
  //     alert("Server error. Try again later.");
  //   }
  // };

  // const handleSignIn = async (e: React.FormEvent) => {
  //   e.preventDefault();

  //   if (!selectedRole) return;

  //   let endpoint = "";
  //   let loginPayload: Record<string, string> = {};

  //   switch (selectedRole) {
  //     case "patient":
  //       endpoint = "http://localhost:8080/api/auth/login/patient";
  //       loginPayload = {
  //         vitaId: credentials.vitaId,
  //         password: credentials.password,
  //       };
  //       break;

  //     case "doctor":
  //       endpoint = "http://localhost:8080/api/doctor/verify";
  //       loginPayload = {
  //         name: credentials.name,
  //         registrationId: credentials.registrationNumber,
  //       };
  //       break;

  //     case "hospital":
  //       endpoint = "http://localhost:8080/api/auth/login/hospital";
  //       loginPayload = {
  //         registrationId: credentials.affiliationNumber,
  //         password: credentials.password,
  //       };
  //       break;

  //     case "diagnostic":
  //       endpoint = "http://localhost:8080/api/auth/login/diagnostic";
  //       loginPayload = {
  //         registrationId: credentials.affiliationNumber,
  //         password: credentials.password,
  //       };
  //       break;

  //     default:
  //       alert("Unknown role selected");
  //       return;
  //   }

  //   try {
  //     const response = await fetch(endpoint, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify(loginPayload),
  //     });

  //     const data = await response.json();

  //     if (response.ok) {
  //       console.log("Logged in:", data.user);
  //       onSignIn({
  //         id:
  //           data.user.registrationId ||
  //           data.user.vitaId ||
  //           data.user.affiliationNumber,
  //         role: selectedRole,
  //         name: data.user.name,
  //         ...data.user,
  //       });
  //     } else {
  //       alert(data.message || "Login failed.");
  //     }
  //   } catch (error) {
  //     console.error("Login error:", error);
  //     alert("Server error. Please try again.");
  //   }
  // };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedRole) return;

    let endpoint = "";
    let loginPayload: Record<string, string> = {};

    switch (selectedRole) {
      case "patient":
        endpoint = "http://localhost:8080/api/auth/login";
        loginPayload = {
          vitaId: credentials.vitaId,
          password: credentials.password,
        };
        break;

      case "doctor":
        endpoint = "http://localhost:8080/api/auth/doctor-login";
        loginPayload = {
          name: credentials.name,
          registrationId: credentials.registrationNumber,
        };
        break;

      case "hospital":
        endpoint = "http://localhost:8080/api/auth/login/hospital";
        loginPayload = {
          registrationId: credentials.affiliationNumber,
          password: credentials.password,
        };
        break;

      case "diagnostic":
        endpoint = "http://localhost:8080/api/auth/login/diagnostic";
        loginPayload = {
          registrationId: credentials.affiliationNumber,
          password: credentials.password,
        };
        break;

      default:
        alert("Unknown role selected");
        return;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginPayload),
      });

      // const data = await response.json();
      const text = await response.text();
      const data = text ? JSON.parse(text) : {};

      if (response.ok) {
        console.log("Login successful:", data);

        // Fallback user object if not explicitly returned by backend
        const user = data.user || {
          name: credentials.name,
          registrationId: credentials.registrationNumber,
          vitaId: credentials.vitaId,
          affiliationNumber: credentials.affiliationNumber,
        };

        onSignIn({
          id: user.registrationId || user.vitaId || user.affiliationNumber,
          role: selectedRole,
          name: user.name,
          ...user,
        });
      } else {
        console.error("Login failed:", data);
        alert(data.message || "Login failed.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Server error. Please try again.");
    }
  };

  const renderRoleSelection = () => (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
        Select Your Role
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => handleRoleSelect("patient")}
          className="p-6 border-2 border-gray-200 dark:border-gray-600 rounded-lg hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200 group"
        >
          <div className="text-center">
            <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full w-fit mx-auto mb-3 group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-colors duration-200">
              <Heart className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Patient
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
              Access your medical records
            </p>
          </div>
        </button>

        <button
          onClick={() => handleRoleSelect("doctor")}
          className="p-6 border-2 border-gray-200 dark:border-gray-600 rounded-lg hover:border-teal-500 dark:hover:border-teal-400 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-all duration-200 group"
        >
          <div className="text-center">
            <div className="bg-teal-100 dark:bg-teal-900 p-3 rounded-full w-fit mx-auto mb-3 group-hover:bg-teal-200 dark:group-hover:bg-teal-800 transition-colors duration-200">
              <Heart className="w-6 h-6 text-teal-600 dark:text-teal-400" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Doctor
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
              View patient records
            </p>
          </div>
        </button>

        <button
          onClick={() => handleRoleSelect("hospital")}
          className="p-6 border-2 border-gray-200 dark:border-gray-600 rounded-lg hover:border-green-500 dark:hover:border-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 transition-all duration-200 group"
        >
          <div className="text-center">
            <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full w-fit mx-auto mb-3 group-hover:bg-green-200 dark:group-hover:bg-green-800 transition-colors duration-200">
              <Heart className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Hospital
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
              Manage patient data
            </p>
          </div>
        </button>

        <button
          onClick={() => handleRoleSelect("diagnostic")}
          className="p-6 border-2 border-gray-200 dark:border-gray-600 rounded-lg hover:border-purple-500 dark:hover:border-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-200 group"
        >
          <div className="text-center">
            <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-full w-fit mx-auto mb-3 group-hover:bg-purple-200 dark:group-hover:bg-purple-800 transition-colors duration-200">
              <Heart className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Diagnostic Centre
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
              Upload test results
            </p>
          </div>
        </button>
      </div>
    </div>
  );

  const renderSignInForm = () => (
    <div>
      <button
        onClick={() => setSelectedRole(null)}
        className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mb-6 transition-colors duration-200"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to role selection
      </button>

      <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
        {selectedRole
          ? `Sign In as ${
              selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)
            }`
          : "Sign In"}
      </h2>

      <form onSubmit={handleSignIn} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Name
          </label>
          <input
            type="text"
            required
            value={credentials.name}
            onChange={(e) =>
              setCredentials({ ...credentials, name: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-200"
            placeholder="Enter your full name"
          />
        </div>

        {selectedRole === "patient" && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Vita ID
              </label>
              <input
                type="text"
                required
                value={credentials.vitaId}
                onChange={(e) =>
                  setCredentials({ ...credentials, vitaId: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-200"
                placeholder="Enter your Vita ID"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                required
                value={credentials.password}
                onChange={(e) =>
                  setCredentials({ ...credentials, password: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-200"
                placeholder="Enter your password"
              />
            </div>
          </>
        )}

        {selectedRole === "doctor" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Medical Registration Number
            </label>
            <input
              type="text"
              required
              value={credentials.registrationNumber}
              onChange={(e) =>
                setCredentials({
                  ...credentials,
                  registrationNumber: e.target.value,
                })
              }
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-200"
              placeholder="Enter your registration number"
            />
          </div>
        )}

        {(selectedRole === "hospital" || selectedRole === "diagnostic") && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {selectedRole === "hospital" ? "Hospital" : "Diagnostic Centre"}{" "}
              Affiliation Number
            </label>
            <input
              type="text"
              required
              value={credentials.affiliationNumber}
              onChange={(e) =>
                setCredentials({
                  ...credentials,
                  affiliationNumber: e.target.value,
                })
              }
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-200"
              placeholder="Enter your affiliation number"
            />
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
        >
          Sign In
        </button>
      </form>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Heart className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                Medical Portal
              </span>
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
                onClick={onBack}
                className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-200"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-gray-800 shadow-xl rounded-lg p-8">
            {selectedRole ? renderSignInForm() : renderRoleSelection()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SignInPage;
