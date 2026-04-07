const express = require("express");
const { body, param } = require("express-validator");
const {
  getRecords,
  createRecord,
  updateRecord,
  deleteRecord,
  getAnalytics
} = require("../controllers/recordsController");
const { protect } = require("../middleware/authMiddleware");
const { validate } = require("../middleware/validate");

const router = express.Router();

const recordValidation = [
  body("subject").trim().notEmpty().withMessage("Subject is required"),
  body("marks").isFloat({ min: 0, max: 100 }).withMessage("Marks must be between 0 and 100"),
  body("semester").isInt({ min: 1, max: 12 }).withMessage("Semester must be between 1 and 12"),
  body("attendance").isFloat({ min: 0, max: 100 }).withMessage("Attendance must be between 0 and 100")
];

router.get("/", protect, getRecords);
router.get("/analytics", protect, getAnalytics);
router.post("/", protect, recordValidation, validate, createRecord);
router.put(
  "/:id",
  protect,
  [param("id").isMongoId().withMessage("Invalid record id"), ...recordValidation],
  validate,
  updateRecord
);
router.delete(
  "/:id",
  protect,
  [param("id").isMongoId().withMessage("Invalid record id")],
  validate,
  deleteRecord
);

module.exports = router;
