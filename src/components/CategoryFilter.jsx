
import React from "react";

function CategoryFilter({ category, setCategory }) {
  return (
    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
    >
      <option value="Toutes">Toutes les catégories</option>
      <option value="Technologie">Technologie</option>
      <option value="Formation">Formation</option>
      <option value="Sport">Sport</option>
      <option value="Culture">Culture</option>
      <option value="Entrepreneuriat">Entrepreneuriat</option>
    </select>
  );
}

export default CategoryFilter;
