import React, { useState, useEffect } from "react";

const StudentForm = ({ addStudent, updateStudent, editingStudent }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: ""
  });

  useEffect(() => {
    if (editingStudent) {
      setForm(editingStudent);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingStudent) {
      updateStudent(editingStudent._id, form);
    } else {
      addStudent(form);
    }

    setForm({ name: "", email: "", course: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
      <input name="course" value={form.course} onChange={handleChange} placeholder="Course" required />

      <button type="submit">
        {editingStudent ? "Update" : "Add"} Student
      </button>
    </form>
  );
};

export default StudentForm;