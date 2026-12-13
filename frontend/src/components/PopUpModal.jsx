import { Link } from "react-router-dom";
import Button from "./Button";

export default function PopUpModal({ modalLinks, close, classn, path }) {
  const links = modalLinks.map((link) => {
    return <li key={link.title}>{link.title}</li>;
  });
  return (
    <div className={`modal ${classn}`}>
      <Link to={path} onClick={close}>
        <ul>{links}</ul>
      </Link>
      <Button text="X" classn="close-btn" btn={close} />
    </div>
  );
}
