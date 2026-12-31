import { useState } from "react";

const FormulaireContact = () => {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [envoye, setEnvoye] = useState(false);

  const envoyer = (e) => {
    e.preventDefault();
    setEnvoye(true);
    setNom("");
    setEmail("");
    setMessage("");
  };

  return (
    <form className="formulaire" onSubmit={envoyer}>
      <input placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} />
      <input placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
      <textarea placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} />
      <button type="submit">Envoyer</button>
      {envoye && <p className="succes">Merci, votre message est envoyé</p>}
    </form>
  );
};

export default FormulaireContact;