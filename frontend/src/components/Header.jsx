import { Link, useLocation } from "react-router-dom";
import { TiThMenu } from "react-icons/ti";
import { pagesHeader } from "../assets/data/data.js";
import PopUpModal from "./PopUpModal.jsx";

import Button from "./Button";

import logo from "../assets/images/Logo.png";
import SearchBar from "./SearchBar";
import { useState } from "react";

export default function Header({ inputText, setInputText }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  function toggle() {
    setOpen(true);
  }
  return (
    <>
      {!open && <Button text={<TiThMenu />} btn={toggle} classn="menu-btn" />}
      {open && <div className="overlay"></div>}
      {open && (
        <PopUpModal
          close={() => setOpen(false)}
          modalLinks={pagesHeader}
          classn="header-links"
          path="/liste"
        />
      )}
      <Link to="/">
        <img
          src={logo}
          alt="Trouver un artisan Avec la région Auvergne Rhones Alpes logo"
          className="img-fluid logo-btn"
        />
      </Link>
      {(location.pathname === "/" || location.pathname === "/404") && (
        <SearchBar inputText={inputText} setInputText={setInputText} />
      )}
    </>
  );
}
