import wip from "../assets/images/wip.svg";
import { Link } from "react-router-dom";

export default function Accessibility() {
  return (
    <main className="footer-link">
      <h1>Accessibilité</h1>;
      <img src={wip} alt="Page en construction" />
      <Link to="/404" target="_blank">
        Retour
      </Link>
    </main>
  );
}
