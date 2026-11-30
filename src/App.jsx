import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </main>
      <Footer />
    </>
  );
};

export default App;