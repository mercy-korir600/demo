"use client";
import { useState } from "react";

// Data type
type Student = {
  id: number;
  name: string;
  course: string;
};

export default function StudentsPage() {

  // Hook with datatype
  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: "John Doe", course: "Computer Science" },
    { id: 2, name: "Mary Jane", course: "Information Technology" }
  ]);

  const [name, setName] = useState<string>("");
  const [course, setCourse] = useState<string>("");

  const addStudent = () => {
    const newStudent: Student = {
      id: students.length + 1,
      name: name,
      course: course
    };

    setStudents([...students, newStudent]);
    setName("");
    setCourse("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Students List</h1>

      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <button onClick={addStudent}>Add Student</button>

      <ul>
        {students.map((student) => (
          <li key={student.id}>
            {student.name} - {student.course}
          </li>
        ))}
      </ul>
    </div>
  );
}