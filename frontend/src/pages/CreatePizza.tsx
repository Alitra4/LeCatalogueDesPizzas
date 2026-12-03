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
          Titre
          <input type="text" name="title" />
        </label>
        <label>
          Contenu
          <textarea name="content"></textarea>
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </>
  );
}
