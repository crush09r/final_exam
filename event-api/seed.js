require("dotenv").config({ quiet: true });
const mongoose = require("mongoose");
const event = require("./models/event");

const events = [
  {
    title: "AI & Machine Learning Summit",

    organizer: "CSIS Tech Society",

    capacity: 250,

    ticketPrice: 49.99,
  },

  {
    title: "Full Stack Web Development Workshop",

    organizer: "Developer Community",

    capacity: 100,

    ticketPrice: 20.0,
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  await event.deleteMany({}); // start from an empty collection
  const saved = await event.insertMany(events);
  console.log(`Added ${saved.length} event`);
  await mongoose.disconnect(); // a script must close the connection to finish
}

seed().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
