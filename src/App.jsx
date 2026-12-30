import { recettes } from "./data/recettes";
import CarteRecette from "./components/CarteRecette";

function App() {
  return (
    <main>
      <h1>Marmite</h1>
      {recettes.map((recette) => (
        <CarteRecette key={recette.id} recette={recette} />
      ))}
    </main>
  );
}

export default App;