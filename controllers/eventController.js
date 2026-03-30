const db = require("../db/db.js");

const createEvent = async (req, res) => {
  try {
    const { title, description, date, total_capacity } = req.body;

    // validation
    if (!title || !date || !total_capacity) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    if (total_capacity <= 0) {
      return res.status(400).json({ message: "Capacity must be > 0" });
    }

    // create event in DB
    const [result] = await db.execute(
      `INSERT INTO events (title, description, date, total_capacity, remaining_tickets)
        VALUES (?,?,?,?,?)`,
      [title, description, date, total_capacity, total_capacity],
    );

    res.status(201).json({
      message: "Event created ",
      eventId: result.insertId,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

const getEvents = async (req, res) => {
  try {
    const [events] = await db.execute(`SELECT * FROM events`);

    res.json({ message: "Events fetched", data: events });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createEvent , getEvents};
