import { useMemo, useState } from "react";

const students = ["Arun", "Kumar", "Priya", "Ravi", "Divya", "Sabarish"];

function UseMemoExample() {
  const [search, setSearch] = useState("");

  const filteredStudents = useMemo(() => {
    console.log("Filtering student list...");
    return students.filter((student) =>
      student.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <section className="example">
      <h2>6. useMemo - Remember calculated values</h2>
      <p>Example: Search for a student. Filtering runs again when search changes.</p>
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search student"
      />
      <ul>
        {filteredStudents.map((student) => (
          <li key={student}>{student}</li>
        ))}
      </ul>
      {filteredStudents.length === 0 && <p>No students found.</p>}
    </section>
  );
}

export default UseMemoExample;
