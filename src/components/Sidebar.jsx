import React, { useState } from "react";




const Sidebar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top bar with Name (left) and Menu button (right) */}
      <div className="top_bar">
        <div className="brand">Sanjeev</div>
        <button className="menu_btn" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      {/* Sidebar */}
      <div className={`sidebar ${open ? "show" : ""}`}>
        <span className="close_btn" onClick={() => setOpen(false)}>✖</span>
        <a href="#home" onClick={() => setOpen(false)}>🏠 Home</a>
        <a href="#experience" onClick={() => setOpen(false)}>💼 Experience</a>
        <a href="#skills" onClick={() => setOpen(false)}>🛠 Skills</a>
        <a href="#projects" onClick={() => setOpen(false)}>📂 Projects</a>
        <a href="#certificate" onClick={() => setOpen(false)}>📜 Certificates</a>
        <a href="#contact" onClick={() => setOpen(false)}>📞 Contact</a>
      </div>
    </>
  );
};

export default Sidebar;
