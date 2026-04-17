import React, { useState } from "react";
import axios from "axios";

const FileUpload = ({ user }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");

  if (!user || !user.vitaId) {
    return <p>User not authenticated or VITA ID missing.</p>;
  }

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
    setUploadStatus("");
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadStatus("Please select a file to upload.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("vitaId", user.vitaId);

      const response = await axios.post(
        "http://localhost:8080/api/files/upload", // ✅ adjust your backend endpoint
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.status === 200) {
        setUploadStatus("File uploaded successfully.");
        setSelectedFile(null);
      } else {
        setUploadStatus("Failed to upload file.");
      }
    } catch (error) {
      console.error("Upload error:", error);
      setUploadStatus("An error occurred while uploading.");
    }
  };

  return (
    <div>
      <h3>Upload Medical File</h3>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={!selectedFile}>
        Upload
      </button>
      {uploadStatus && <p>{uploadStatus}</p>}
    </div>
  );
};

export default FileUpload;
