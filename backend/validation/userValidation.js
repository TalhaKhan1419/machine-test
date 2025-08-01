const { body } = require("express-validator");

exports.registerValidation = [
  body("name")
    .notEmpty()
    .withMessage("Name is required"),

  body("email")
    .isEmail()
    .withMessage("Please enter a valid email")
    .normalizeEmail(),

  body("mobile")
    .matches(/^\+[1-9]{1}[0-9]{1,3}[0-9]{10}$/)
    .withMessage("Please enter a valid mobile number with country code and 10 digits (e.g. +911234567890)"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
];

// Add Agent Validation (same rules, but separate export for clarity)
exports.addAgentValidation = [
  body("name").notEmpty().withMessage("Agent name is required"),
  body("email").isEmail().withMessage("Please enter a valid email").normalizeEmail(),
  body("mobile")
    .matches(/^\+[1-9]{1}[0-9]{1,3}[0-9]{10}$/)
    .withMessage("Please enter a valid mobile number with country code and 10 digits (e.g. +911234567890)"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
];