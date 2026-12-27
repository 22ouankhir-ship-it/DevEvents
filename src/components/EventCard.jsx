
import React from "react";

function EventCard({ event }) {
  return (
    <div className="event-card">
      <img src={event.image} alt={event.title} />

      <h2>{event.title}</h2>

      <p>Catégorie : {event.category}</p>
      <p>Date : {event.date}</p>
      <p>Lieu : {event.location}</p>

      <p>{event.description}</p>
    </div>
  );
}

export default EventCard;
