import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Section from "./components/Section.jsx";
import ProductList from "./components/ProductList.jsx";
import produits from "./data/produits.js";
import "./App.css";

const App = () => {
  return (
    <>
      <Header />
      <Section titre="Nos produits">
        <ProductList produits={produits} />
      </Section>
      <Footer />
    </>
  );
};

export default App;