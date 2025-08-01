const User = require("../models/user");
const { validationResult } = require("express-validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// =========================
// Signup (default agent, manual admin promotion in DB)
// =========================
exports.signup = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, mobile, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "User already exists" });
    }

    const newUser = new User({
      name,
      email,
      mobile,
      password, // ✅ plain password save karo, model hash kar lega
      role: "agent",
    });

    await newUser.save();

    res.status(201).json({
      msg: "Signup successful",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        mobile: newUser.mobile,
        role: newUser.role,
      },
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ msg: "Server error" });
  }
};

// =========================
// Login (Admin or Agent)
// =========================
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    console.log("📥 Login request received");
    console.log("👉 Email from request:", email);
    console.log("👉 Password from request:", password);

    const user = await User.findOne({ email });
     
    if (!user)
      {
        console.log("❌ No user found with this email in DB");
        return res.status(400).json({ msg: "Invalid credentials" });
      } 

    const isMatch = await bcrypt.compare(password, user.password);
     console.log("👉 Password match result:", isMatch);
    if (!isMatch)
      {
          console.log("❌ Passwords do not match. Entered:", password, " | Stored hash:", user.password);
         return res.status(400).json({ msg: "Invalid credentials" });
      }

    const token = user.generateJWT();

    res.json({
      msg: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      redirectUrl: user.role === "admin" ? "/admin/dashboard" : "/agent/panel",
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ msg: "Server error" });
  }
};

// =========================
// Add Agent (Admin only)
// =========================
exports.addAgent = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, mobile, password } = req.body;

  try {
    const existingAgent = await User.findOne({ email });
    if (existingAgent) {
      return res.status(400).json({ msg: "Agent already exists" });
    }

    const newAgent = new User({
      name,
      email,
      mobile,
      password, // ✅ plain password, model hash karega
      role: "agent",
    });

    await newAgent.save();

    res.status(201).json({
      msg: "Agent created successfully",
      agent: {
        id: newAgent._id,
        name: newAgent.name,
        email: newAgent.email,
        mobile: newAgent.mobile,
      },
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ msg: "Server error" });
  }
};

// =========================
// Get Agents (Admin only)
// =========================
exports.getAgents = async (req, res) => {
  try {
    const agents = await User.find({ role: "agent" }).select("-password");
    res.json(agents);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ msg: "Server error" });
  }
};

// =========================
// Delete Agent (Admin only)
// =========================
exports.deleteAgent = async (req, res) => {
  try {
    const agent = await User.findOne({ _id: req.params.id, role: "agent" });
    if (!agent) {
      return res.status(404).json({ msg: "Agent not found" });
    }

    await User.findByIdAndDelete(agent._id);

    res.json({ msg: "Agent deleted successfully" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ msg: "Server error" });
  }
};
