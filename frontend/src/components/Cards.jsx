import { CiLocationOn } from "react-icons/ci";
import { Link, useLocation } from "react-router-dom";
import Button from "./Button";

export default function Cards({ homecards = [], setOpenForm, listcards = [] }) {
  const location = useLocation();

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

  const craftman = homecards[1];

  const listCraftmen = listcards.map((card, index) => {
    return (
      <Link key={`${index}-${card.nom}`} to="/artisan" className="list-card">
        <div className="list-craftman-infos">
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

  return (
    <>
      {location.pathname === "/" && homeCards}
      {location.pathname === "/artisan" && (
        <main className="artisan-page">
          <div className="craftman-infos">
            <h1>{craftman.nom}</h1>
            <img src={craftman.image} alt={craftman.nom} />
            <div className="note">{craftman.note}</div>
            <p>{craftman.specialite}</p>
            <address>
              <a href={craftman.map} target="_blank" rel="noopener noreferrer">
                <CiLocationOn className="icon" />
                {craftman.ville}
              </a>
            </address>
            <h2>A propos</h2>
            <p>{craftman.propos}</p>
          </div>
          <Button
            btn={() => setOpenForm(true)}
            text="Contactez"
            classn="open-form"
          />
        </main>
      )}
      {location.pathname === "/liste" && listCraftmen}
    </>
  );
}
