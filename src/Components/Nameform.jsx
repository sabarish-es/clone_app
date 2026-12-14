import { useState } from "react";

function NameForm() {

  const [name, setName] = useState("");

  return (
    <div>
      <h2>Student Name Form</h2>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />


      <h3>Your Name: {name}</h3>
    </div>
  );
}


export default NameForm;
