import React from "react";

const ExportData = () => {
  const handleExport = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/export", {
        method: "GET",
      });
      if (!response.ok) throw new Error("Failed to download file");
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "export.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      console.error("Error downloading:", error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Export 50,000+ Records</h2>
      <button
        onClick={handleExport}
        style={{
          padding: "10px 20px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Export CSV
      </button>
    </div>
  );
};

export default ExportData;

