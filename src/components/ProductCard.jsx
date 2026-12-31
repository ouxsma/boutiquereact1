import { formatPrix } from "../utils/format.js";

const ProductCard = ({ title, price, thumbnail, discountPercentage, stock }) => {
  return (
    <article className="carte">
      {discountPercentage > 10 && <span className="badge promo">Promo</span>}
      {stock < 10 && <span className="badge stock">Stock limité</span>}
      <img src={thumbnail} alt={title} />
      <h3>{title}</h3>
      <p>{formatPrix(price)}</p>
      <button>Ajouter au panier</button>
    </article>
  );
};

export default ProductCard;