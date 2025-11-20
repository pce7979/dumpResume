import React from "react";

const Education = ({ eduArray }) => {
  return (
    <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
      {eduArray.map((education) => (
        <li>
          <div>{education.instituteName}</div>
          <div>{education.studyField}</div>
        </li>
      ))}
    </ul>
  );
};

export default Education;
