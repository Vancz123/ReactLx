import { Link, Outlet } from "react-router-dom";

export default function PageLayout() {
  return (
    <>
      <nav className="page-navigation" aria-label="Navegação principal">
        <Link to="/">Início</Link>
        <Link to="/content">Conteúdos</Link>
      </nav>
      <Outlet />
    </>
  );
}
