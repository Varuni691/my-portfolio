const skillGroups = [
  {
    title: "Frontend",
    skills: ["React.js", "JavaScript", "HTML5", "CSS3"]
  },
  {
    title: "Backend",
    skills: ["Java", "Spring Boot"]
  },
  {
    title: "Databases",
    skills: ["MySQL", "SQL", "Relational Data Modelling", "MongoDB"]
  },
  {
    title: "Programming Languages",
    skills: ["Java", "C"]
  },
  {
    title: "Core Computer Science",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS", "OS", "CN"]
  },
  {
    title: "Tools & AI Tooling",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "GitHub Copilot",
      "ChatGPT",
      "Claude"
    ]
  }
];

function SkillCard(props) {
  return (
    <div className="skill-card">
      <h3>{props.title}</h3>

      <div className="skill-list">
        {props.skills.map((skill, index) => (
          <span key={index} className="skill-item">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <h2>Technical Skills</h2>
      <p className="section-subtitle">
        Technologies and concepts I work with and continue to develop.
      </p>

      <div className="skills-container">
        {skillGroups.map((group, index) => (
          <SkillCard
            key={index}
            title={group.title}
            skills={group.skills}
          />
        ))}
      </div>
    </section>
  );
}

export default Skills;