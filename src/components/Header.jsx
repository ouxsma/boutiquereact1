const Header = ({ nombreArticles }) => {
  return (
    <header className="header">
      <h1>Ma Boutique</h1>
      <nav>
        <a href="">Accueil</a>
        <a href="">Produits</a>
        <a href="">Panier ({nombreArticles})</a>
      </nav>
    </header>
  );
};

export default Header;