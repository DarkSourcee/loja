import { useContext, useState } from "react"
import { CartContext } from "../../context/CartContext"
import Toast from "../Toast/Toast"

function Products() {

  const [toast, setToast] = useState(false)

  const { addToCart } = useContext(CartContext)

  const produtos = [
    {
      img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108",
      nome: "Vela Ritualística",
      preco: 12.9
    },
    {
      img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108",
      nome: "Guia de Proteção",
      preco: 45
    },
    {
      img: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5",
      nome: "Kit de Ervas",
      preco: 29.9
    },
    {
      img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108",
      nome: "Defumador Natural",
      preco: 18.9
    }
  ]

  function handleAdd(p) {

    addToCart(p)

    setToast(true)

    setTimeout(() => {
      setToast(false)
    }, 2000)

  }

  return (

    <>
      <section className="products py-5 bg-light">

        <div className="container">

          <h2 className="text-center mb-5">
            Produtos em Destaque
          </h2>

          <div className="row">

            {produtos.map((p, index) => (

              <div key={index} className="col-md-3 col-sm-6 mb-4">

                <div className="card h-100 shadow-sm border-0">

                  <img
                    src={p.img}
                    className="card-img-top"
                    alt={p.nome}
                    style={{ height: "200px", objectFit: "cover" }}
                  />

                  <div className="card-body text-center d-flex flex-column">

                    <h5>{p.nome}</h5>

                    <p className="text-warning fw-bold">
                      R$ {p.preco}
                    </p>

                    <button
                      className="btn btn-dark mt-auto"
                      onClick={() => handleAdd(p)}
                    >
                      Comprar
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {toast && (
        <Toast message="Produto adicionado ao carrinho 🛒" />
      )}

    </>

  )

}

export default Products