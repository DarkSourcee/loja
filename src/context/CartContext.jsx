/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from "react"

export const CartContext = createContext()

export function CartProvider({ children }) {

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart")
    return savedCart ? JSON.parse(savedCart) : []
  })

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  function addToCart(product) {

    const existingProduct = cart.find(item => item.nome === product.nome)

    if (existingProduct) {

      const updatedCart = cart.map(item =>
        item.nome === product.nome
          ? { ...item, quantidade: item.quantidade + 1 }
          : item
      )

      setCart(updatedCart)
      console.log(updatedCart)

    } else {
        console.log(product)
      setCart([
        ...cart,
        { ...product, quantidade: 1 }
      ])

    }

  }

  function removeFromCart(nome) {
    setCart(cart.filter(item => item.nome !== nome))
  }

  function increaseQuantity(nome) {

    const updatedCart = cart.map(item =>
      item.nome === nome
        ? { ...item, quantidade: item.quantidade + 1 }
        : item
    )

    setCart(updatedCart)
  }

  function decreaseQuantity(nome) {

    const updatedCart = cart.map(item =>
      item.nome === nome && item.quantidade > 1
        ? { ...item, quantidade: item.quantidade - 1 }
        : item
    )

    setCart(updatedCart)
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity
      }}
    >
      {children}
    </CartContext.Provider>
  )
}