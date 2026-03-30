const express = require("express");
const { createEvent, getEvents } = require("../controllers/eventController");

const eventRouter = express.Router();

eventRouter.post("/events", createEvent);
eventRouter.get("/events", getEvents);

module.exports = {eventRouter};
