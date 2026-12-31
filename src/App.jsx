import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Section from "./components/Section.jsx";
import ProductList from "./components/ProductList.jsx";
import produits, { categories } from "./data/produits.js";
import CategoryFilter from "./components/CategoryFilter.jsx";
import "./App.css";
import { useState } from "react";
import Panier from "./components/Panier.jsx";
import BarreRecherche from "./components/BarreRecherche.jsx";
import FormulaireContact from "./components/FormulaireContact.jsx";
import FormulaireCommande from "./components/FormulaireCommande.jsx";

const App = () => {
    const [panier, setPanier] = useState([]);

  const [favoris, setFavoris] = useState([]);
const [client, setClient] = useState("");
  const basculerFavori = (id) => {
    if (favoris.includes(id)) {
      setFavoris(favoris.filter((favori) => favori !== id));
    } else {
      setFavoris([...favoris, id]);
    }
  };

  const ajouterAuPanier = (produit) => {
    setClient("");
    const dejaPresent = panier.some((article) => article.id === produit.id);
    if (!dejaPresent) {
      setPanier([...panier, produit]);
    }
  };
    const supprimerDuPanier = (id) => {
    setPanier(panier.filter((article) => article.id !== id));
  };
    const [categorie, setCategorie] = useState("tous");
  const [recherche, setRecherche] = useState("");
  
  const produitsAffiches = produits.filter(
    (p) =>
      (categorie === "tous" || p.category === categorie) &&
      p.title.toLowerCase().includes(recherche.toLowerCase())
  );
    const commander = (nom) => {
    setClient(nom);
    setPanier([]);
  };
  return (
    <>
      <Header nombreArticles={panier.length} />
      <Section titre="Nos produits">
        <BarreRecherche recherche={recherche} onRecherche={setRecherche} />
        <Section titre="Catégories">
        <CategoryFilter
          categories={categories}
          categorieActive={categorie}
          onChoisir={setCategorie}
        />
      </Section>
        <ProductList produits={produitsAffiches} 
        ajouterAuPanier={ajouterAuPanier}
        favoris={favoris}
        basculerFavori={basculerFavori} />
      </Section>
      <Section titre="Mon panier">
        <Panier articles={panier} supprimerDuPanier={supprimerDuPanier} />
        {panier.length > 0 && <FormulaireCommande onCommander={commander} />}
        {client && <p className="succes">Merci {client}, votre commande est enregistrée</p>}
      </Section>
            <Section titre="Contactez-nous">
        <FormulaireContact />
      </Section>
      <Footer />
    </>
  );
};

export default App;