import { Routes, Route } from "react-router";
import "./reset.css";
import HomePage from "./pages/HomePage";
import Fiche from "./pages/Fiche";
import EditPizza from "./pages/EditPizza";
import CreatePizza from "./pages/CreatePizza";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pizzas/:id" element={<Fiche />} />
        <Route path="/editpizza/:id" element={<EditPizza />} />
        <Route path="/createpizza" element={<CreatePizza />} />
      </Routes>
    </>
  );
}

export default App;
