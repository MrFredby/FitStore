import './App.css'

function App() {
  const products = [
    { id: 1, name: 'Proteína Whey Gold', price: '$899 MXN', image: 'https://via.placeholder.com/250x200?text=Proteina' },
    { id: 2, name: 'Creatina Monohidratada', price: '$499 MXN', image: 'https://via.placeholder.com/250x200?text=Creatina' },
    { id: 3, name: 'Pre Entreno Xtreme', price: '$649 MXN', image: 'https://via.placeholder.com/250x200?text=Pre+Entreno' },
    { id: 4, name: 'Vitaminas Premium', price: '$299 MXN', image: 'https://via.placeholder.com/250x200?text=Vitaminas' },
  ]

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
              <p>{product.price}</p>
              <button>Agregar al carrito</button>
            </div>
          ))}
        </div>
      </section>

      <section className="about" id="nosotros">
        <h2>Sobre nosotros</h2>
        <p>
          En FitSTORE trabajamos para ofrecerte suplementos de alta calidad
          para mejorar tu rendimiento, recuperación y bienestar.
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