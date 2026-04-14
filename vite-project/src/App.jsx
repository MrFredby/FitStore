export default function FitStore() {
  const categories = [
    { name: 'Proteínas', icon: '💪', desc: 'Whey, isolate y mezclas avanzadas' },
    { name: 'Creatina', icon: '⚡', desc: 'Mayor fuerza, energía y rendimiento' },
    { name: 'Pre-entrenos', icon: '🔥', desc: 'Explosión de enfoque y activación' },
    { name: 'Vitaminas', icon: '🍊', desc: 'Apoyo diario para tu bienestar' },
  ];

  const products = [
    { id: 1, name: 'Whey Protein Pro', price: '$899', image: 'https://images.unsplash.com/photo-1579722821273-0f6c1b6a79b2?auto=format&fit=crop&w=800&q=80', tag: 'Más vendido' },
    { id: 2, name: 'Creatina Monohidratada', price: '$499', image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=800&q=80', tag: 'Top rendimiento' },
    { id: 3, name: 'Pre-Workout Xtreme', price: '$649', image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=800&q=80', tag: 'Nuevo' },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-black tracking-wide">SUPPLE<span className="text-lime-400">MAX</span></h1>
            <p className="text-xs text-white/60">Nutrición deportiva y rendimiento</p>
          </div>
          <nav className="hidden gap-6 md:flex text-sm text-white/80">
            <a href="#inicio" className="hover:text-lime-400">Inicio</a>
            <a href="#categorias" className="hover:text-lime-400">Categorías</a>
            <a href="#productos" className="hover:text-lime-400">Productos</a>
            <a href="#contacto" className="hover:text-lime-400">Contacto</a>
          </nav>
          <button className="rounded-2xl bg-lime-400 px-4 py-2 text-sm font-bold text-black shadow-lg shadow-lime-400/20 transition hover:scale-105">
            Comprar ahora
          </button>
        </div>
      </header>

      <section id="inicio" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(163,230,53,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_20%)]" />
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 inline-block rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-1 text-sm text-lime-300">
              Tu tienda de suplementos online
            </p>
            <h2 className="text-4xl font-black leading-tight md:text-6xl">
              Impulsa tu <span className="text-lime-400">energía</span>, fuerza y resultados.
            </h2>
            <p className="mt-5 max-w-xl text-base text-white/70 md:text-lg">
              Encuentra proteínas, creatina, pre-entrenos y vitaminas con una imagen moderna, profesional y lista para vender.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-2xl bg-lime-400 px-6 py-3 font-bold text-black transition hover:scale-105">
                Ver productos
              </button>
              <button className="rounded-2xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                Ver promociones
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-lime-400/10 blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80"
              alt="Suplementos y entrenamiento"
              className="relative h-[500px] w-full rounded-[2rem] object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section id="categorias" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-lime-400">Categorías</p>
            <h3 className="mt-2 text-3xl font-black">Lo que tu cuerpo necesita</h3>
          </div>
          <p className="max-w-xl text-sm text-white/60">
            Una estructura clara para que tu tienda se vea profesional y el cliente encuentre rápido lo que busca.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <div key={category.name} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-xl transition hover:-translate-y-1 hover:border-lime-400/30 hover:bg-white/10">
              <div className="mb-4 text-4xl">{category.icon}</div>
              <h4 className="text-xl font-bold">{category.name}</h4>
              <p className="mt-2 text-sm text-white/65">{category.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="productos" className="bg-white/[0.03] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-lime-400">Productos destacados</p>
            <h3 className="mt-2 text-3xl font-black">Suplementos listos para vender</h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <div key={product.id} className="overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-900 shadow-2xl transition hover:-translate-y-1">
                <img src={product.image} alt={product.name} className="h-72 w-full object-cover" />
                <div className="p-6">
                  <span className="rounded-full bg-lime-400/15 px-3 py-1 text-xs font-semibold text-lime-300">{product.tag}</span>
                  <h4 className="mt-4 text-2xl font-bold">{product.name}</h4>
                  <p className="mt-2 text-white/60">Suplemento premium para mejorar tu desempeño y recuperación.</p>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-2xl font-black text-lime-400">{product.price}</span>
                    <button className="rounded-xl bg-white px-4 py-2 font-bold text-black transition hover:scale-105">
                      Agregar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 rounded-[2rem] border border-lime-400/20 bg-lime-400/10 p-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-lime-300">Promoción</p>
            <h3 className="mt-2 text-3xl font-black">Arma tu stack ideal hoy</h3>
            <p className="mt-3 text-white/75">
              Combina proteína + creatina + pre-entreno y lleva tu rutina a otro nivel con una experiencia de compra clara y atractiva.
            </p>
          </div>
          <div className="flex justify-start md:justify-end">
            <button className="rounded-2xl bg-white px-6 py-3 font-bold text-black transition hover:scale-105">
              Ver combo
            </button>
          </div>
        </div>
      </section>

      <footer id="contacto" className="border-t border-white/10 bg-black/40">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-3">
          <div>
            <h4 className="text-xl font-black">SUPPLE<span className="text-lime-400">MAX</span></h4>
            <p className="mt-3 text-sm text-white/60">Tienda online de suplementos con diseño moderno y enfoque en conversión.</p>
          </div>
          <div>
            <h5 className="font-bold">Contacto</h5>
            <p className="mt-3 text-sm text-white/60">WhatsApp: 33 0000 0000</p>
            <p className="text-sm text-white/60">Email: ventas@supplemax.com</p>
          </div>
          <div>
            <h5 className="font-bold">Síguenos</h5>
            <p className="mt-3 text-sm text-white/60">Instagram · Facebook · TikTok</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
