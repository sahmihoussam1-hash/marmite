import { Link, useParams } from "react-router";
import { recettes } from "../data/recettes";

function DetailRecette() {
  const { id } = useParams();
  const recette = recettes.find((r) => r.id === Number(id));

  if (!recette) {
    return <p>Recette introuvable. <Link to="/">Retour</Link></p>;
  }

  return (
    <main>
      <p><Link to="/">← Retour</Link></p>
      <h1>{recette.titre}</h1>
      <p>{recette.categorie}</p>
      <ul className="detail">
        {recette.ingredients.map((i) => <li key={i}>{i}</li>)}
      </ul>
      <p>{recette.preparation}</p>
    </main>
  );
}

export default DetailRecette;