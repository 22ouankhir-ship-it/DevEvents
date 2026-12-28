
import { Link } from "react-router-dom";

function EventCard({ event, isFavorite, onToggleFavorite }) {
  return (
    <article className="event-card">
      <div className="event-placeholder">📅</div>
      <div className="event-card-content">
        <span className="category">{event.category}</span>
        <h3>{event.title}</h3>
        <p>📍 {event.location}</p>
        <p>📆 {event.date}</p>
        <div className="card-actions">
          <Link className="button" to={`/events/${event.id}`}>Voir détails</Link>
          <button className="button button-light" onClick={() => onToggleFavorite(event.id)}>
            {isFavorite ? "♥ Favori" : "♡ Ajouter"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default EventCard;
