import { formatPrix } from "../utils/format.js";

const ProductCard = ({ title, price, thumbnail }) => {
  return (
    <article className="carte">
      <img src={thumbnail} alt={title} />
      <h3>{title}</h3>
      <p>{formatPrix(price)}</p>
      <button>Ajouter au panier</button>
    </article>
  );
};

export default ProductCard;