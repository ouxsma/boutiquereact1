import ProductCard from "./ProductCard.jsx";

const ProductList = ({ produits }) => {
  return (
    <div className="cartes">
      {produits.map((produit) => (
        <ProductCard
          key={produit.id}
          title={produit.title}
          price={produit.price}
          thumbnail={produit.thumbnail}
        />
      ))}
    </div>
  );
};

export default ProductList;