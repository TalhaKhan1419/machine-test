const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, 
    email: { type: String, required: true, unique: true },
    
    // 📱 Mobile with validation
    mobile: { 
      type: String, 
      required: [true, "Mobile number is required"],
      match: [/^\+[1-9]{1}[0-9]{7,14}$/, "Please enter a valid mobile number with country code (e.g. +919876543210)"]
    },

    password: { type: String, required: true, minlength: 6 },
    role: {
      type: String,
      enum: ["admin", "agent"],
      default: "agent", 
    },
  },
  { timestamps: true }
);

// Password hash
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

// JWT generator
userSchema.methods.generateJWT = function () {
  return jwt.sign(
    { id: this._id, role: this.role, email: this.email },
    process.env.JWT_SECRET || "your_jwt_secret",
    { expiresIn: "1d" }
  );
};

module.exports = mongoose.model("User", userSchema);
