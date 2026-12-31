import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Section from "./components/Section.jsx";
import ProductList from "./components/ProductList.jsx";
import produits from "./data/produits.js";
import "./App.css";
import { useState } from "react";

const App = () => {
    const [panier, setPanier] = useState([]);

  const ajouterAuPanier = (produit) => {
    const dejaPresent = panier.some((article) => article.id === produit.id);
    if (!dejaPresent) {
      setPanier([...panier, produit]);
    }
  };
  return (
    <>
      <Header nombreArticles={panier.length} />
      <Section titre="Nos produits">
               <ProductList produits={produits} ajouterAuPanier={ajouterAuPanier} />
      </Section>
      <Footer />
    </>
  );
};

export default App;