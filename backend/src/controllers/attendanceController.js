import Attendance from "../models/Attendance.js";

export const markAttendance = async (req, res) => {
  try {
    const { event } = req.body; // IN / OUT
    const userId = req.user.id;

    let record = await Attendance.findOne({
      userId,
      checkOut: null
    });

    if (event === "IN") {
      if (record) return res.json({ message: "Already checked in" });

      record = await Attendance.create({
        userId,
        checkIn: new Date()
      });
    }

    if (event === "OUT") {
      if (!record) return res.json({ message: "No active session" });

      record.checkOut = new Date();
      await record.save();
    }

    res.json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
