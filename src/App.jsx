import { Routes, Route } from "react-router";
import Accueil from "./pages/Accueil";
import DetailRecette from "./pages/DetailRecette";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route path="/recettes/:id" element={<DetailRecette />} />
    </Routes>
  );
}

export default App;