import { useEffect, useState } from "react";

function EventForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    category: "Technologie",
    date: "",
    location: "",
    description: ""
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || "",
        category: initialData.category || "Technologie",
        date: initialData.date || "",
        location: initialData.location || "",
        description: initialData.description || ""
      });
    } else {
      setForm({
        title: "",
        category: "Technologie",
        date: "",
        location: "",
        description: ""
      });
    }
  }, [initialData]);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim() || !form.date || !form.location.trim() || !form.description.trim()) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    onSubmit(initialData ? { ...form, id: initialData.id } : form);
    setForm({
      title: "",
      category: "Technologie",
      date: "",
      location: "",
      description: ""
    });
  }

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <label>Titre</label>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Nom de l'événement" />
      <label>Catégorie</label>
      <select name="category" value={form.category} onChange={handleChange}>
        <option>Technologie</option>
        <option>Formation</option>
        <option>Sport</option>
        <option>Culture</option>
        <option>Entrepreneuriat</option>
      </select>
      <label>Date</label>
      <input type="date" name="date" value={form.date} onChange={handleChange} />
      <label>Lieu</label>
      <input name="location" value={form.location} onChange={handleChange} placeholder="Ville" />
      <label>Description</label>
      <textarea name="description" value={form.description} onChange={handleChange} rows="4" />
      <div className="form-actions">
        <button className="button" type="submit">{initialData ? "Enregistrer" : "Ajouter"}</button>
        {initialData && <button className="button button-light" type="button" onClick={onCancel}>Annuler</button>}
      </div>
    </form>
  );
}

export default EventForm;