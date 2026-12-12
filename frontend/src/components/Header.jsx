import { Link } from "react-router-dom";
import { TiThMenu } from "react-icons/ti";

import Button from "./Button";
import logo from "../assets/images/Logo.png";
import SearchBar from "./SearchBar";

export default function Header() {
  return (
    <>
      <Button
        text={<TiThMenu />}
        btn={() => console.log("test btn")}
        classn="menu-btn"
      />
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
