import { Link } from "react-router-dom";
export default function Links() {
  return (
    <ul>
      <li>
        <Link to="/accessibilite" onClick={close}>
          Accessibilité
        </Link>
      </li>
      <li>
        <Link to="/cookies" onClick={close}>
          Cookies
        </Link>
      </li>
      <li>
        <Link to="/mentions" onClick={close}>
          Mentions Légales
        </Link>
      </li>
      <li>
        <Link to="/rgpd" onClick={close}>
          RGPD
        </Link>
      </li>
    </ul>
  );
}
