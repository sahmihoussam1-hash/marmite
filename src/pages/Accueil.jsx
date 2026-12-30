import { useState } from "react";
import { recettes } from "../data/recettes";
import CarteRecette from "../components/CarteRecette";

function Accueil() {
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("Toutes");

  const categories = ["Toutes", ...new Set(recettes.map((r) => r.categorie))];
  const texte = recherche.toLowerCase();

  const resultats = recettes.filter((recette) => {
    const correspondTexte =
      recette.titre.toLowerCase().includes(texte) ||
      recette.ingredients.some((i) => i.toLowerCase().includes(texte));
    const correspondCategorie =
      categorie === "Toutes" || recette.categorie === categorie;
    return correspondTexte && correspondCategorie;
  });

  return (
    <main>
      <h1>Marmite</h1>

      <input
        type="search"
        placeholder="Titre ou ingrédient"
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      {resultats.length === 0 && <p>Aucune recette trouvée</p>}

      {resultats.map((recette) => (
        <CarteRecette key={recette.id} recette={recette} />
      ))}
    </main>
  );
}

export default Accueil;