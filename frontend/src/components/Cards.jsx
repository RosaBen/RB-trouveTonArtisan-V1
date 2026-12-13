import { CiLocationOn } from "react-icons/ci";
import { Link } from "react-router-dom";

export default function Cards({ homecards }) {
  const homeCards = homecards.map((card) => {
    return (
      <Link key={card.nom} to={card.page} className="home-card">
        <div className="craftman">
          <h2>{card.nom}</h2>
          <p>{card.specialite}</p>
          <address>
            <CiLocationOn className="icon" />
            {card.ville}
          </address>
        </div>
        <div className="note">{card.note}</div>
      </Link>
    );
  });
  return homeCards;
}
