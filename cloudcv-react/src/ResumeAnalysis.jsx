import { useState } from "react";
import axios from "axios";

function ResumeAnalysis() {
  const [candidateId, setCandidateId] = useState("");
  const [analysis, setAnalysis] = useState(null);

  const analyzeResume = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/analyze/${candidateId}`
      );

      setAnalysis(res.data);
    } catch (err) {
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
    textShadow: "0 0 15px rgba(59,130,246,0.5)",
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
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(255,255,255,0.05)",
    color: "white",
    fontSize: "16px",
    outline: "none",
    marginBottom: "20px",
  }}
/>
     <button
  onClick={analyzeResume}
  style={{
    width: "100%",
    padding: "15px",
    background: "linear-gradient(90deg,#2563eb,#3b82f6,#60a5fa)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "18px",
    fontWeight: "bold",
    cursor: "pointer",
  }}
>
  🚀 Analyze Resume
</button>

      {analysis && (
        <div style={{ marginTop: "30px" }}>

          <div
  style={{
    textAlign: "center",
    marginTop: "30px",
  }}
>
  <h2>⭐ Resume Score</h2>

  <h1
    style={{
      fontSize: "60px",
      color: "#22c55e",
      margin: "10px 0",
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
</div>

          <h3>✅ Skills Found</h3>

         <div
  style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "10px",
  }}
>
  {analysis.skillsFound.map((skill) => (
    <span
      key={skill}
      style={{
        background: "#16a34a",
        color: "white",
        padding: "8px 16px",
        borderRadius: "20px",
        fontWeight: "bold",
      }}
    >
      ✅ {skill}
    </span>
  ))}
</div>

          <h3>❌ Missing Skills</h3>

         <div
  style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "10px",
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
          padding: "8px 16px",
          borderRadius: "20px",
          fontWeight: "bold",
        }}
      >
        ❌ {skill}
      </span>
    ))
  )}
</div>

          <h3>💡 Recommendation</h3>

          <div
  style={{
    marginTop: "15px",
    background: "rgba(37,99,235,0.15)",
    border: "1px solid rgba(59,130,246,0.4)",
    borderRadius: "12px",
    padding: "18px",
    lineHeight: "28px",
    color: "#e2e8f0",
    fontSize: "17px",
  }}
>
  💡 {analysis.recommendation}
</div>
        </div>
      )}
    </div>
  );
}

export default ResumeAnalysis;