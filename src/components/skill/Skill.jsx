const Skill = ({ skillArray }) => {
  return (
    <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
      {skillArray.map((skill) => (
        <li>
          <strong>{skill.title}</strong>: {skill.name}
        </li>
      ))}
    </ul>
  );
};

export default Skill;
