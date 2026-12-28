import { Link } from "react-router-dom";
import Events from "../pages/Events";

function Home({ events, favorites, onToggleFavorite }) {
  return (
    <>
      <section className="hero">
        <h1>Bienvenue sur DevEvents</h1>
        <p>Découvrez les événements, formations et activités près de chez vous.</p>
        <Link className="button" to="/events">Voir tous les événements</Link>
      </section>
      <Events events={events} favorites={favorites} onToggleFavorite={onToggleFavorite} />
    </>
  );
}

export default Home;