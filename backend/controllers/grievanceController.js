const Grievance = require("../models/grievance");

// Create grievance
const createGrievance = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    const studentId = req.studentId;

    if (!title || !description || !category) {
      return res.status(400).json({ error: "Please provide title, description, and category" });
    }

    const grievance = new Grievance({
      studentId,
      title,
      description,
      category
    });

    await grievance.save();
    res.status(201).json({ message: "Grievance submitted successfully", grievance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all grievances for logged-in student
const getAllGrievances = async (req, res) => {
  try {
    const studentId = req.studentId;
    const grievances = await Grievance.find({ studentId }).sort({ date: -1 });
    res.json(grievances);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get grievance by ID
const getGrievanceById = async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({ error: "Grievance not found" });
    }

    // Check if the grievance belongs to the logged-in student
    if (grievance.studentId.toString() !== req.studentId) {
      return res.status(403).json({ error: "Unauthorized access" });
    }

    res.json(grievance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update grievance
const updateGrievance = async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({ error: "Grievance not found" });
    }

    // Check if the grievance belongs to the logged-in student
    if (grievance.studentId.toString() !== req.studentId) {
      return res.status(403).json({ error: "Unauthorized access" });
    }

    const { title, description, category, status } = req.body;

    if (title) grievance.title = title;
    if (description) grievance.description = description;
    if (category) grievance.category = category;
    if (status) grievance.status = status;
    grievance.updatedAt = Date.now();

    await grievance.save();
    res.json({ message: "Grievance updated successfully", grievance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete grievance
const deleteGrievance = async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({ error: "Grievance not found" });
    }

    // Check if the grievance belongs to the logged-in student
    if (grievance.studentId.toString() !== req.studentId) {
      return res.status(403).json({ error: "Unauthorized access" });
    }

    await Grievance.findByIdAndDelete(req.params.id);
    res.json({ message: "Grievance deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Search grievance by title
const searchGrievance = async (req, res) => {
  try {
    const { title } = req.query;
    const studentId = req.studentId;

    if (!title) {
      return res.status(400).json({ error: "Please provide a title to search" });
    }

    const grievances = await Grievance.find({
      studentId,
      title: { $regex: title, $options: "i" }
    });

    res.json(grievances);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  createGrievance,
  getAllGrievances,
  getGrievanceById,
  updateGrievance,
  deleteGrievance,
  searchGrievance
};
