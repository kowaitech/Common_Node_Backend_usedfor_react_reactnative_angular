const express = require("express");
const router = express.Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");

// REGISTER
router.post("/register", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json({ message: "User registered successfully" });
});

// LOGIN
router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) {
    return res.status(401).json({ message: "Invalid user" });
  }

  const token = jwt.sign({ id: user._id }, "secretkey", {
    expiresIn: "1h",
  });

  res.json({ token });
});

//  VERIFY TOKEN API

router.get("/verify-token", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: "Token missing" });
  }
  const token = authHeader.split(" ")[1]; 
  console.log("Auth Header:", req.headers.authorization);
  console.log("Extracted Token:", token);

  try {
    const decoded = jwt.verify(token, "secretkey");
    res.json({
      valid: true,
      userId: decoded.id,
    });
  } catch (err) {
    res.status(401).json({
      valid: false,
      message: "Invalid or expired token",
    });
  }
});


module.exports = router;
