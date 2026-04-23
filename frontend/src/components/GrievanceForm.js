import React, { useState, useEffect } from "react";
import "../styles/GrievanceForm.css";

const GrievanceForm = ({ onSubmit, isLoading, initialData }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Academic"
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
        description: initialData.description,
        category: initialData.category
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    if (!initialData) {
      setFormData({ title: "", description: "", category: "Academic" });
    }
  };

  return (
    <div className="grievance-form-container">
      <h3>{initialData ? "Edit Grievance" : "Submit a Grievance"}</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Grievance Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Describe your grievance"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          required
        />
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="Academic">Academic</option>
          <option value="Hostel">Hostel</option>
          <option value="Transport">Transport</option>
          <option value="Other">Other</option>
        </select>
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Submitting..." : initialData ? "Update Grievance" : "Submit Grievance"}
        </button>
      </form>
    </div>
  );
};

export default GrievanceForm;
