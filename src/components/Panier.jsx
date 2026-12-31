import { formatPrix } from "../utils/format.js";

const Panier = ({ articles, supprimerDuPanier }) => {
  if (articles.length === 0) {
    return <p className="vide">Votre panier est vide</p>;
  }

  const total = articles.reduce((somme, article) => somme + article.price, 0);

  return (
    <ul className="panier">
      {articles.map((article) => (
        <li key={article.id}>
          <span>{article.title}</span>
          <span>{formatPrix(article.price)}</span>
          <button onClick={() => supprimerDuPanier(article.id)}>Supprimer</button>
        </li>
      ))}
      <li className="total">Total : {formatPrix(total)}</li>
    </ul>
  );
};

export default Panier;