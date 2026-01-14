const Appointment = require("../models/Appointment");

// ================= BOOK APPOINTMENT =================
exports.book = async (req, res) => {
  try {
    const { doctorName, date, time, reason } = req.body;

    const selectedDateTime = new Date(`${date}T${time}`);
    if (selectedDateTime <= new Date()) {
      return res
        .status(400)
        .json({ message: "Cannot book appointment in past time" });
    }

    const appointment = await Appointment.create({
      patient: req.user._id,
      doctorName,
      date,
      time,
      reason,
      status: "pending"
    });

    res.json({
      message: "Appointment booked successfully",
      appointment
    });

  } catch {
    res.status(500).json({ message: "Booking failed" });
  }
};

// ================= PATIENT: MY APPOINTMENTS =================
exports.my = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      patient: req.user._id
    }).sort({ date: -1, time: -1 });

    res.json(appointments);

  } catch {
    res.status(500).json({ message: "Failed to load appointments" });
  }
};

// PATIENT: DELETE
exports.remove = async (req, res) => {
  await Appointment.findByIdAndDelete(req.params.id);
  res.json({ message: "Appointment cancelled" });
};

//  DOCTOR: VIEW 
exports.doctorAll = async (req, res) => {
  const appointments = await Appointment.find({
    doctorName: req.user.name
  }).sort({ date: -1, time: -1 });

  res.json(appointments);
};

//  DOCTOR: UPDATE STATUS 
exports.doctorUpdateStatus = async (req, res) => {
  const appt = await Appointment.findById(req.params.id);
  appt.status = req.body.status;
  await appt.save();
  res.json({ message: "Status updated" });
};
