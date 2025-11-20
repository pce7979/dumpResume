import React from "react";

const Certificate = ({ certificate }) => {
  return <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
    {certificate.map((certName) => (
      <li>{certName}</li>
    ))}
  </ul>;
};

export default Certificate;
