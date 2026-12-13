import Button from "./Button";
import { FiUpload } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function Form() {
  const navigate = useNavigate();
  return (
    <form className="contact-form">
      <label htmlFor="lastname">Nom</label>
      <input
        type="text"
        id="lastname"
        name="lastname"
        // value=""
        // onChange={(e) => setName(e.target.value)}
        placeholder="Moulin"
      />
      <label htmlFor="firstname">Prénom</label>
      <input
        type="text"
        id="firstname"
        name="firstname"
        // value=""
        // onChange={(e) => setFirstname(e.target.value)}
        placeholder="Jean"
      />
      <label htmlFor="subject">Sujet</label>
      <input
        type="text"
        id="subject"
        name="subject"
        // value=""
        // onChange={(e) => setSubject(e.target.value)}
        placeholder="Devis pour renovation"
      />
      <label htmlFor="message">Message</label>
      <textarea
        name="message"
        id="message"
        placeholder="Entrez votre message ici: ajoutez dates"
      ></textarea>
      <label htmlFor="docs" className="file-label">
        <FiUpload className="icon" />
        <input type="file" name="docs" id="docs" hidden />
        Envoyer un document
      </label>
      <Button btn={() => navigate("/")} text="Envoyer" classn="submit-btn" />
    </form>
  );
}
