import { useRef } from "react";
import { ImCross } from "react-icons/im";

const InputDiv = ({ setCurrentName, setSkill, skillArray, handleSubmit }) => {
  const nameValue = useRef();
  const skillTopicValue = useRef();
  const skillValue = useRef();

  // Add skill to temp array
  const skillHandler = () => {
    const topic = skillTopicValue.current.value;
    const skill = skillValue.current.value;

    if (topic && skill) {
      setSkill([...skillArray, { title: topic, name: skill }]);
      skillTopicValue.current.value = "";
      skillValue.current.value = "";
    }
  };

  // Update temp name
  const valueHandler = () => {
    setCurrentName(nameValue.current.value);
  };

  return (
    <div className="col-md-4 border border-1 border-dark-subtle rounded-1 p-3">
      <form>
        <div className="mb-3">
          <label>Name</label>
          <input type="text" className="form-control" ref={nameValue} />
        </div>

        <div className="d-flex flex-column">
          <div className="d-flex mb-2">
            <input
              type="text"
              placeholder="topic"
              className="form-control mx-2"
              ref={skillTopicValue}
            />
            <input
              type="text"
              placeholder="skill"
              className="form-control"
              ref={skillValue}
            />
          </div>

          {/* Live preview in InputDiv */}
          <div
            style={{
              border: "1px dashed blue",
              padding: "5px",
              marginBottom: "10px",
            }}
          >
            {skillArray.map((s, idx) => (
              <div
                key={idx}
                className="d-flex justify-content-between bg-success text-light p-1 mb-1"
              >
                <span>{s.title}</span>
                <span>{s.name}</span>
                <ImCross />
              </div>
            ))}
          </div>

          <button
            type="button"
            className="btn btn-primary mb-2"
            onClick={skillHandler}
          >
            Add Skill
          </button>

          <button
            type="button"
            className="btn btn-warning mt-2"
            onClick={handleSubmit}
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputDiv;
