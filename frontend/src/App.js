import React, { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import { getStudents, addStudent, deleteStudent, updateStudent } from "./services/api";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAdd = async (data) => {
    await addStudent(data);
    fetchStudents();
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    fetchStudents();
  };

  const handleUpdate = async (id, data) => {
    await updateStudent(id, data);
    setEditingStudent(null);
    fetchStudents();
  };

  return (
    <div>
      <h2>Student Management System</h2>

      <StudentForm
        addStudent={handleAdd}
        updateStudent={handleUpdate}
        editingStudent={editingStudent}
      />

      <StudentList
        students={students}
        deleteStudent={handleDelete}
        setEditingStudent={setEditingStudent}
      />
    </div>
  );
}

export default App;