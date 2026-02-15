const adminRoutes = require("./routes/adminRoutes")
const facultyRoutes = require("./routes/facultyRoutes");
const studentRoutes = require("./routes/studentRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const roleMiddleware = require("./middleware/roleMiddleware");

console.log("Server file is executing...");

const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/student", studentRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/faculty", facultyRoutes);


app.get("/", (req, res) => {
  res.send("SSPAS Backend Running Successfully 🚀");
});

app.get("/api/student/dashboard",
  authMiddleware,
  roleMiddleware("student"),
  (req, res) => {
    res.json({
      message: "Welcome to Student Dashboard",
      user: req.user
    });
  }
);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
