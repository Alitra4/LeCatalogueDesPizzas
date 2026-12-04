import type { SubmitEvent } from "react";

export default function CreateLogPage() {
  const hSubmit = (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    fetch("http://localhost:3715/pizzas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  };

  return (
    <>
      <h1>Créer un nouveau Log</h1>
      <form onSubmit={hSubmit}>
        <label>
          Nom
          <input type="text" name="name" />
        </label>
        <label>
          Image
          <textarea name="image"></textarea>
        </label>
        <label>
          Description
          <textarea name="description"></textarea>
        </label>
        <label>
          Ingredients
          <textarea name="ingredients"></textarea>
        </label>
        <label>
          Numéro de Catégorie
          <textarea name="categorie_id"></textarea>
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </>
  );
}
