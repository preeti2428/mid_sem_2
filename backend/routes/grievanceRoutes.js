const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  createGrievance,
  getAllGrievances,
  getGrievanceById,
  updateGrievance,
  deleteGrievance,
  searchGrievance
} = require("../controllers/grievanceController");

// All grievance routes require authentication
router.post("/", authMiddleware, createGrievance);
router.get("/", authMiddleware, getAllGrievances);
router.get("/search", authMiddleware, searchGrievance);
router.get("/:id", authMiddleware, getGrievanceById);
router.put("/:id", authMiddleware, updateGrievance);
router.delete("/:id", authMiddleware, deleteGrievance);

module.exports = router;
