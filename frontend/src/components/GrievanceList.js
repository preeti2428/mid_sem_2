import React from "react";
import "../styles/GrievanceList.css";

const GrievanceList = ({ grievances, onEdit, onDelete, isLoading }) => {
  if (isLoading) {
    return <div className="loading">Loading grievances...</div>;
  }

  if (grievances.length === 0) {
    return <div className="no-grievances">No grievances submitted yet.</div>;
  }

  const getStatusClass = (status) => {
    return status === "Resolved" ? "status-resolved" : "status-pending";
  };

  const getCategoryClass = (category) => {
    return `category-${category.toLowerCase()}`;
  };

  return (
    <div className="grievances-container">
      <h3>Your Grievances</h3>
      <div className="grievances-list">
        {grievances.map((grievance) => (
          <div key={grievance._id} className="grievance-card">
            <div className="grievance-header">
              <h4>{grievance.title}</h4>
              <span className={`badge ${getStatusClass(grievance.status)}`}>
                {grievance.status}
              </span>
            </div>
            <p className="grievance-description">{grievance.description}</p>
            <div className="grievance-meta">
              <span className={`category ${getCategoryClass(grievance.category)}`}>
                {grievance.category}
              </span>
              <span className="date">
                {new Date(grievance.date).toLocaleDateString()}
              </span>
            </div>
            <div className="grievance-actions">
              <button
                className="btn-edit"
                onClick={() => onEdit(grievance)}
              >
                Edit
              </button>
              <button
                className="btn-delete"
                onClick={() => {
                  if (window.confirm("Are you sure?")) {
                    onDelete(grievance._id);
                  }
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GrievanceList;
