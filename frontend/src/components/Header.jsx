import Metrics from "./Metrics";

export default function Header({ events, title, subtitle }) {
  return (
    <>
      <header class="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 pb-3 border-bottom gap-3">
        <div>
          <h1 class="fw-bold text-primary m-0 fs-2">{title}</h1>
          <p class="text-muted m-0">{subtitle}</p>
        </div>
        <Metrics events={events} />
      </header>
    </>
  );
}
