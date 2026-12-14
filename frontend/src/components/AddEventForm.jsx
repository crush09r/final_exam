import { useState } from "react";

export default function AddEventForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [organizer, setOrganizer] = useState("");
  const [capacity, setCapacity] = useState("");
  const [ticketPrice, setTicketPrice] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const saved = await onAdd({
      title,
      organizer,
      capacity: Number(capacity),
      ticketPrice: Number(ticketPrice),
    });
    if (saved === true) {
      setTitle("");
      setOrganizer("");
      setCapacity("");
      setTicketPrice("");
    }
  }
  return (
    <>
      <section class="col-lg-4">
        <div class="card shadow-sm p-4 form-container">
          <h4 class="mb-3 text-primary fw-bold">Add New Event</h4>
          <form id="add-event-form" onSubmit={handleSubmit}>
            <div class="mb-3">
              <label for="event-title" class="form-label fw-semibold">
                Event Title
              </label>
              <input
                id="event-title"
                name="title"
                type="text"
                class="form-control"
                placeholder="e.g. Cloud Computing Forum"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div class="mb-3">
              <label for="event-organizer" class="form-label fw-semibold">
                Organizer
              </label>
              <input
                id="event-organizer"
                name="organizer"
                type="text"
                class="form-control"
                placeholder="e.g. CSIS Department"
                value={organizer}
                onChange={(e) => setOrganizer(e.target.value)}
                required
              />
            </div>
            <div class="mb-3">
              <label for="event-capacity" class="form-label fw-semibold">
                Capacity (Seats)
              </label>
              <input
                id="event-capacity"
                name="capacity"
                type="number"
                class="form-control"
                placeholder="e.g. 150"
                min="1"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                required
              />
            </div>
            <div class="mb-3">
              <label for="event-ticket-price" class="form-label fw-semibold">
                Ticket Price ($)
              </label>
              <input
                id="event-ticket-price"
                name="ticketPrice"
                type="number"
                class="form-control"
                placeholder="e.g. 29.99"
                min="0"
                step="0.01"
                value={ticketPrice}
                onChange={(e) => setTicketPrice(e.target.value)}
                required
              />
            </div>
            <button type="submit" class="btn btn-primary w-100 fw-bold py-2">
              + Create Event
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
