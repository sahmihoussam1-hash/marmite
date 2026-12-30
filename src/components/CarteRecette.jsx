import { Link } from "react-router";

function CarteRecette({ recette }) {
  return (
    <Link to={`/recettes/${recette.id}`} className="carte">
      <article>
        <h2>{recette.titre}</h2>
        <p>{recette.categorie}</p>
      </article>
    </Link>
  );
}

export default CarteRecette;