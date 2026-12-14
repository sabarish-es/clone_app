import { useState } from "react";


function Student() {


  const [student, setStudent] = useState({
    name: "Arun",
    age: 21
  });


  return (
    <div>
      <h2>{student.name}</h2>
      <h2>{student.age}</h2>


      <button
        onClick={() =>
          setStudent({
            ...student,
            age: student.age + 1
          })
        }
      >
        Birthday
      </button>
    </div>
  );
}


export default Student;
