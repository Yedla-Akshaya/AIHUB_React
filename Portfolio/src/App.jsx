import React, { useState } from 'react';
import './App.css';

function App() {

  const [filter, setFilter] = useState('All');

  const projectsData = [
    {
      id: 1,
      title: "NeoLibrary",
      category: "React",
      desc: "A digital library management system that allows users to browse, search and manage books efficiently."
    },
    {
      id: 2,
      title: "Restaurant Management System",
      category: "React",
      desc: "A restaurant application used to manage menus, customer orders and table reservations."
    },
    {
      id: 3,
      title: "Student Dashboard",
      category: "React",
      desc: "Displays student profiles, attendance, academic progress and performance reports."
    },
    {
      id: 4,
      title: "Product Card Application",
      category: "React",
      desc: "Displays product details with discounts, wishlist functionality and stock availability."
    },
    {
      id: 5,
      title: "Course Enrollment Application",
      category: "React",
      desc: "Allows students to enroll in courses and manage registrations dynamically."
    }
  ];

  const filteredProjects =
    filter === 'All'
      ? projectsData
      : projectsData.filter(
          (proj) => proj.category === filter
        );

  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">Developer.</div>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="section hero-section">
        <h1>
          Hi, I'm a <span>React Developer</span>
        </h1>

        <p>
          Building clean, elegant and functional web
          experiences.
        </p>

        <a href="#projects" className="cta-btn">
          View My Work
        </a>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="section standard-section"
      >
        <h2>Skills</h2>

        <div className="skills-grid">

          <div className="skill-box">React JS</div>

          <div className="skill-box">
            JavaScript
          </div>

          <div className="skill-box">
            HTML5
          </div>

          <div className="skill-box">
            CSS3
          </div>

          <div className="skill-box">
            Tailwind CSS
          </div>

          <div className="skill-box">
            Java
          </div>

          <div className="skill-box">
            Python
          </div>

          <div className="skill-box">
            C Programming
          </div>

          <div className="skill-box">
            Git & GitHub
          </div>

        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="section standard-section"
      >
        <h2>Projects</h2>

        <div className="filter-buttons">

          <button
            className={
              filter === 'All'
                ? 'active-btn'
                : 'filter-btn'
            }
            onClick={() => setFilter('All')}
          >
            All Projects
          </button>

          <button
            className={
              filter === 'React'
                ? 'active-btn'
                : 'filter-btn'
            }
            onClick={() => setFilter('React')}
          >
            React Projects
          </button>

        </div>

        <div className="projects-grid">

          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="project-card"
            >
              <h3>{project.title}</h3>

              <span className="project-tag">
                {project.category}
              </span>

              <p>{project.desc}</p>
            </div>
          ))}

        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="section standard-section"
      >
        <h2>Get In Touch</h2>

        <p>
          I am currently looking for new
          opportunities. Let's build something
          together.
        </p>

        <a
          href="mailto:your.email@example.com"
          className="email-link"
        >
          your.email@example.com
        </a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          &copy; {new Date().getFullYear()} All
          rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;