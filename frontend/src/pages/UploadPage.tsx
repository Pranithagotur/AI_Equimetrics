import React, { useState } from "react";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);

  const uploadFile = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    // ✅ Check file extension before upload
    if (!file.name.toLowerCase().endsWith(".csv")) {
      alert("Please upload a CSV file only.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:8000/upload-dataset/", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    console.log(data);
    alert(data.message);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Upload Dataset</h2>

      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />

      <br /><br />

      <button onClick={uploadFile}>Upload</button>
    </div>
  );
}
