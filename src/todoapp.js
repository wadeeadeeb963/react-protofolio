import { useState } from "react";

export default function Todoapp() {
  const [student, setStudent] = useState("");
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);

  function handleAddOrUpdate() {
    if (student.trim() === "") return;

    if (editId === null) {
      const newStudent = {
        id: Date.now(),
        name: student,
      };
      setStudents([...students, newStudent]);
    } else {
      const updatedStudents = students.map((stu) =>
        stu.id === editId
          ? { ...stu, name: student }
          : stu
      );
      setStudents(updatedStudents);
      setEditId(null);
    }

    setStudent("");
  }

  function handleDelete(idToDelete) {
    setStudents(
      students.filter((stu) => stu.id !== idToDelete)
    );
  }

  return (
    <div>
      <h2>Student Manager</h2>

      <input
        value={student}
        onChange={(e) => setStudent(e.target.value)}
        placeholder="اكتب اسم الطالب"
      />

      <button onClick={handleAddOrUpdate}>
        {editId === null ? "إضافة طالب" : "حفظ التعديل"}
      </button>

      <ul>
        {students.map((stu) => (
          <li key={stu.id}>
            {stu.name}
            <button onClick={() => {
              setStudent(stu.name);
              setEditId(stu.id);
            }}>
              ✏️
            </button>
            <button onClick={() => handleDelete(stu.id)}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}