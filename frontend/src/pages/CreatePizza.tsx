import type { SubmitEvent } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

export default function CreateLogPage() {
  const navigate = useNavigate();
  const hSubmit = (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    fetch("http://localhost:3715/pizzas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    navigate(`/`);
    toast("Pizza Créé avec succès !");
  };

  return (
    <>
      <h1>Créer une nouvelle Pizza</h1>
      <form onSubmit={hSubmit}>
        <label>
          Nom
          <input type="text" name="nom" />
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
          <input type="number" name="categorie_id"></input>
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </>
  );
}
