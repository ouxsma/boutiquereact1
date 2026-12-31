import { useState } from "react";

const FormulaireCommande = ({ onCommander }) => {
  const [infos, setInfos] = useState({
    nom: "",
    adresse: "",
    telephone: "",
    paiement: "livraison",
  });

  const changer = (e) => {
    setInfos({ ...infos, [e.target.name]: e.target.value });
  };

  const envoyer = (e) => {
    e.preventDefault();
    onCommander(infos.nom);
  };

  return (
    <form className="formulaire" onSubmit={envoyer}>
      <input name="nom" placeholder="Nom" value={infos.nom} onChange={changer} />
      <input name="adresse" placeholder="Adresse" value={infos.adresse} onChange={changer} />
      <input name="telephone" type="tel" placeholder="Téléphone" value={infos.telephone} onChange={changer} />
      <select name="paiement" value={infos.paiement} onChange={changer}>
        <option value="livraison">Paiement à la livraison</option>
        <option value="carte">Carte bancaire</option>
      </select>
      <button type="submit">Confirmer la commande</button>
    </form>
  );
};

export default FormulaireCommande;