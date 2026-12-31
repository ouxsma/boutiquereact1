const CategoryFilter = ({ categories, categorieActive, onChoisir }) => {
  return (
    <div className="filtres">
      {["tous", ...categories].map((categorie) => (
        <button
          key={categorie}
          className={categorie === categorieActive ? "actif" : ""}
          onClick={() => onChoisir(categorie)}
        >
          {categorie === "tous" ? "Tous" : categorie}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;