import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Section from "./components/Section.jsx";
import ProductList from "./components/ProductList.jsx";
import produits from "./data/produits.js";
import "./App.css";
import { useState } from "react";
import Panier from "./components/Panier.jsx";

const App = () => {
    const [panier, setPanier] = useState([]);

  const [favoris, setFavoris] = useState([]);

  const basculerFavori = (id) => {
    if (favoris.includes(id)) {
      setFavoris(favoris.filter((favori) => favori !== id));
    } else {
      setFavoris([...favoris, id]);
    }
  };

  const ajouterAuPanier = (produit) => {
    const dejaPresent = panier.some((article) => article.id === produit.id);
    if (!dejaPresent) {
      setPanier([...panier, produit]);
    }
  };
    const supprimerDuPanier = (id) => {
    setPanier(panier.filter((article) => article.id !== id));
  };
  return (
    <>
      <Header nombreArticles={panier.length} />
      <Section titre="Nos produits">
        <ProductList produits={produits} 
        ajouterAuPanier={ajouterAuPanier}
        favoris={favoris}
        basculerFavori={basculerFavori} />
      </Section>
      <Section titre="Mon panier">
        <Panier articles={panier} supprimerDuPanier={supprimerDuPanier} />
      </Section>
      <Footer />
    </>
  );
};

export default App;