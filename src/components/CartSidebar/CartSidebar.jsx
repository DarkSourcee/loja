import { useContext } from "react"
import { CartContext } from "../../context/CartContext"

function CartSidebar() {

  const { cart, removeFromCart } = useContext(CartContext)

  const total = cart.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  )

  function enviarWhatsApp() {

    const numero = "5518997142244" // telefone da loja

    let mensagem = "Olá! Gostaria de fazer o pedido:\n\n"

    cart.forEach(item => {
      mensagem += `${item.nome}\n`
      mensagem += `Qtd: ${item.quantidade}\n`
      mensagem += `Valor: R$ ${item.preco}\n\n`
    })

    mensagem += `Total: R$ ${total.toFixed(2)}`

    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`

    window.open(url, "_blank")
  }

  return (

    <div
      className="offcanvas offcanvas-end"
      tabIndex="-1"
      id="cartSidebar"
      style={{ width: "380px" }}
    >

      <div className="offcanvas-header border-bottom">

        <h5 className="fw-bold">
          🛒 Seu Carrinho
        </h5>

        <button
          className="btn-close"
          data-bs-dismiss="offcanvas"
        ></button>

      </div>

      <div className="offcanvas-body d-flex flex-column">

        {cart.length === 0 && (
          <div className="text-center mt-5 text-muted">
            <h6>Carrinho vazio</h6>
            <p>Adicione produtos para continuar</p>
          </div>
        )}

        {cart.map((item, index) => (

          <div
            key={index}
            className="d-flex align-items-center mb-3 pb-3 border-bottom"
          >

            <img
              src={item.img}
              alt={item.nome}
              style={{
                width: "70px",
                height: "70px",
                objectFit: "cover",
                borderRadius: "8px"
              }}
            />

            <div className="ms-3 flex-grow-1">

              <h6 className="mb-1">
                {item.nome}
              </h6>

              <small className="text-muted">
                Quantidade: {item.quantidade}
              </small>

              <div className="fw-bold text-warning">
                R$ {(item.preco * item.quantidade).toFixed(2)}
              </div>

            </div>

            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => removeFromCart(item.nome)}
            >
              ✕
            </button>

          </div>

        ))}

        {cart.length > 0 && (

          <div className="mt-auto">

            <hr />

            <div className="d-flex justify-content-between mb-3">

              <h5>Total</h5>

              <h5 className="text-success">
                R$ {total.toFixed(2)}
              </h5>

            </div>

            <button
              className="btn btn-success w-100"
              onClick={enviarWhatsApp}
            >
              Finalizar pelo WhatsApp
            </button>

          </div>

        )}

      </div>

    </div>

  )
}

export default CartSidebar