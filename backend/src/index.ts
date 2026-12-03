import express, { json } from "express";
import { config } from "dotenv";
import cors from "cors";
import { Pool } from "pg";

config();
const PORT = process.env.API_PORT;

const db = new Pool({
  host: process.env.PG_HOST,
  port: Number(process.env.PG_PORT),
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
});

const app = express();
app.use(cors());
app.use(json());

app.get("/pizzas", async (_req, res) => {
  const { rows } = await db.query("select * from pizzas");
  res.json(rows);
});

app.get("/pizzas/:id", async (req, res) => {
  const { rows } = await db.query("select * from pizzas where id = $1", [
    Number(req.params.id),
  ]);
  res.json(rows[0]);
});

app.delete("/pizzas/:id", async (req, res) => {
  const { rows } = await db.query("DELETE FROM pizzas WHERE id=$1", [
    Number(req.params.id),
  ]);
  res.json(rows[0]);
});

app.post("/pizzas", async (req, res) => {
  const { rows } = await db.query(
    `INSERT INTO pizzas (nom, image, description, ingredients, categorie_id) VALUES ($1, $2, $3, $4, $5)`,
    [
      req.body.nom,
      req.body.image,
      req.body.description,
      req.body.ingredients,
      req.body.categorie_id,
    ],
  );
  res.json(rows);
});

app.put("/pizzas/:id", async (req, res) => {
  const { id } = req.params;
  const { nom, image, description, ingredients, categorie_id } = req.body;
  const { rows } = await db.query(
    `UPDATE pizzas SET nom=$1, image=$2, description=$3, ingredients=$4, categorie_id=$5 WHERE id=$6`,
    [nom, image, description, ingredients, categorie_id, id],
  );
  res.json(rows[0]);
});

app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});
