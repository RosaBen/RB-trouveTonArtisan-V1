import { useState } from "react";
import { Link } from "react-router-dom";
import { PiLinkSimple } from "react-icons/pi";
import { MdOutlineHome } from "react-icons/md";
import { FiMail } from "react-icons/fi";
import PopUpModal from "./PopUpModal.jsx";
import { pagesFooter } from "../assets/data/data.js";
import Button from "./Button";

export default function Footer() {
  const [openLinks, setOpenLinks] = useState(false);
  const [openContact, setOpenContact] = useState(false);
  function toggleLinks() {
    setOpenLinks(true);
  }

  function toggleContact() {
    setOpenContact(true);
  }
  return (
    <>
      <Button text={<PiLinkSimple />} btn={toggleLinks} classn="links-btn" />
      {(openLinks || openContact) && <div className="overlay"></div>}
      {openLinks && (
        <PopUpModal
          close={() => setOpenLinks(false)}
          modalLinks={pagesFooter}
          classn="footer-links"
          path="/accessibilite"
        />
      )}
      <Link to="/">
        <MdOutlineHome />
      </Link>
      <Button text={<FiMail />} btn={toggleContact} classn="contact-btn" />
      {openContact && (
        <div className="contacts modal">
          <div className="infos">
            <p>Nous contacter par courrier :</p>
            <address>
              101 cours Charlemagne <br />
              CS 20033 <br />
              69269 LYON CEDEX 02 <br />
              France
            </address>
            <hr />
            <p>
              Nous contacter par téléphone: <br />
              <a href="tel:+33426734000">+33 (0)4 26 73 40 00</a>
            </p>
          </div>
          <Button
            text="X"
            classn="close-btn"
            btn={() => setOpenContact(false)}
          />
        </div>
      )}
    </>
  );
}
