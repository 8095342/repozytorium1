import { useMemo, useState } from 'react'
import {
  ArrowDownWideNarrow,
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  UserRound,
  X,
} from 'lucide-react'
import './App.css'

const products = [
  { id: 1, name: 'Słuchawki bezprzewodowe Studio Pro', brand: 'SONIQ', price: 349, oldPrice: 499, rating: 4.9, reviews: 128, category: 'Elektronika', badge: 'Bestseller', image: 'photo-1505740420928-5e560c06d30e', color: '#e9e4dc' },
  { id: 2, name: 'Zegarek Classic Steel 40 mm', brand: 'NORTH', price: 579, oldPrice: 749, rating: 4.8, reviews: 86, category: 'Moda', badge: '-23%', image: 'photo-1523275335684-37898b6baf30', color: '#e8e7e3' },
  { id: 3, name: 'Sneakersy Retro Runner', brand: 'FORM', price: 289, oldPrice: null, rating: 4.7, reviews: 54, category: 'Moda', badge: 'Nowość', image: 'photo-1542291026-7eec264c27ff', color: '#f0e2db' },
  { id: 4, name: 'Aparat natychmiastowy Mini', brand: 'MOMENT', price: 429, oldPrice: 499, rating: 4.9, reviews: 212, category: 'Elektronika', badge: null, image: 'photo-1516035069371-29a1b244cc32', color: '#e6e9e3' },
  { id: 5, name: 'Torebka skórzana Everyday', brand: 'ATELIER 8', price: 399, oldPrice: null, rating: 4.8, reviews: 39, category: 'Dom i styl', badge: 'Bestseller', image: 'photo-1548036328-c9fa89d128fa', color: '#ece5df' },
  { id: 6, name: 'Okulary przeciwsłoneczne Sol', brand: 'FORMA', price: 179, oldPrice: 229, rating: 4.6, reviews: 67, category: 'Moda', badge: '-22%', image: 'photo-1511499767150-a48a237f0083', color: '#e8e6e2' },
  { id: 7, name: 'Perfumy Cedar & Coast 50 ml', brand: 'OFFICINA', price: 259, oldPrice: null, rating: 4.9, reviews: 103, category: 'Uroda', badge: 'Wybór dnia', image: 'photo-1541643600914-78b084683601', color: '#e8e4de' },
  { id: 8, name: 'Głośnik przenośny Sound Go', brand: 'SONIQ', price: 199, oldPrice: 259, rating: 4.7, reviews: 91, category: 'Elektronika', badge: '-23%', image: 'photo-1608043152269-423dbba4e7e1', color: '#e4e6e3' },
]

const categories = [
  { name: 'Wszystko', mark: '✳' },
  { name: 'Elektronika', mark: '⌁' },
  { name: 'Moda', mark: '◌' },
  { name: 'Dom i styl', mark: '⌂' },
  { name: 'Uroda', mark: '✳' },
]

const formatPrice = (price) => `${price.toLocaleString('pl-PL')} zł`

function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Wszystko')
  const [sort, setSort] = useState('popular')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [favorites, setFavorites] = useState([])
  const [cart, setCart] = useState({})
  const [cartOpen, setCartOpen] = useState(false)
  const [notice, setNotice] = useState('')

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesCategory = category === 'Wszystko' || product.category === category
      const matchesQuery = `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(query.toLowerCase())
      const matchesMinPrice = minPrice === '' || product.price >= Number(minPrice)
      const matchesMaxPrice = maxPrice === '' || product.price <= Number(maxPrice)
      return matchesCategory && matchesQuery && matchesMinPrice && matchesMaxPrice
    })

    if (sort === 'price-low') return filtered.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') return filtered.sort((a, b) => b.price - a.price)
    return filtered
  }, [category, maxPrice, minPrice, query, sort])

  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)
  const cartTotal = products.reduce((sum, product) => sum + product.price * (cart[product.id] || 0), 0)

  function addToCart(product) {
    setCart((current) => ({ ...current, [product.id]: (current[product.id] || 0) + 1 }))
    setNotice(`${product.name} dodano do koszyka`)
    window.setTimeout(() => setNotice(''), 2400)
  }

  function changeQuantity(productId, amount) {
    setCart((current) => {
      const quantity = (current[productId] || 0) + amount
      if (quantity <= 0) {
        const next = { ...current }
        delete next[productId]
        return next
      }
      return { ...current, [productId]: quantity }
    })
  }

  return (
    <div className="storefront">
      <div className="announcement"><span>DARMOWA DOSTAWA</span> od 199 zł <span className="announcement-separator">·</span> Zamów dziś, odbierz szybko</div>
      <header className="site-header">
        <div className="header-main">
          <button className="icon-button mobile-menu" aria-label="Otwórz menu"><Menu size={21} /></button>
          <a className="wordmark" href="#top" aria-label="Dobry Wybór, strona główna">dobry<span>wybór</span><i>.</i></a>
          <form className="search-box" onSubmit={(event) => event.preventDefault()}>
            <Search size={19} aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Czego szukasz?" aria-label="Szukaj produktów" />
            <button type="submit">Szukaj</button>
          </form>
          <div className="header-actions">
            <button className="action-link account-action" aria-label="Moje konto"><UserRound size={20} /><span>Konto</span></button>
            <button className="action-link favorites-action" aria-label="Ulubione" onClick={() => setNotice(favorites.length ? `Masz ${favorites.length} zapisanych produktów` : 'Dodaj produkt do ulubionych')}><Heart size={20} /><span>Ulubione</span>{favorites.length > 0 && <b className="action-count">{favorites.length}</b>}</button>
            <button className="action-link cart-action" aria-label={`Koszyk, ${cartCount} produktów`} onClick={() => setCartOpen(true)}><ShoppingBag size={21} /><span>Koszyk</span><b className="action-count">{cartCount}</b></button>
          </div>
        </div>
        <nav className="main-nav" aria-label="Kategorie">
          <button className="all-categories"><Menu size={16} /> Kategorie <ChevronDown size={14} /></button>
          <a href="#oferty">Okazje dnia <span className="nav-dot" /></a>
          <a href="#produkty">Bestsellery</a>
          <a href="#produkty">Nowości</a>
          <span className="nav-location"><MapPin size={15} /> Dostawa do całej Polski</span>
        </nav>
      </header>

      <main id="top">
        <section className="hero" id="oferty">
          <img className="hero-image" src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&q=85" alt="Starannie dobrane ubrania i dodatki na nowy sezon" />
          <div className="hero-shade" />
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={14} /> DOBRY WYBÓR NA CO DZIEŃ</div>
            <h1>Dobry wybór,<br /><em>lepsze ceny.</em></h1>
            <p>Znajdź coś dla siebie wśród sprawdzonych ofert.</p>
            <a className="hero-cta" href="#produkty">Przeglądaj oferty <ArrowRight size={17} /></a>
          </div>
        </section>

        <section className="catalog" id="produkty">
          <div className="section-heading">
            <div><div className="eyebrow section-eyebrow">DOBRE OFERTY</div><h2>Polecane produkty</h2></div>
            <a className="text-link" href="#produkty">Poznaj wszystkie produkty <ArrowRight size={16} /></a>
          </div>
          <div className="catalog-toolbar">
            <div className="category-tabs" role="tablist" aria-label="Filtruj kategorię">
              {categories.map((item) => <button key={item.name} role="tab" aria-selected={category === item.name} className={category === item.name ? 'category-tab active' : 'category-tab'} onClick={() => setCategory(item.name)}><span>{item.mark}</span>{item.name}</button>)}
            </div>
            <div className="catalog-controls">
              <div className="price-filter" role="group" aria-label="Filtruj cenę">
                <label>od <input type="number" min="0" step="1" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} placeholder="min" aria-label="Cena od" /></label>
                <label>do <input type="number" min="0" step="1" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} placeholder="max" aria-label="Cena do" /></label>
                <span>zł</span>
              </div>
              <label className="sort-select"><ArrowDownWideNarrow size={16} /><span className="sr-only">Sortuj produkty</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="popular">Polecane</option><option value="price-low">Cena: od najniższej</option><option value="price-high">Cena: od najwyższej</option></select><ChevronDown size={14} /></label>
            </div>
          </div>

          {visibleProducts.length ? <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap" style={{ backgroundColor: product.color }}>
                  <img src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=700&q=80`} alt={product.name} loading="lazy" />
                  {product.badge && <span className={product.badge.startsWith('-') ? 'product-badge discount' : 'product-badge'}>{product.badge}</span>}
                  <button className={favorites.includes(product.id) ? 'favorite-button selected' : 'favorite-button'} aria-label={favorites.includes(product.id) ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'} onClick={() => setFavorites((current) => current.includes(product.id) ? current.filter((id) => id !== product.id) : [...current, product.id])}><Heart size={18} fill={favorites.includes(product.id) ? 'currentColor' : 'none'} /></button>
                  <button className="quick-add" onClick={() => addToCart(product)}><Plus size={16} /> Dodaj do koszyka</button>
                </div>
                <div className="product-info">
                  <div className="product-brand">{product.brand}</div>
                  <h3>{product.name}</h3>
                  <div className="product-rating"><Star size={13} fill="currentColor" /><b>{product.rating}</b><span>({product.reviews})</span></div>
                  <div className="product-price"><strong>{formatPrice(product.price)}</strong>{product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}</div>
                  <div className="delivery-note"><Check size={12} /> Dostawa jutro</div>
                </div>
              </article>
            ))}
          </div> : <div className="empty-results"><Search size={24} /><b>Nie znaleźliśmy takich produktów</b><span>Zmień kategorię, cenę lub wpisz inną frazę.</span><button onClick={() => { setQuery(''); setCategory('Wszystko'); setMinPrice(''); setMaxPrice('') }}>Pokaż wszystkie produkty</button></div>}

          <div className="catalog-foot"><span>Pokazujesz {visibleProducts.length} z {products.length} produktów</span><button onClick={() => { setCategory('Wszystko'); setQuery(''); setMinPrice(''); setMaxPrice('') }}>Zobacz cały katalog <ArrowRight size={15} /></button></div>
        </section>

      </main>

      <footer className="site-footer"><a className="wordmark footer-mark" href="#top">dobry<span>wybór</span><i>.</i></a><span>Zakupy, które mają sens.</span><span>© 2026 Dobry Wybór</span></footer>

      {notice && <div className="toast" role="status"><Check size={17} /> {notice}<button onClick={() => setNotice('')} aria-label="Zamknij"><X size={15} /></button></div>}

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}>
        <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Twój koszyk" onClick={(event) => event.stopPropagation()}>
          <div className="drawer-heading"><div><span className="eyebrow">DOBRY WYBÓR</span><h2>Twój koszyk <span>({cartCount})</span></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Zamknij koszyk"><X size={21} /></button></div>
          {cartCount === 0 ? <div className="empty-cart"><ShoppingBag size={34} /><b>Twój koszyk czeka na dobre rzeczy.</b><span>Dodaj coś, co wpadło Ci w oko.</span><button onClick={() => setCartOpen(false)}>Wróć do zakupów</button></div> : <>
            <div className="cart-items">{products.filter((product) => cart[product.id]).map((product) => <div className="cart-item" key={product.id}><img src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=160&q=75`} alt="" /><div className="cart-item-info"><b>{product.name}</b><span>{formatPrice(product.price)}</span><div className="quantity-control"><button onClick={() => changeQuantity(product.id, -1)} aria-label="Zmniejsz ilość"><Minus size={13} /></button><span>{cart[product.id]}</span><button onClick={() => changeQuantity(product.id, 1)} aria-label="Zwiększ ilość"><Plus size={13} /></button></div></div><strong>{formatPrice(product.price * cart[product.id])}</strong></div>)}</div>
            <div className="cart-summary"><div><span>Razem</span><strong>{formatPrice(cartTotal)}</strong></div><small>{cartTotal >= 199 ? 'Dostawa gratis!' : `Do darmowej dostawy brakuje ${formatPrice(199 - cartTotal)}`}</small><button onClick={() => setNotice('Przejście do zamówienia będzie dostępne wkrótce')}>Przejdź do dostawy <ArrowRight size={17} /></button></div>
          </>}
        </aside>
      </div>}
    </div>
  )
}

export default App
