import { Link, Outlet } from "react-router-dom";

export default function FrontOffice() {
  return (
    <div className="front-office">
      <header>
        <nav className="page-navigation" aria-label="Navegação principal">
          <Link to="/">Início</Link>
          <Link to="/content">Conteúdos</Link>
          <Link to="/courses">Cursos</Link>
          <Link to="/prendas-natal">Prendas de Natal</Link>
        </nav>
      </header>
      <Outlet />
      <footer className="site-footer">Projeto React</footer>
    </div>
  );
}