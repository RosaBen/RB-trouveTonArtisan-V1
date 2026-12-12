import { Link } from "react-router-dom";
import { TiThMenu } from "react-icons/ti";

import Button from "./Button";
import Menu from "./Menu";
import logo from "../assets/images/Logo.png";
import SearchBar from "./SearchBar";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  function toggle() {
    setOpen(true);
  }
  return (
    <>
      {!open && <Button text={<TiThMenu />} btn={toggle} classn="menu-btn" />}
      {open && <div className="overlay"></div>}
      {open && <Menu close={() => setOpen(false)} />}
      <Link to="/">
        <img
          src={logo}
          alt="Trouver un artisan Avec la région Auvergne Rhones Alpes logo"
          className="img-fluid logo-btn"
        />
      </Link>
      <SearchBar />
    </>
  );
}
