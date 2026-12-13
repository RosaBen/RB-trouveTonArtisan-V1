import { Link } from "react-router-dom";
import Button from "./Button";

export default function PopUpModal({ modalLinks, close, classn }) {
  const links = modalLinks.map((link) => {
    return (
      <li key={link.title}>
        <Link to={link.path} onClick={close}>
          {link.title}
        </Link>
      </li>
    );
  });
  return (
    <div className={`modal ${classn}`}>
      <ul>{links}</ul>;
      <Button text="X" classn="close-btn" btn={close} />
    </div>
  );
}
