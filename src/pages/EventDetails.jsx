import { Link, useParams } from "react-router-dom";

function EventDetails({ events, favorites, onToggleFavorite }) {
  const { id } = useParams();
  const event = events.find((item) => item.id === Number(id));

  if (!event) {
    return (
      <section className="section">
        <h2>Événement introuvable</h2>
        <Link to="/events">Retour aux événements</Link>
      </section>
    );
  }

  const isFavorite = favorites.includes(event.id);

  return (
    <section className="details section">
      <span className="category">{event.category}</span>
      <h1>{event.title}</h1>
      <p>📆 Date : {event.date}</p>
      <p>📍 Lieu : {event.location}</p>
      <p>{event.description}</p>
      <button className="button" onClick={() => onToggleFavorite(event.id)}>
        {isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
      </button>
      <Link className="back-link" to="/events">Retour aux événements</Link>
    </section>
  );
}

export default EventDetails;