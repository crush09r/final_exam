export default function Metrics({ events }) {
  const totalSeats = events.reduce((sum, event) => sum + event.capacity, 0);
  const average =
    events.length === 0 ? 0 : Math.round(totalSeats * events.length);

  return (
    <>
      <div class="metrics-box p-3 rounded border d-flex gap-4">
        <div>
          <div class="small text-uppercase text-secondary fw-bold">
            Total Capacity
          </div>
          <div id="total-capacity" class="fs-5 fw-bold text-dark">
            {totalSeats} Seats
          </div>
        </div>
        <div class="border-start ps-4">
          <div class="small text-uppercase text-secondary fw-bold">
            Potential Revenue
          </div>
          <div id="total-revenue" class="fs-5 fw-bold text-success">
            ${average}
          </div>
        </div>
      </div>
    </>
  );
}
