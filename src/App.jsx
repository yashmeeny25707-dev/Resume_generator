import { useState } from "react";
import html2pdf from "html2pdf.js";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    about: "",
    skills: "",
    experience: "",
    education: "",
    projects: "",
  });

  const [activeTab, setActiveTab] = useState("form");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePrint = () => {
    const element = document.getElementById("resume");
    const opt = {
      margin: 0.5,
      filename: `${formData.name || "resume"}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };
    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">✦ Foliō</div>
          <p className="header-sub">Fill details · Preview · Download PDF</p>
        </div>
      </header>

      {/* MOBILE TABS */}
      <div className="tabs">
        <button className={activeTab === "form" ? "tab active" : "tab"} onClick={() => setActiveTab("form")}>Edit</button>
        <button className={activeTab === "preview" ? "tab active" : "tab"} onClick={() => setActiveTab("preview")}>Preview</button>
      </div>

      <div className="main-layout">
        {/* FORM */}
        <div className={`form-section ${activeTab === "form" ? "show" : "hide"}`}>
          <h2 className="section-title">Your Information</h2>

          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input name="name" placeholder="Full Name" onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Job Title</label>
              <input name="title" placeholder="Job Title" onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input name="email" placeholder="you@email.com" onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" placeholder="+91 987XX XXXXX" onChange={handleChange} />
            </div>
          </div>

          <div className="form-group">
            <label>Location</label>
            <input name="location" placeholder="Delhi, India" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>About Me</label>
            <textarea name="about" rows="3" placeholder="Write a short intro about yourself..." onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Skills <span className="hint">(comma separated)</span></label>
            <input name="skills" placeholder="React, CSS, JavaScript, Figma" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Experience</label>
            <textarea name="experience" rows="3" placeholder="Google | Frontend Dev | 2023–Present&#10;Built landing pages and dashboards" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Education</label>
            <textarea name="education" rows="2" placeholder="B.Tech CSE | Delhi University | 2024" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Projects</label>
            <textarea name="projects" rows="3" placeholder="Portfolio Site | React + CSS | Live link" onChange={handleChange} />
          </div>

          <button className="download-btn" onClick={handlePrint}>
            ↓ Download Resume as PDF
          </button>
        </div>

        {/* PREVIEW */}
        <div className={`preview-section ${activeTab === "preview" ? "show" : "hide"}`}>
          <div className="resume" id="resume">
            <div className="resume-top">
              <div className="resume-name-block">
                <h1>{formData.name || "Your Name"}</h1>
                <h3>{formData.title || "Your Job Title"}</h3>
              </div>
              <div className="resume-contact">
                {formData.email && <span>✉ {formData.email}</span>}
                {formData.phone && <span>✆ {formData.phone}</span>}
                {formData.location && <span>◎ {formData.location}</span>}
              </div>
            </div>

            {formData.about && (
              <div className="resume-block">
                <h4>About</h4>
                <p>{formData.about}</p>
              </div>
            )}

            {formData.skills && (
              <div className="resume-block">
                <h4>Skills</h4>
                <div className="skills-wrap">
                  {formData.skills.split(",").map((s, i) => (
                    <span key={i} className="skill-tag">{s.trim()}</span>
                  ))}
                </div>
              </div>
            )}

            {formData.experience && (
              <div className="resume-block">
                <h4>Experience</h4>
                {formData.experience.split("\n").map((line, i) => (
                  <p key={i} className="resume-line">{line}</p>
                ))}
              </div>
            )}

            {formData.education && (
              <div className="resume-block">
                <h4>Education</h4>
                {formData.education.split("\n").map((line, i) => (
                  <p key={i} className="resume-line">{line}</p>
                ))}
              </div>
            )}

            {formData.projects && (
              <div className="resume-block">
                <h4>Projects</h4>
                {formData.projects.split("\n").map((line, i) => (
                  <p key={i} className="resume-line">{line}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;