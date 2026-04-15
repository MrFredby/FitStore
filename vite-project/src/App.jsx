import './App.css'
import { useState } from 'react'

function App() {
const products = [
  {
    id: 1,
    name: 'Proteína Whey Gold',
    price: 899,
    image: 'https://images.unsplash.com/photo-1579722821273-0f6c1b6a79b2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'Creatina Monohidratada',
    price: 499,
    image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Pre Entreno Xtreme',
    price: 649,
    image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: 'Vitaminas Premium',
    price: 299,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
  },
]
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    const existingProduct = cart.find((item) => item.id === product.id)

    if (existingProduct) {
      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
      setCart(updatedCart)
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const removeFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id)
    setCart(updatedCart)
  }

  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    )
    setCart(updatedCart)
  }

  const decreaseQuantity = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter((item) => item.quantity > 0)

    setCart(updatedCart)
  }

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)

  return (
    <div className="app">
      <header className="header">
        <h1>FitSTORE</h1>
        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#productos">Productos</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-text">
          <h2>Potencia tu mejor versión</h2>
          <p>
            Bienvenido a FitSTORE, tu tienda online de suplementos deportivos,
            proteínas, creatina, pre entrenos y vitaminas.
          </p>
          <button>Comprar ahora</button>
        </div>
      </section>

      <section className="products" id="productos">
        <h2>Productos destacados</h2>
        <div className="product-grid">
          {products.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>${product.price} MXN</p>
              <button onClick={() => addToCart(product)}>Agregar al carrito</button>
            </div>
          ))}
        </div>
      </section>

      <section className="cart-section">
        <h2>Carrito de compras ({totalItems})</h2>

        {cart.length === 0 ? (
          <p className="empty-cart">Tu carrito está vacío.</p>
        ) : (
          <div className="cart-container">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div>
                  <h3>{item.name}</h3>
                  <p>${item.price} MXN c/u</p>
                  <p>Cantidad: {item.quantity}</p>
                  <p>Subtotal: ${item.price * item.quantity} MXN</p>
                </div>

                <div className="cart-actions">
                  <button onClick={() => increaseQuantity(item.id)}>+</button>
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>
                  <button onClick={() => removeFromCart(item.id)}>Eliminar</button>
                </div>
              </div>
            ))}

            <h3 className="cart-total">Total: ${totalPrice} MXN</h3>
          </div>
        )}
      </section>

<section className="about">
  <h2>¿Por qué elegir FitSTORE?</h2>
  <p>
    En FitSTORE encuentras suplementos diseñados para ayudarte a rendir mejor,
    recuperarte más rápido y alcanzar tus metas con una experiencia de compra
    moderna, clara y confiable.
  </p>
</section>

      <footer className="footer" id="contacto">
        <h3>Contacto</h3>
        <p>WhatsApp: 33 0000 0000</p>
        <p>Email: contacto@fitstore.com</p>
      </footer>
    </div>
  )
}

export default App