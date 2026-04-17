import React, { useEffect, useState } from "react";
import axios from "axios";

// ✅ Step 1: Declare the props type
type FileListProps = {
  vitaId: string;
};

// ✅ Step 2: Use the type in the function parameter
const FileList: React.FC<FileListProps> = ({ vitaId }) => {
  const [files, setFiles] = useState<string[]>([]);

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/files/list?vitaId=${vitaId}`)
      .then((res) => {
        setFiles(res.data);
      })
      .catch((err) => {
        console.error("Error fetching files:", err);
      });
  }, [vitaId]);

  return (
    <div>
      <h3>Uploaded Files</h3>
      <ul>
        {files.map((fileName) => (
          <li key={fileName}>
            <a
              href={`http://localhost:8080/uploads/${vitaId}/${fileName}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {fileName}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FileList;
