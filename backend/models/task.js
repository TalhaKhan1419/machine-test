const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  agentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  tasks: [
    {
      firstName: String,
      phone: String,
      notes: String
    }
  ]
});

module.exports = mongoose.model("Task", taskSchema);
