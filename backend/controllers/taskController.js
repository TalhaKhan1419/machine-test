const Task = require("../models/task");

// ✅ Agent - Get only his/her tasks
exports.getAgentTasks = async (req, res) => {
  try {
    const agentId = req.user.id; // JWT middleware se aya hai

    const taskDocs = await Task.find({ agentId }).populate("agentId", "name email");

    if (!taskDocs || taskDocs.length === 0) {
      return res.status(404).json({ msg: "No tasks assigned to you yet" });
    }

    // Merge sab tasks ek array me
    const tasks = taskDocs.flatMap(doc => doc.tasks);

    res.json({
      msg: "Your tasks fetched successfully",
      agent: {
        id: req.user.id,
        name: taskDocs[0].agentId?.name,
        email: taskDocs[0].agentId?.email,
      },
      tasks
    });
  } catch (err) {
    console.error("❌ Error in getAgentTasks:", err.message);
    res.status(500).json({ msg: "Server error, please try again later" });
  }
};


// ✅ Admin - Get tasks of ALL agents
exports.getAllAgentTasks = async (req, res) => {
  try {
    // Sirf admin ke liye allow karna hai
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Access denied: Only admin can view all tasks" });
    }

    const allTasks = await Task.find().populate("agentId", "name email");

    if (!allTasks || allTasks.length === 0) {
      return res.status(404).json({ msg: "No tasks found for any agent" });
    }

    // 🔑 Direct array return karo so that frontend me res.data.tasks chale
    res.json({
      tasks: allTasks.map(doc => ({
        agent: {
          id: doc.agentId._id,
          name: doc.agentId.name,
          email: doc.agentId.email,
        },
        tasks: doc.tasks
      }))
    });
  } catch (err) {
    console.error("❌ Error in getAllAgentTasks:", err.message);
    res.status(500).json({ msg: "Server error, please try again later" });
  }
};
