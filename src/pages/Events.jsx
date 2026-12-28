import { useState } from "react";
import EventCard from "../components/EventCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";

function Events({ events, favorites, onToggleFavorite }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Toutes");

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "Toutes" || event.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="section">
      <h2>Liste des événements</h2>
      <div className="filters">
        <SearchBar search={search} onSearch={setSearch} />
        <CategoryFilter category={category} onCategoryChange={setCategory} />
      </div>
      {filteredEvents.length === 0 ? (
        <p>Aucun événement trouvé.</p>
      ) : (
        <div className="events-grid">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              isFavorite={favorites.includes(event.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Events;