export default function EventCard({ event, onDelete }) {
  return (
    <div class="card h-100 shadow-sm event-card">
      <div class="card-body d-flex flex-column justify-content-between">
        <div>
          <h5 class="card-title text-dark fw-bold mb-2"></h5>
          <p class="card-text text-muted mb-1">
            <strong>Organizer: </strong> <span data-field="organizer"></span>
            {event.organizer}
          </p>

          <p class="card-text text-muted mb-1">
            <strong>Capacity:</strong> <span data-field="capacity"></span>
            {event.capacity} seats
          </p>
          <div class="mb-3">
            <label
              class="form-label fw-semibold small text-uppercase text-secondary mb-1"
              for={event._id}
            >
              Ticket Price
            </label>
            <div class="input-group input-group-sm">
              <span class="input-group-text">$</span>
              <input
                id={event._id}
                type="number"
                class="form-control"
                min="0"
                step="0.01"
                value={event.ticketPrice}
              />
            </div>
          </div>
        </div>
        <button
          type="button"
          className="btn btn-outline-danger btn-sm w-100 fw-semibold"
          onClick={() => onDelete(event._id)}
        >
          Cancel Event
        </button>
      </div>
    </div>
  );
}
