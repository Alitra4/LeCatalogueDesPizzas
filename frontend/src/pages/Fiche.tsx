import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Pizza } from "../types/Pizza";
import { toast } from "react-toastify";

export default function Fiche() {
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
  }, [id]);

  const hDeleteLog = async () => {
    if (confirm("Etes vous sur de vouloir supprimer cet article ?")) {
      await fetch(`http://localhost:3715/pizzas/${id}`, {
        method: "DELETE",
      });
      navigate("/");
      toast("Article supprimé avec succès !");
    }
  };

  if (pizzas === null) {
    return <p>Waiting for Pizza n°{id}...</p>;
  }

  return (
    <>
      <div>
        <p>
          {pizzas?.nom} : {pizzas?.ingredients}
        </p>
        <img src={pizzas?.image} alt="" />
        <h2>
          {pizzas?.nom} (n°{id})<button onClick={hDeleteLog}>X</button>
          <Link to={`/editpizza/${id}`}>📝</Link>
        </h2>
      </div>
    </>
  );
}
