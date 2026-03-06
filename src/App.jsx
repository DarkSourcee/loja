import About from "./pages/About"
import Footer from "./components/Footer/Footer"
import Header from "./components/header/Header"
import Home from "./pages/Home"
import CartPage from "./pages/CartPage"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Contact from "./pages/Contact"
import { CartProvider } from "./context/CartContext"
import CartSidebar from "./components/CartSidebar/CartSidebar"

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <CartSidebar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/contato" element={<Contact />} />
          <Route path="/carrinho" element={<CartPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  )
}

export default App