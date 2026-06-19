import React, { useState } from 'react';
import './App.css';

function App() {
  // State to track which project category to show
  const [filter, setFilter] = useState('All');

  // Sample data for your projects
  const projectsData = [
    { id: 1, title: "E-Commerce Cart", category: "React", desc: "A functional shopping cart using React hooks." },
    { id: 2, title: "Weather Dashboard", category: "React", desc: "Real-time weather fetching app using a REST API." },
    { id: 3, title: "Landing Page", category: "UI/UX", desc: "A minimalist, responsive landing page." },
    { id: 4, title: "Todo App", category: "React", desc: "Classic state management project with local storage." },
  ];

  // Filter projects based on the selected button
  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(proj => proj.category === filter);

  return (
    <div className="portfolio">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">Developer.</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Home / Hero Section */}
      <section id="home" className="section hero-section">
        <h1>Hi, I'm a React Developer</h1>
        <p>Building clean, elegant, and functional web experiences.</p>
        <a href="#projects" className="cta-btn">View My Work</a>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section standard-section">
        <h2>Skills</h2>
        <div className="skills-grid">
          <div className="skill-item">React.js</div>
          <div className="skill-item">JavaScript (ES6+)</div>
          <div className="skill-item">HTML5 & CSS3</div>
          <div className="skill-item">Git & GitHub</div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section standard-section">
        <h2>Projects</h2>
        
        {/* Toggle / Filter Buttons */}
        <div className="filter-buttons">
          <button 
            className={filter === 'All' ? 'active-btn' : 'filter-btn'} 
            onClick={() => setFilter('All')}
          >
            All Projects
          </button>
          <button 
            className={filter === 'React' ? 'active-btn' : 'filter-btn'} 
            onClick={() => setFilter('React')}
          >
            React Only
          </button>
        </div>

        {/* Dynamic Project Display */}
        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <span className="project-tag">{project.category}</span>
              <p>{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section standard-section">
        <h2>Get In Touch</h2>
        <p>I am currently looking for new opportunities. Let's build something together.</p>
        <a href="mailto:your.email@example.com" className="email-link">your.email@example.com</a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;