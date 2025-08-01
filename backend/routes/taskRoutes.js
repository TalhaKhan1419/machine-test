const express = require("express");
const router = express.Router();
const { getAgentTasks } = require("../controllers/taskController");
const { protect } = require("../middleware/authmiddleware");  // ✅ yahan protect lo

// agent apne tasks fetch karega
router.get("/my-tasks", protect, getAgentTasks);
  // ✅ yahan protect use karo

module.exports = router;
