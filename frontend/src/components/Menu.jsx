import { Link } from "react-router-dom";
import Button from "./Button";
export default function Menu({ close }) {
  return (
    <div className="header-links">
      <ul>
        <li>
          <Link to="/liste">Alimentation</Link>
        </li>
        <li>
          <Link to="/liste">Bâtiments</Link>
        </li>
        <li>
          <Link to="/liste">Fabrication</Link>
        </li>
        <li>
          <Link to="/liste">Services</Link>
        </li>
      </ul>
      <Button text="X" classn="close-btn" btn={close} />
    </div>
  );
}
