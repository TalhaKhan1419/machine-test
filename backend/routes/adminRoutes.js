const express = require("express");
const router = express.Router();
const { registerValidation, addAgentValidation } = require("../validation/userValidation"); // ✅ dono import
const { login, signup, addAgent, getAgents, deleteAgent } = require("../controllers/adminController");
const upload = require("../middleware/upload");
const { uploadAndDistribute } = require("../controllers/uploadController");
const { protect } = require("../middleware/authmiddleware"); 
const { getAllAgentTasks } = require("../controllers/taskController");// ✅ import middleware

// ===========================
// Public Routes
// ===========================
router.post("/login", (req, res, next) => {
  console.log("📥 Request reached /api/admin/login route");
  next();
}, login);

router.post("/signup", registerValidation, signup);

// ===========================
// Protected Admin Routes
// ===========================
router.post("/add-agent", protect, addAgentValidation, addAgent); // ✅ validation added
router.get("/agents", protect, getAgents);
router.delete("/agents/:id", protect, deleteAgent);
// ✅ Route: Upload and distribute
router.post("/upload-csv", protect, upload.single("file"), uploadAndDistribute);
router.get("/all-tasks", protect, getAllAgentTasks); 

module.exports = router;
