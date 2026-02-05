import Logo from "../../assets/images/logo.svg";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <img
        src={Logo}
        alt="Logo for the spots application"
        className="header__logo"
      />
    </header>
  );
}

export default Header;
