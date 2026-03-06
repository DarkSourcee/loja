import "./Header.css"
import { useContext } from "react"
import { CartContext } from "../../context/CartContext"

function Header() {
  const { cart } = useContext(CartContext)

  const totalItens = cart.reduce(
    (acc, item) => acc + item.quantidade,
    0
  )

  return (

    <nav className="navbar navbar-expand-lg navbar-dark header">

      <div className="container">

        <a className="navbar-brand logo" href="#">
          7 Caminhos
        </a>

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
              <a className="nav-link menu-link" href="/">Início</a>
            </li>

            <li className="nav-item">
              <a className="nav-link menu-link" href="#">Loja</a>
            </li>

            <li className="nav-item">
              <a className="nav-link menu-link" href="/sobre">Sobre</a>
            </li>

            <li className="nav-item">
              <a className="nav-link menu-link" href="/contato">Contato</a>
            </li>

          </ul>

          <button
            className="btn btn-dark position-relative"
            data-bs-toggle="offcanvas"
            data-bs-target="#cartSidebar"
          >
            🛒 Carrinho

            {totalItens > 0 && (
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              >
                {totalItens}
              </span>
            )}

          </button>

        </div>

      </div>

    </nav>

  )
}

export default Header