const initialEvents = [
  {
    _id: "65a011223344556677889901",
    title: "AI & Machine Learning Summit",
    organizer: "CSIS Tech Society",
    capacity: 250,
    ticketPrice: 49.99
  },
  {
    _id: "65a011223344556677889902",
    title: "Full Stack Web Development Workshop",
    organizer: "Developer Community",
    capacity: 100,
    ticketPrice: 20.0
  }
];

const events = [...initialEvents];

const eventList = document.getElementById("event-list");
const addEventForm = document.getElementById("add-event-form");
const totalCapacityElement = document.getElementById("total-capacity");
const totalRevenueElement = document.getElementById("total-revenue");

function formatCurrency(value) {
  return `$${value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

function updateMetrics() {
  const totalCapacity = events.reduce((sum, event) => sum + Number(event.capacity || 0), 0);
  const totalPotentialRevenue = events.reduce(
    (sum, event) => sum + Number(event.capacity || 0) * Number(event.ticketPrice || 0),
    0
  );

  totalCapacityElement.textContent = `${totalCapacity.toLocaleString()} Seats`;
  totalRevenueElement.textContent = formatCurrency(totalPotentialRevenue);
}

function createEventCard(event) {
  const column = document.createElement("div");
  column.className = "col";

  column.innerHTML = `
    <div class="card h-100 shadow-sm event-card">
      <div class="card-body d-flex flex-column justify-content-between">
        <div>
          <h5 class="card-title text-dark fw-bold mb-2"></h5>
          <p class="card-text text-muted mb-1"><strong>Organizer:</strong> <span data-field="organizer"></span></p>
          <p class="card-text text-muted mb-1"><strong>Capacity:</strong> <span data-field="capacity"></span> seats</p>
          <div class="mb-3">
            <label class="form-label fw-semibold small text-uppercase text-secondary mb-1" for="ticket-price-${event._id}">Ticket Price</label>
            <div class="input-group input-group-sm">
              <span class="input-group-text">$</span>
              <input
                id="ticket-price-${event._id}"
                type="number"
                class="form-control"
                min="0"
                step="0.01"
                value="${Number(event.ticketPrice).toFixed(2)}"
              />
            </div>
          </div>
        </div>
        <button type="button" class="btn btn-outline-danger btn-sm w-100 fw-semibold">Cancel Event</button>
      </div>
    </div>
  `;

  column.querySelector(".card-title").textContent = event.title;
  column.querySelector('[data-field="organizer"]').textContent = event.organizer;
  column.querySelector('[data-field="capacity"]').textContent = Number(event.capacity).toLocaleString();
  const ticketPriceInput = column.querySelector("input");

  ticketPriceInput.addEventListener("input", () => {
    const nextPrice = Number(ticketPriceInput.value);
    if (Number.isNaN(nextPrice) || nextPrice < 0) {
      return;
    }

    event.ticketPrice = nextPrice;
    updateMetrics();
  });

  ticketPriceInput.addEventListener("change", () => {
    const normalizedPrice = Number(ticketPriceInput.value);

    if (Number.isNaN(normalizedPrice) || normalizedPrice < 0) {
      ticketPriceInput.value = Number(event.ticketPrice).toFixed(2);
      return;
    }

    event.ticketPrice = normalizedPrice;
    ticketPriceInput.value = normalizedPrice.toFixed(2);
    updateMetrics();
  });

  column.querySelector("button").addEventListener("click", () => {
    const index = events.findIndex((item) => item._id === event._id);
    if (index >= 0) {
      events.splice(index, 1);
      renderEvents();
    }
  });

  return column;
}

function renderEvents() {
  eventList.innerHTML = "";

  if (events.length === 0) {
    eventList.innerHTML = `
      <div class="alert alert-info text-center p-4">
        <strong>No active events.</strong> Use the form to add a new event.
      </div>
    `;
    updateMetrics();
    return;
  }

  const row = document.createElement("div");
  row.className = "row row-cols-1 row-cols-md-2 g-4";

  events.forEach((event) => {
    row.appendChild(createEventCard(event));
  });

  eventList.appendChild(row);
  updateMetrics();
}

addEventForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(addEventForm);
  const title = String(formData.get("title") || "").trim();
  const organizer = String(formData.get("organizer") || "").trim();
  const capacity = Number(formData.get("capacity"));
  const ticketPrice = Number(formData.get("ticketPrice"));

  if (!title || !organizer || capacity <= 0 || Number.isNaN(capacity) || ticketPrice < 0 || Number.isNaN(ticketPrice)) {
    window.alert("Please fill in all fields with valid values.");
    return;
  }

  events.push({
    _id: Date.now().toString(),
    title,
    organizer,
    capacity,
    ticketPrice
  });

  addEventForm.reset();
  renderEvents();
});

renderEvents();
