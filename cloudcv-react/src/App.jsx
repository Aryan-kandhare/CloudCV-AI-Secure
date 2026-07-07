import { useState, useEffect } from "react";
import axios from "axios";
import ResumeAnalysis from "./ResumeAnalysis";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [skills, setSkills] = useState("");
  const [resume, setResume] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
const [editName, setEditName] = useState("");
const [editEmail, setEditEmail] = useState("");
const [editSkills, setEditSkills] = useState("");

  const deleteCandidate = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this candidate?"
  );

  if (!confirmDelete) return;

  try {
    const response = await axios.delete(
      `http://localhost:5000/candidate/${id}`
    );

    alert(response.data.message);

    fetchCandidates();
  } catch (error) {
    console.error(error);
    alert("Failed to delete candidate");
  }
};

const startEditing = (candidate) => {
  alert("Edit button clicked!");

  console.log(candidate);

  setEditingId(candidate.id);
  setEditName(candidate.name);
  setEditEmail(candidate.email);
  setEditSkills(candidate.skills);
};

  const fetchCandidates = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/candidates"
      );

      setCandidates(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    
    const formData = new FormData();

    formData.append("name", name);
    formData.append("email", email);
    formData.append("skills", skills);

    if (resume) {
      formData.append("resume", resume);
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      


      alert(response.data.message);

      fetchCandidates();

      setName("");
      setEmail("");
      setSkills("");
      setResume(null);
    } catch (error) {
      console.error(error);
      alert("Error connecting to backend");
    }
  };

  const updateCandidate = async () => {
  try {
    const response = await axios.put(
      `http://localhost:5000/candidate/${editingId}`,
      {
        name: editName,
        email: editEmail,
        skills: editSkills,
      }
    );

    alert(response.data.message);

    setEditingId(null);

    fetchCandidates();
  } catch (error) {
    console.error(error);
    alert("Update failed");
  }
};

  const inputStyle = {
    padding: "15px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(255,255,255,0.05)",
    color: "white",
    fontSize: "16px",
    outline: "none",
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f172a 0%, #111827 40%, #1e3a8a 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "700px",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(15px)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: "25px",
          padding: "40px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
          color: "white",
        }}
      >
        <h1
  style={{
    textAlign: "center",
    fontSize: "3.4rem",
    fontWeight: "800",
    letterSpacing: "1px",
    marginBottom: "20px",
    color: "#ffffff",
    textShadow: "0 0 20px rgba(59,130,246,0.6)",
  }}
>
  ☁️ CloudCV AI Secure
</h1>

        <h2
  style={{
    textAlign: "center",
    color: "#60a5fa",
    fontWeight: "600",
    letterSpacing: "0.5px",
    marginBottom: "20px",
  }}
>
  AI-Powered Resume Intelligence Platform
</h2>
       <p
  style={{
    textAlign: "center",
    color: "#cbd5e1",
    lineHeight: "28px",
    fontSize: "17px",
    marginBottom: "35px",
  }}
>
  Upload resumes, detect technical skills, calculate AI resume scores,
  generate intelligent recommendations, and securely manage candidates
  using Cloud Computing technologies.
</p>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <input
            type="text"
            placeholder="Candidate Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Skills (AWS, Linux, React, MySQL...)"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            required
            style={inputStyle}
          />

          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setResume(e.target.files[0])}
            style={{
              color: "white",
              padding: "10px",
            }}
          />

          <button
            type="submit"
            style={{
              padding: "15px",
              background:
                "linear-gradient(90deg,#2563eb,#3b82f6,#60a5fa)",
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            🚀 Submit Resume
          </button>
        </form>

        {editingId && (
  <div
    style={{
      marginBottom: "30px",
      padding: "20px",
      border: "2px solid #3b82f6",
      borderRadius: "12px",
      background: "rgba(255,255,255,0.08)",
    }}
  >
    <h2>Edit Candidate</h2>

    <input
      type="text"
      value={editName}
      onChange={(e) => setEditName(e.target.value)}
      style={{ ...inputStyle, width: "100%", marginBottom: "15px" }}
    />

    <input
      type="email"
      value={editEmail}
      onChange={(e) => setEditEmail(e.target.value)}
      style={{ ...inputStyle, width: "100%", marginBottom: "15px" }}
    />

    <input
      type="text"
      value={editSkills}
      onChange={(e) => setEditSkills(e.target.value)}
      style={{ ...inputStyle, width: "100%", marginBottom: "15px" }}
    />

    <button onClick={updateCandidate}>
      💾 Save Changes
    </button>

    <button
      onClick={() => setEditingId(null)}
      style={{ marginLeft: "10px" }}
    >
      Cancel
    </button>
  </div>
)}

 
<ResumeAnalysis />

 <h2 style={{ marginTop: "30px" }}>Candidates</h2>

        <input
  type="text"
  placeholder="🔍 Search by Name, Email or Skills..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    marginBottom: "20px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(255,255,255,0.05)",
    color: "white",
    fontSize: "16px",
    outline: "none",
  }}
/>

      {candidates
  .filter((candidate) => {
    const searchText = search.toLowerCase();

    return (
      candidate.name.toLowerCase().includes(searchText) ||
      candidate.email.toLowerCase().includes(searchText) ||
      candidate.skills.toLowerCase().includes(searchText)
    );
  })
  .map((candidate) => (

          <div
            key={candidate.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginTop: "10px",
              borderRadius: "10px",
            }}
          >
            <p>
  <strong>Name:</strong> {candidate.name}
</p>

<p>
  <strong>Email:</strong> {candidate.email}
</p>

<p>
  <strong>Skills:</strong> {candidate.skills}
</p>

<p>
  <strong>Resume:</strong>{" "}
  {candidate.resume ? (
    <>
      {candidate.resume}
      <br />
      <a
        href={`http://localhost:5000/uploads/${candidate.resume}`}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: "#60a5fa",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        📄 View Resume
      </a>
    </>
  ) : (
    "No Resume Uploaded"
  )}
</p>


<button
  onClick={() => startEditing(candidate)}
  style={{
    marginTop: "15px",
    marginRight: "10px",
    padding: "10px 20px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  }}
>
  ✏️ Edit Candidate
</button>

<button
  onClick={() => deleteCandidate(candidate.id)}
  style={{
    marginTop: "15px",
    padding: "10px 20px",
    background: "#dc2626",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  }}
>
  🗑 Delete Candidate
</button>

          </div>
        ))}
      </div>
    </div>
  );
  
}

export default App;
