function CarteRecette({ recette }) {
  return (
    <article>
      <h2>{recette.titre}</h2>
      <p>{recette.categorie}</p>
      <ul>
        {recette.ingredients.map((ingredient) => (
          <li key={ingredient}>{ingredient}</li>
        ))}
      </ul>
    </article>
  );
}

export default CarteRecette;