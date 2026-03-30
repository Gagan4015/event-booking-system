const db = require("../db/db");
const { v4: uuidv4 } = require("uuid");

const createBooking = async (req, res) => {
  const connection = await db.getConnection();
  try {
    const { user_id, event_id } = req.body;

    if (!user_id || !event_id) {
      return res.status(400).json({ message: "Missing fields" });
    }

    await connection.beginTransaction();

    // Check available tickets

    const [events] = await connection.execute(
      "SELECT remaining_tickets FROM events WHERE id = ? FOR UPDATE",
      [event_id],
    );

    if (events.length === 0) {
      throw new Error("Event not found");
    }

    if (events[0].remaining_tickets <= 0) {
      throw new Error("No tickets available");
    }

    // Create booking
    const bookingCode = uuidv4();

    await connection.execute(
      `INSERT INTO bookings (user_id, event_id, booking_date, booking_code)
         VALUES (?, ?, NOW(), ?)`,
      [user_id, event_id, bookingCode],
    );

    // Reduce ticket count
    await connection.execute(
      `UPDATE events 
       SET remaining_tickets = remaining_tickets - 1 
       WHERE id = ?`,
      [event_id],
    );

    await connection.commit();

    res.status(201).json({
      message: "Booking successful ",
      bookingCode,
    });
  } catch (error) {
    await connection.rollback();
    console.error(error);
    res.status(500).json({ message: error.message || "Booking failed" });
  } finally {
    connection.release();
  }
};

const getUserBookings = async (req, res) => {
  try {
    const userId = req.params.id;

    const [bookings] = await db.execute(
      `SELECT b.id, b.booking_code, b.booking_date, e.title, e.date
       FROM bookings b
       JOIN events e ON b.event_id = e.id
       WHERE b.user_id = ?`,
      [userId],
    );

    res.json({
      message: "User bookings fetched ",
      data: bookings,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

const markAttendance = async (req, res) => {
  try {
    const { code } = req.body;
    const eventId = req.params.id;

    if (!code) {
      return res.status(400).json({ message: "Code required" });
    }

    // check booking
    const [booking] = await db.execute(
      `SELECT * FROM bookings WHERE booking_code = ? AND event_id = ?`,
      [code, eventId],
    );

    if (booking.length === 0) {
      return res.status(404).json({ message: "Invalid code" });
    }
    // check attandance
    const [existing] = await db.execute(
      `SELECT * FROM attendance WHERE booking_code = ?`,
      [code],
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: "Attendance already marked" });
    }

    // attandance
    await db.execute(
      `INSERT INTO attendance (booking_code, entry_time) VALUES (?, NOW())`,
      [code],
    );

    res.json({
      message: "Attendance marked ",
      booking: booking[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getUserBookings, markAttendance };
