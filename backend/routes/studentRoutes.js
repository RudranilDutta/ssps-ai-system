const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const studentController = require("../controllers/studentController");

/* ===============================
   PERFORMANCE ROUTE
================================= */

router.get(
  "/performance",
  authMiddleware,
  roleMiddleware("student"),
  studentController.getStudentPerformance
);

/* ===============================
   AI PREDICTION ROUTE
================================= */

router.get(
  "/predict",
  authMiddleware,
  roleMiddleware("student"),
  studentController.predictPerformance
);

module.exports = router;
