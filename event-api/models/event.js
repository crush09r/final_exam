const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    organizer: { type: String, required: true, trim: true },
    capacity: { type: Number, required: true },
    ticketPrice: { type: Number, required: true },
  },
  { timestamps: true }, // adds createdAt and updatedAt
);

module.exports = mongoose.model("Event", eventSchema);
