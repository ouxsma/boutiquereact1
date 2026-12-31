const BarreRecherche = ({ recherche, onRecherche }) => {
  return (
    <input
      type="search"
      className="recherche"
      placeholder="Rechercher un produit"
      value={recherche}
      onChange={(e) => onRecherche(e.target.value)}
    />
  );
};

export default BarreRecherche;