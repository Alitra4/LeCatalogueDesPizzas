import { useEffect, useState, type SubmitEvent } from "react";
import { useNavigate, useParams } from "react-router";
import type { Pizza } from "../types/Pizza";
import { toast } from "react-toastify";

export default function EditLogPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pizzas, setPizzas] = useState<Pizza | null>(null);

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch(`http://localhost:3715/pizzas/${id}`);
      const cookedData = (await rawData.json()) as Pizza;
      setPizzas(cookedData);
    }
    fetchData();
  }, []);

  const hSubmit = async (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    await fetch(`http://localhost:3715/pizzas/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    navigate(`/pizzas/${id}`);
    toast("Pizza modifié avec succès !");
  };

  if (pizzas === null) {
    return <p>Waiting for Pizzas n°{id}...</p>;
  }

  return (
    <article>
      <h1>
        Edition de la Pizza n°{id}: {pizzas.nom}
      </h1>
      <form onSubmit={hSubmit}>
        <label>
          Nom
          <input type="text" name="nom" defaultValue={pizzas.nom} />
        </label>
        <label>
          Image
          <textarea name="image" defaultValue={pizzas.image}></textarea>
        </label>
        <label>
          Description
          <textarea
            name="description"
            defaultValue={pizzas.description}
          ></textarea>
        </label>
        <label>
          Ingredients
          <textarea
            name="ingredients"
            defaultValue={pizzas.ingredients}
          ></textarea>
        </label>
        <label>
          Numéro de Catégorie
          <input
            type="number"
            name="categorie_id"
            defaultValue={pizzas.categorie_id}
          ></input>
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </article>
  );
}
