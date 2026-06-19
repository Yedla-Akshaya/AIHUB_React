function Skills({ skills }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Skills</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
        }}
      >
        {skills.map((skill, index) => (
          <div
            key={index}
            className="skill-card"
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;