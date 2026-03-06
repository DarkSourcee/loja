function Cart({ cart }) {

  return (

    <div className="cart">

      <h4>Carrinho</h4>

      {cart.length === 0 && <p>Carrinho vazio</p>}

      {cart.map((item, index) => (

        <div key={index}>
          <p>{item.nome}</p>
          <p>Qtd: {item.qtd}</p>
          <p>R$ {item.preco}</p>
        </div>

      ))}

    </div>

  )
}

export default Cart