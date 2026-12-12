import { Link } from "react-router-dom";
import { PiLinkSimple } from "react-icons/pi";
import { MdOutlineHome } from "react-icons/md";
import { FiMail } from "react-icons/fi";
import Button from "./Button";
export default function Footer() {
  return (
    <>
      <Button
        text={<PiLinkSimple />}
        btn={() => console.log("test links")}
        classn="links-btn"
      />
      <Link to="/">
        <MdOutlineHome />
      </Link>
      <Button
        text={<FiMail />}
        btn={() => console.log("test contact")}
        classn="contact-btn"
      />
    </>
  );
}
