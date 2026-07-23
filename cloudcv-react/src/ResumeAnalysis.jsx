import { useState } from "react";
import axios from "axios";

function ResumeAnalysis() {
  const [candidateId, setCandidateId] = useState("");
  const [analysis, setAnalysis] = useState(null);

  const analyzeResume = async () => {
    if (!candidateId) {
      alert("Please enter Candidate ID");
      return;
    }

    try {
      const res = await axios.get(`/api/analyze/${candidateId}`);

      console.log(res.data);

      setAnalysis(res.data);
    } catch (err) {
      console.error(err);
      alert("Candidate Not Found");
    }
  };

  return (
    <div
      style={{
        marginTop: "40px",
        padding: "30px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(15px)",
        border: "1px solid rgba(255,255,255,0.15)",
        boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
        color: "white",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "2rem",
          marginBottom: "25px",
          color: "#ffffff",
        }}
      >
        🤖 AI Resume Analyzer
      </h2>

      <input
        type="number"
        placeholder="Enter Candidate ID"
        value={candidateId}
        onChange={(e) => setCandidateId(e.target.value)}
        style={{
          width: "100%",
          padding: "15px",
          borderRadius: "12px",
          marginBottom: "20px",
          fontSize: "16px",
        }}
      />

      <button
        onClick={analyzeResume}
        style={{
          width: "100%",
          padding: "15px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "12px",
          cursor: "pointer",
          fontWeight: "bold",
          fontSize: "18px",
        }}
      >
        🚀 Analyze Resume
      </button>

      {analysis && (
        <div style={{ marginTop: "30px" }}>
          <h2 style={{ textAlign: "center" }}>
            ⭐ Resume Score
          </h2>

          <h1
            style={{
              textAlign: "center",
              color: "#22c55e",
              fontSize: "60px",
            }}
          >
            {analysis.score}/100
          </h1>

          <progress
            value={analysis.score}
            max="100"
            style={{
              width: "100%",
              height: "20px",
            }}
          />

          <h3 style={{ marginTop: "30px" }}>
            ✅ Skills Found
          </h3>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            {analysis.skillsFound.map((skill) => (
              <span
                key={skill}
                style={{
                  background: "#16a34a",
                  color: "white",
                  padding: "8px 15px",
                  borderRadius: "20px",
                }}
              >
                {skill}
              </span>
            ))}
          </div>

          <h3 style={{ marginTop: "30px" }}>
            ❌ Missing Skills
          </h3>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            {analysis.missingSkills.length === 0 ? (
              <span
                style={{
                  color: "#22c55e",
                  fontWeight: "bold",
                }}
              >
                🎉 No Missing Skills
              </span>
            ) : (
              analysis.missingSkills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    background: "#dc2626",
                    color: "white",
                    padding: "8px 15px",
                    borderRadius: "20px",
                  }}
                >
                  {skill}
                </span>
              ))
            )}
          </div>

          <h3 style={{ marginTop: "30px" }}>
            💡 Recommendation
          </h3>

          <div
            style={{
              padding: "20px",
              borderRadius: "12px",
              background: "#1e293b",
              marginTop: "10px",
            }}
          >
            {analysis.recommendation}
          </div>
        </div>
      )}
    </div>
  );
}

export default ResumeAnalysis;