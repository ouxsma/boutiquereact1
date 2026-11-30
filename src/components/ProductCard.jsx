const ProductCard = () => {
  return (
    <article className="card">
      <img
        src="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"
        alt="Essence Mascara Lash Princess"
      />
      <h3>Essence Mascara Lash Princess</h3>
      <p className="prix">9.99 €</p>
      <button className="btn">Ajouter au panier</button>
    </article>
  );
};

export default ProductCard;