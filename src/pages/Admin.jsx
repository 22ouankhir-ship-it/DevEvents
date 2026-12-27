import { useState } from "react";
import EventForm from "../components/EventForm";

function Admin({ events, onAdd, onUpdate, onDelete }) {
  const [editingEvent, setEditingEvent] = useState(null);

  function handleSubmit(eventData) {
    if (editingEvent) {
      onUpdate(eventData);
      setEditingEvent(null);
    } else {
      onAdd(eventData);
    }
  }

  function handleDelete(id) {
    const confirmed = window.confirm("Voulez-vous vraiment supprimer cet événement ?");
    if (confirmed) {
      onDelete(id);
      if (editingEvent && editingEvent.id === id) {
        setEditingEvent(null);
      }
    }
  }

  return (
    <section className="section">
      <h2>Administration des événements</h2>
      <h3>{editingEvent ? "Modifier un événement" : "Ajouter un événement"}</h3>
      <EventForm
        initialData={editingEvent}
        onSubmit={handleSubmit}
        onCancel={() => setEditingEvent(null)}
      />

      <h3 className="admin-list-title">Tous les événements</h3>
      {events.length === 0 ? (
        <p>Aucun événement disponible.</p>
      ) : (
        <div className="admin-list">
          {events.map((event) => (
            <div className="admin-item" key={event.id}>
              <div>
                <strong>{event.title}</strong>
                <p>{event.date} — {event.location}</p>
              </div>
              <div className="admin-actions">
                <button className="button button-light" onClick={() => setEditingEvent(event)}>Modifier</button>
                <button className="button button-danger" onClick={() => handleDelete(event.id)}>Supprimer</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Admin;