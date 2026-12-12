import { Link } from "react-router-dom";
export default function Nav({ close }) {
  return (
    <ul>
      <li>
        <Link to="/liste" onClick={close}>
          Alimentation
        </Link>
      </li>
      <li>
        <Link to="/liste" onClick={close}>
          Bâtiments
        </Link>
      </li>
      <li>
        <Link to="/liste" onClick={close}>
          Fabrication
        </Link>
      </li>
      <li>
        <Link to="/liste" onClick={close}>
          Services
        </Link>
      </li>
    </ul>
  );
}
