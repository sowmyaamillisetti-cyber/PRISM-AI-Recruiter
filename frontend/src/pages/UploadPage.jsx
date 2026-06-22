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

      <p style={{ marginBottom: "40px" }}>
        AI-Powered Talent Intelligence Platform
      </p>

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
          padding: "12px 25px",
          fontSize: "18px",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Analyze Candidate
      </button>

      {loading && (
        <div style={{ marginTop: "25px" }}>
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