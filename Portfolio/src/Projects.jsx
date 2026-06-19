function Projects({ projects }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Projects</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        {projects.map((project, index) => (
          <div
            key={index}
            className="project-card"
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;