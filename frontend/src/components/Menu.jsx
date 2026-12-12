import Button from "./Button";
import Nav from "./Nav";
export default function Menu({ close }) {
  return (
    <div className="header-links">
      <Nav close={close} />
      <Button text="X" classn="close-btn" btn={close} />
    </div>
  );
}
