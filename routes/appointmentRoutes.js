const express = require("express");
const router = express.Router();

const appointmentController = require("../controllers/appointmentController");
const { protect } = require("../middleware/authMiddleware");
const { role } = require("../middleware/roleMiddleware");

// PATIENT
router.post("/", protect, role("patient"), appointmentController.book);
router.get("/me", protect, role("patient"), appointmentController.my);
router.delete("/:id", protect, role("patient"), appointmentController.remove);

//DOCTOR
router.get("/doctor", protect, role("doctor"), appointmentController.doctorAll);
router.put(
  "/doctor/:id",
  protect,
  role("doctor"),
  appointmentController.doctorUpdateStatus
);

module.exports = router;
