import MemberCard from "./MemberCard";

function App() {
  const team = [
    {
      name: "Adhi",
      role: "Frontend Developer",
      skills: ["React", "HTML", "CSS"]
    },
    {
      name: "Rahul",
      role: "Backend Developer",
      skills: ["Node.js", "Express", "MongoDB"]
    },
    {
      name: "Priya",
      role: "UI Designer",
      skills: ["Figma", "Photoshop"]
    },
    {
      name: "Kiran",
      role: "Full Stack Developer",
      skills: ["React", "Node.js"]
    }
  ];

  return (
    <div>
      <h1>Our Team</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "20px"
      }}>
        {team.map((member, index) => (
          <MemberCard
            key={index}
            name={member.name}
            role={member.role}
            skills={member.skills}
          />
        ))}
      </div>
    </div>
  );
}

export default App;