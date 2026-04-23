import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import GrievanceForm from "./GrievanceForm";
import GrievanceList from "./GrievanceList";
import {
  createGrievance,
  getGrievances,
  updateGrievance,
  deleteGrievance,
  searchGrievance
} from "../services/api";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const [grievances, setGrievances] = useState([]);
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editingGrievance, setEditingGrievance] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const studentData = localStorage.getItem("student");
    if (!studentData) {
      navigate("/login");
      return;
    }
    setStudent(JSON.parse(studentData));
    fetchGrievances();
  }, [navigate]);

  const fetchGrievances = async () => {
    setLoading(true);
    try {
      const res = await getGrievances();
      setGrievances(res.data);
    } catch (err) {
      console.error("Error fetching grievances:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      if (editingGrievance) {
        await updateGrievance(editingGrievance._id, formData);
        setEditingGrievance(null);
      } else {
        await createGrievance(formData);
      }
      fetchGrievances();
    } catch (err) {
      console.error("Error submitting grievance:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await deleteGrievance(id);
      fetchGrievances();
    } catch (err) {
      console.error("Error deleting grievance:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (grievance) => {
    setEditingGrievance(grievance);
    window.scrollTo(0, 0);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      fetchGrievances();
      return;
    }
    setLoading(true);
    try {
      const res = await searchGrievance(searchQuery);
      setGrievances(res.data);
    } catch (err) {
      console.error("Error searching:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("student");
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-content">
          <h1>🎓 Student Grievance Management System</h1>
          <div className="navbar-right">
            {student && <span className="welcome">Welcome, {student.name}!</span>}
            <button className="btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="search-container">
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search grievances by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit">Search</button>
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  fetchGrievances();
                }}
                className="btn-reset"
              >
                Clear
              </button>
            )}
          </form>
        </div>

        <GrievanceForm
          onSubmit={handleSubmit}
          isLoading={loading}
          initialData={editingGrievance}
        />

        {editingGrievance && (
          <button
            className="btn-cancel-edit"
            onClick={() => setEditingGrievance(null)}
          >
            Cancel Edit
          </button>
        )}

        <GrievanceList
          grievances={grievances}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isLoading={loading}
        />
      </div>
    </div>
  );
};

export default Dashboard;
