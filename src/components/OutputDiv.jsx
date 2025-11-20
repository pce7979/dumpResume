import Certificate from "./certificate/Certificate";
import Education from "./education/Education";
import Projects from "./projects/Projects";
import Skill from "./skill/Skill";

const OutputDiv = ({
  skillArray,
  eduArray,
  proArray,
  certificate,
  currentName,
}) => {
  return (
    // name and other details sections.................................
    <div className="col-md-8">
      <h3 className="text-center text-primary-emphasis">{currentName}</h3>
      <div className="row d-flex justify-content-around text-primary">
        <div className="col-md-3">sheetalgupta@gmail.com</div>
        <div className="col-md-3">7897897897</div>
        <div className="col-md-3">linkedIn</div>
      </div>

      {/* professional summary section............................. */}
      <div className="d-flex justify-content-center flex-column">
        <h5 className="text-primary-emphasis">Professional Summary</h5>
        <hr className="m-0 p-0" />
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum animi
          porro maxime veniam tenetur distinctio iste optio nisi temporibus
          itaque sed repellendus tempore quae, sint, vitae, voluptas rem sequi.
          Voluptatum?
        </p>
      </div>

      {/* skill section............................. */}
      <div className="d-flex justify-content-center flex-column">
        <h5 className="text-primary-emphasis">Skills</h5>
        <hr className="m-0 p-0" />
        <Skill skillArray={skillArray} />
      </div>

      {/* education section................................. */}
      <div className="d-flex justify-content-center flex-column">
        <h5 className="text-primary-emphasis">Education</h5>
        <hr className="m-0 p-0" />
        <Education eduArray={eduArray} />
      </div>

      {/* Project section................................. */}
      <div className="d-flex justify-content-center flex-column">
        <h5 className="text-primary-emphasis">Projects</h5>
        <hr className="m-0 p-0" />
        <Projects proArray={proArray} />
      </div>

      {/* certification and achievements section..................... */}
      <div className="d-flex justify-content-center flex-column ">
        <h5 className="text-primary-emphasis">Certification & Achievements</h5>
        <hr className="m-0 p-0" />
        <Certificate certificate={certificate} />
      </div>
    </div>
  );
};

export default OutputDiv;
