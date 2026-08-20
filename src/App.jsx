import { useEffect, useState } from 'react'
import { ArrowRight, ChevronDown, Flame, MapPin, Menu, Phone, Star, X } from 'lucide-react'

const phone = '609-989-1912'
const secondPhone = '609-989-1928'
const mapUrl = 'https://goo.gl/maps/VPv47ND3uJDashKN9'
const menuPages = Array.from({ length: 6 }, (_, index) => `images/menu-${index + 1}.webp`)

function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('revealed'))
    }, { threshold: 0.12 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setNavOpen(false)
  }

  return (
    <div className="site-shell">
      <div className="topbar">
        <a href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={15} />1007 Hamilton Ave, Trenton, NJ 08629</a>
        <a href={`tel:${phone.replaceAll('-', '')}`}><Phone size={15} />Call {phone}</a>
      </div>

      <header className="nav-wrap">
        <nav className="nav container" aria-label="Primary navigation">
          <button className="brand" onClick={() => scrollTo('home')} aria-label="Back to top">
            <img src="images/logo.png" alt="La Parrilla Steak House" />
          </button>
          <button className="mobile-toggle" onClick={() => setNavOpen(!navOpen)} aria-label="Toggle menu">{navOpen ? <X /> : <Menu />}</button>
          <div className={`nav-links ${navOpen ? 'open' : ''}`}>
            <button onClick={() => scrollTo('home')}>Home</button>
            <button onClick={() => scrollTo('story')}>Our Story</button>
            <button onClick={() => scrollTo('visit')}>Visit</button>
            <button className="nav-cta" onClick={() => setMenuOpen(true)}>View Menu <ArrowRight size={16} /></button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grain" />
          <div className="hero-layout container">
            <div className="hero-content">
              <p className="eyebrow hero-eyebrow"><span /> Trenton, New Jersey</p>
              <h1><span>Fired by</span><br />tradition.<br /><em>Made to gather.</em></h1>
              <p className="hero-copy">Authentic Guatemalan cooking, flame-grilled meats, and the unmistakable flavors of home.</p>
              <div className="hero-actions">
                <button className="button primary" onClick={() => setMenuOpen(true)}>Explore our menu <ArrowRight size={18} /></button>
                <a className="button ghost" href={`tel:${phone.replaceAll('-', '')}`}><Phone size={18} />Call to order</a>
              </div>
            </div>
            <aside className="hero-card">
              <p>Today at La Parrilla</p>
              <div><Flame /><strong>Breakfast<br />Lunch<br />Dinner</strong></div>
              <span>Authentic recipes. Generous plates. A table for everyone.</span>
              <button onClick={() => scrollTo('visit')}>Plan your visit <ArrowRight size={17} /></button>
            </aside>
          </div>
          <div className="hero-seal" aria-hidden="true"><Flame /><span>Authentic<br />Guatemalan<br />Cooking</span></div>
          <button className="scroll-cue" onClick={() => scrollTo('story')} aria-label="Scroll to our story"><span>Discover</span><ChevronDown /></button>
        </section>

        <div className="ticker" aria-hidden="true">
          <div>AUTHENTIC GUATEMALAN CUISINE <Star /> FLAME-GRILLED FAVORITES <Star /> BREAKFAST · LUNCH · DINNER <Star /> TRENTON, NEW JERSEY <Star /> AUTHENTIC GUATEMALAN CUISINE <Star /> FLAME-GRILLED FAVORITES <Star /></div>
        </div>

        <section className="statement" data-reveal>
          <span>Desde Guatemala</span>
          <p>Food made with <em>memory, fire,</em><br />and a whole lot of heart.</p>
          <span>Hasta Trenton</span>
        </section>

        <section className="intro" id="story">
          <div className="container intro-grid" data-reveal>
            <div className="section-kicker"><span>01</span><p>Our kitchen</p></div>
            <div className="intro-copy">
              <h2>Guatemalan soul.<br />Jersey <em>fire.</em></h2>
              <p>La Parrilla is the place in Trenton to enjoy grilled and BBQ dishes made with authentic recipes and the flavor unique to the region. Join us for breakfast, lunch, or dinner—and come hungry.</p>
              <button className="text-link" onClick={() => setMenuOpen(true)}>See what’s cooking <ArrowRight size={18} /></button>
            </div>
          </div>
          <div className="feature-strip container" data-reveal>
            <div><span>01</span><h3>Authentic recipes</h3><p>Rooted in Guatemalan tradition.</p></div>
            <div><span>02</span><h3>Live-fire flavor</h3><p>Grilled meats, bold seasoning.</p></div>
            <div><span>03</span><h3>All-day dining</h3><p>Breakfast, lunch, and dinner.</p></div>
          </div>
        </section>

        <section className="menu-callout">
          <div className="menu-image" />
          <div className="menu-panel" data-reveal>
            <p className="eyebrow">From our menu</p>
            <h2>Bring your<br /><em>appetite.</em></h2>
            <p>Explore six full pages of traditional plates, flame-grilled favorites, seafood, breakfast, and more.</p>
            <button className="button primary" onClick={() => setMenuOpen(true)}>View full menu <ArrowRight size={18} /></button>
          </div>
        </section>

        <section className="menu-preview">
          <div className="container preview-heading" data-reveal>
            <div><p className="eyebrow">A taste of La Parrilla</p><h2>There’s more<br />at the <em>table.</em></h2></div>
            <p>From hearty breakfasts to sizzling parrilladas, our menu is built for sharing, celebrating, and coming back for.</p>
          </div>
          <div className="preview-track container" data-reveal>
            {[0, 1, 2].map((page, index) => (
              <button className="preview-card" key={page} onClick={() => setMenuOpen(true)} aria-label={`Open menu preview ${index + 1}`}>
                <img src={menuPages[page]} alt="" />
                <span>0{index + 1}</span>
                <div><p>{['Breakfast & classics', 'From the grill', 'Traditional favorites'][index]}</p><ArrowRight /></div>
              </button>
            ))}
          </div>
          <button className="button dark-button" onClick={() => setMenuOpen(true)}>Explore all six pages <ArrowRight size={18} /></button>
        </section>

        <section className="visit" id="visit">
          <div className="container visit-grid" data-reveal>
            <div className="visit-copy">
              <p className="eyebrow">Come visit</p>
              <h2>Your table<br />is <em>waiting.</em></h2>
              <div className="contact-list">
                <div><MapPin /><p><strong>La Parrilla Steak House</strong><br />1007 Hamilton Ave<br />Trenton, NJ 08629</p></div>
                <div><Phone /><p><a href={`tel:${phone.replaceAll('-', '')}`}>{phone}</a><br /><a href={`tel:${secondPhone.replaceAll('-', '')}`}>{secondPhone}</a></p></div>
              </div>
              <a className="button primary" href={mapUrl} target="_blank" rel="noreferrer">Get directions <ArrowRight size={18} /></a>
            </div>
            <a className="map-card" href={mapUrl} target="_blank" rel="noreferrer" aria-label="Open La Parrilla in Google Maps">
              <div className="map-pin"><MapPin size={30} /></div>
              <span>Open in Google Maps <ArrowRight size={16} /></span>
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-grid">
          <img src="images/logo.png" alt="La Parrilla Steak House" />
          <p>Authentic Guatemalan cuisine<br />in the heart of Trenton.</p>
          <div><a href={`tel:${phone.replaceAll('-', '')}`}>{phone}</a><a href={mapUrl} target="_blank" rel="noreferrer">Get directions</a></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} La Parrilla Steak House</span><button onClick={() => scrollTo('home')}>Back to top ↑</button></div>
      </footer>

      {menuOpen && <div className="menu-modal" role="dialog" aria-modal="true" aria-label="Restaurant menu">
        <div className="modal-bar"><div><p>La Parrilla Steak House</p><span>Breakfast · Lunch · Dinner</span></div><button onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button></div>
        <div className="menu-pages">{menuPages.map((src, index) => <img key={src} src={src} alt={`La Parrilla menu page ${index + 1}`} />)}</div>
      </div>}
    </div>
  )
}

export default App
