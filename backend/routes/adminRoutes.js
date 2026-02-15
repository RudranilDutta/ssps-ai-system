const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const adminController = require("../controllers/adminController");

router.get(
  "/users",
  authMiddleware,
  roleMiddleware("admin"),
  adminController.getAllUsers
);

router.post(
  "/add-subject",
  authMiddleware,
  roleMiddleware("admin"),
  adminController.addSubject
);

router.post(
  "/add-marks",
  authMiddleware,
  roleMiddleware("admin"),
  adminController.addMarks
);

module.exports = router;
