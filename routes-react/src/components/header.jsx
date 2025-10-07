import { NavLink } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <NavLink to="/">Buscador de CEP</NavLink>
      <NavLink to="/profile">Perfil</NavLink>
      <NavLink to="/user/50">Usuário 50</NavLink>
      <NavLink to="/user/150">Usuário 150</NavLink>
    </header>
  );
}
