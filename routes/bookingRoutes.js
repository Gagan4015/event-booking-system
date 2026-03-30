const express = require("express");
const {
  createBooking,
  getUserBookings,
  markAttendance,
} = require("../controllers/bookingController");

const bookingRouter = express.Router();

bookingRouter.post("/bookings", createBooking);
bookingRouter.get("/users/:id/bookings", getUserBookings);
bookingRouter.post("/events/:id/attendance", markAttendance);

module.exports = { bookingRouter };
