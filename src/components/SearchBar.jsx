
import React from "react";

function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Rechercher un événement..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}

    />
  );
}

export default SearchBar;
