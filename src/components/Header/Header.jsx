import "./Header.css";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { Link } from "react-router-dom"; // ✅ Import do Link

function Header() {
  const { cart } = useContext(CartContext);

  const totalItens = cart.reduce((acc, item) => acc + item.quantidade, 0);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark header">
      <div className="container">

        <Link className="navbar-brand logo" to="/">
          7 Caminhos
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="menu">
          <ul className="navbar-nav">

            <li className="nav-item">
              <Link className="nav-link menu-link" to="/">Início</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link menu-link" to="#">Loja</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link menu-link" to="/sobre">Sobre</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link menu-link" to="/contato">Contato</Link>
            </li>

          </ul>

          <button
            className="btn btn-dark position-relative"
            data-bs-toggle="offcanvas"
            data-bs-target="#cartSidebar"
          >
            🛒 Carrinho
            {totalItens > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {totalItens}
              </span>
            )}
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Header;