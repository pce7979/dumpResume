import React from "react";

const Projects = ({ proArray }) => {
  return (
    <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
      {proArray.map((project) => (
        <li>
          <div>
            <strong>{project.proTitle}</strong>
          </div>
          <div>{project.aboutPro}</div>
        </li>
      ))}
    </ul>
  );
};

export default Projects;
