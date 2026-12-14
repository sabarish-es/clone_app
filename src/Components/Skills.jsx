import { useState } from "react";


function Skills() {


  const [skills, setSkills] = useState([
    "HTML", "CSS"
  ]);


  const addSkill = () => {
    setSkills([...skills, "JavaScript"]);
  };


  const removeSkill = (index) => {
    setSkills(
        skills.filter((item, i) => i !== index));
  };


  return (
    <div>
      <h2>My Skills</h2>


      <button onClick={addSkill}>
        Add Skill
      </button>


      {skills.map((skill,index) => (
        <p key={index}>
          {skill}
          <button onClick={() => removeSkill(index)}>
            Delete
          </button>
        </p>
      ))}
    </div>
  );
}


export default Skills;
