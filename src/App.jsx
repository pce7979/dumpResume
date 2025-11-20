import { useState } from "react";
import InputDiv from "./components/InputDiv";
import OutputDiv from "./components/OutputDiv";

const App = () => {
  // Temp states (InputDiv ke liye)....................................
  const [tempName, setTempName] = useState("");
  const [tempSkillArray, setTempSkillArray] = useState([]);

  // Final states (OutputDiv ke liye)......................................
  const [currentName, setCurrentName] = useState("");
  const [skillArray, setSkillArray] = useState([]);

  // Submit button function...................................................
  const handleSubmit = () => {
    setCurrentName(tempName);
    setSkillArray(tempSkillArray);
  };

  // Dummy data
  const educationArray = [
    { instituteName: "SSLNT", studyField: "BSc.Physics" },
  ];
  const projectArray = [
    { proTitle: "Login Page", aboutPro: "Created secure login system." },
    {
      proTitle: "Portfolio Website",
      aboutPro: "Created responsive portfolio website.",
    },
  ];
  const certificationArray = [
    "Advanced web development",
    "FreeCodeCamp",
    "Coding Course",
  ];

  return (
    <div className="row d-flex justify-content-center">
      <InputDiv
        setCurrentName={setTempName}
        setSkill={setTempSkillArray}
        skillArray={tempSkillArray}
        handleSubmit={handleSubmit}
      />

      <OutputDiv
        currentName={currentName}
        skillArray={skillArray}
        eduArray={educationArray}
        proArray={projectArray}
        certificate={certificationArray}
      />
    </div>
  );
};

export default App;
