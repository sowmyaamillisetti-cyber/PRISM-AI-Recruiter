import { useState } from "react";
import Dashboard from "./Dashboard";

function UploadPage() {
  const [showDashboard, setShowDashboard] = useState(false);
  const [loading, setLoading] = useState(false);

  const [resume, setResume] = useState(null);
  const [jd, setJd] = useState(null);

  const analyze = () => {
    setLoading(true);

    setTimeout(() => {
      setShowDashboard(true);
    }, 2500);
  };

  if (showDashboard) {
    return <Dashboard />;
  }

  return (
    <div
      id="upload-section"
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        textAlign: "center",
        paddingTop: "80px",
      }}
    >
      <h1
        style={{
          fontSize: "60px",
          marginBottom: "10px",
        }}
      >
        🚀 PRISM
      </h1>

      <p
        style={{
          marginBottom: "50px",
          color: "#cbd5e1",
          fontSize: "18px",
        }}
      >
        AI-Powered Talent Intelligence Platform
      </p>

      <div
        style={{
          background: "#1e293b",
          width: "500px",
          margin: "auto",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
        }}
      >
        <h2>📄 Upload Resume</h2>

        <input
          type="file"
          onChange={(e) => setResume(e.target.files[0])}
        />

        {resume && (
          <p style={{ color: "#22c55e" }}>
            ✅ {resume.name}
          </p>
        )}

        <br />

        <h2>📝 Upload Job Description</h2>

        <input
          type="file"
          onChange={(e) => setJd(e.target.files[0])}
        />

        {jd && (
          <p style={{ color: "#22c55e" }}>
            ✅ {jd.name}
          </p>
        )}

        <br />
        <br />

        <button
          onClick={analyze}
          disabled={!resume || !jd}
          style={{
            padding: "14px 30px",
            fontSize: "18px",
            borderRadius: "10px",
            border: "none",
            background: !resume || !jd ? "#475569" : "#2563eb",
            color: "white",
            cursor: !resume || !jd ? "not-allowed" : "pointer",
            fontWeight: "600",
            width: "100%",
          }}
        >
          Analyze Candidate
        </button>
      </div>

      {loading && (
        <div
          style={{
            marginTop: "30px",
            background: "#1e293b",
            width: "500px",
            marginLeft: "auto",
            marginRight: "auto",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h2>🤖 AI Engine Processing Resume...</h2>

          <p>✅ Extracting Skills...</p>
          <p>✅ Evaluating Leadership...</p>
          <p>✅ Analyzing Projects...</p>
          <p>✅ Calculating Innovation Score...</p>
          <p>✅ Predicting Future Growth...</p>
          <p>✅ Generating Final Recommendation...</p>
        </div>
      )}
    </div>
  );
}

export default UploadPage;