import { useState, useEffect } from "react";

import "../styles.css";
import Header from "./components/Header.jsx";
import AddEventForm from "./components/AddEventForm.jsx";
import EventList from "./components/EventList.jsx";
import { addEvent, deleteEvent, getEvents } from "./api.jsx";
import Metrics from "./components/Metrics.jsx";

function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadEvents() {
      const { data, error } = await getEvents();
      if (error) {
        setError(error);
      } else {
        setEvents(data);
      }
      setLoading(false);
    }
    loadEvents();
  }, []);

  async function handleAdd(newEvent) {
    const { data, error } = await addEvent(newEvent);
    if (error) {
      setError(error);
      return false;
    }
    setEvents([...events, data]);
    setError(null);
    return true;
  }

  async function handleDelete(id) {
    const { error } = await deleteEvent(id);
    if (error) {
      setError(error);
      return;
    }
    setEvents(events.filter((event) => event._id !== id));
    setError(null);
  }

  return (
    <>
      <Header
        events={events}
        title={"CSIS 3380: Event Management Platform"}
        subtitle={"Full Stack Web Programming - Final Exam Practical"}
      />
      <div class="container py-4">
        <main class="row g-4">
          <AddEventForm events={events} onAdd={handleAdd} />

          <EventList events={events} onDelete={handleDelete} />
        </main>
      </div>
    </>
  );
}

export default App;
