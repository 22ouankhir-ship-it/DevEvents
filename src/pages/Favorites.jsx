import EventCard from "../components/EventCard";

function Favorites({ events, favorites, onToggleFavorite }) {
  const favoriteEvents = events.filter((event) => favorites.includes(event.id));

  return (
    <section className="section">
      <h2>Mes événements favoris</h2>
      {favoriteEvents.length === 0 ? (
        <p>Vous n'avez pas encore ajouté de favoris.</p>
      ) : (
        <div className="events-grid">
          {favoriteEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Favorites;