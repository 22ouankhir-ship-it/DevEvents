import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import initialEvents from "./data/events";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Favorites from "./pages/Favorites";
import Admin from "./pages/Admin";

function App() {
  const [events, setEvents] = useState(() => {
    const savedEvents = localStorage.getItem("devevents_events");
    return savedEvents ? JSON.parse(savedEvents) : initialEvents;
  });

  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("devevents_favorites");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  useEffect(() => {
    localStorage.setItem("devevents_events", JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem("devevents_favorites", JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite(id) {
    setFavorites((oldFavorites) =>
      oldFavorites.includes(id)
        ? oldFavorites.filter((favoriteId) => favoriteId !== id)
        : [...oldFavorites, id]
    );
  }

  function addEvent(newEvent) {
    setEvents((oldEvents) => [
      ...oldEvents,
      { ...newEvent, id: Date.now() }
    ]);
  }

  function updateEvent(updatedEvent) {
    setEvents((oldEvents) =>
      oldEvents.map((event) =>
        event.id === updatedEvent.id ? updatedEvent : event
      )
    );
  }

  function deleteEvent(id) {
    setEvents((oldEvents) => oldEvents.filter((event) => event.id !== id));
    setFavorites((oldFavorites) =>
      oldFavorites.filter((favoriteId) => favoriteId !== id)
    );
  }

  return (
    <div className="app">
      <Header favoriteCount={favorites.length} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home events={events} favorites={favorites} onToggleFavorite={toggleFavorite} />} />
          <Route path="/events" element={<Events events={events} favorites={favorites} onToggleFavorite={toggleFavorite} />} />
          <Route path="/events/:id" element={<EventDetails events={events} favorites={favorites} onToggleFavorite={toggleFavorite} />} />
          <Route path="/favorites" element={<Favorites events={events} favorites={favorites} onToggleFavorite={toggleFavorite} />} />
          <Route path="/admin" element={<Admin events={events} onAdd={addEvent} onUpdate={updateEvent} onDelete={deleteEvent} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;