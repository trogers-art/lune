import { useState } from 'react'

// ─── DATA ──────────────────────────────────────────────
const SERVICES = [
  {
    name: 'Gel Manicure',
    desc: 'Long-lasting color with a mirror finish. Includes cuticle care, shaping, and your choice of gel polish. Lasts 3-4 weeks.',
    price: '$45',
    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop',
    imgAlt: 'Gel manicure with glossy finish',
  },
  {
    name: 'Acrylic Set',
    desc: 'Full set of sculpted acrylics. Custom shape and length. Includes color of your choice — gel polish or traditional lacquer.',
    price: '$65',
    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop&crop=right',
    imgAlt: 'Acrylic nail set with custom shape',
  },
  {
    name: 'Spa Pedicure',
    desc: 'Foot soak, exfoliation, callus treatment, massage, and polish. The full treatment. Allow 60 minutes.',
    price: '$55',
    img: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?w=600&q=80&fit=crop',
    imgAlt: 'Spa pedicure treatment',
  },
  {
    name: 'Nail Art',
    desc: 'Custom hand-painted designs, chrome powder, foils, or 3D elements. Priced by complexity — ask at booking.',
    price: '$20+',
    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop&crop=left',
    imgAlt: 'Detailed nail art design',
  },
  {
    name: 'Dip Powder',
    desc: 'Stronger than gel, lighter than acrylic. No UV lamp required. Odor-free application with a natural finish.',
    price: '$50',
    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop&crop=top',
    imgAlt: 'Dip powder manicure',
  },
  {
    name: 'Bridal Package',
    desc: 'Full manicure and pedicure for the bride and up to 3 members of your party. Book at least 2 weeks in advance.',
    price: '$180+',
    img: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?w=600&q=80&fit=crop&crop=right',
    imgAlt: 'Bridal nail package',
  },
]

const GALLERY = [
  { img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop', alt: 'Nail art design 1', wide: false },
  { img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&q=80&fit=crop&crop=center', alt: 'Nail art showcase', wide: true },
  { img: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?w=600&q=80&fit=crop', alt: 'Pedicure close up', wide: false },
  { img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop&crop=bottom', alt: 'Gel nails close up', wide: false },
  { img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&q=80&fit=crop&crop=entropy', alt: 'Nail studio work', wide: true },
  { img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop&crop=faces', alt: 'Acrylic set design', wide: false },
]

const REVIEWS = [
  {
    text: 'Best gel manicure I have ever had. The detail work on my nail art was flawless and it lasted a full four weeks without a chip.',
    author: 'Melissa T. — Newport Beach',
    stars: 5,
  },
  {
    text: 'I drive from Irvine specifically to come here. The atmosphere is calm, clean, and the staff actually listens to what you want.',
    author: 'Rachel K. — Irvine',
    stars: 5,
  },
  {
    text: 'Booked online in under a minute. Came in the next morning, left with the best acrylics I have had in years. Will not go anywhere else.',
    author: 'Dana W. — Costa Mesa',
    stars: 5,
  },
]

const MARQUEE_ITEMS = [
  'Gel Manicure', 'Acrylic Sets', 'Nail Art', 'Spa Pedicure',
  'Dip Powder', 'Bridal Packages', 'Chrome & Foils', 'Walk-ins Welcome',
]

// ─── NAV ───────────────────────────────────────────────
function Nav() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <nav>
      <div className="nav-inner">
        <div className="nav-logo">
          <div className="nav-logo-name">Lune Nail Studio</div>
          <div className="nav-logo-loc">Newport Beach, California</div>
        </div>
        <ul className="nav-links">
          {[['services', 'Services'], ['gallery', 'Gallery'], ['about', 'About'], ['book', 'Book']].map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollTo(id) }}>{label}</a>
            </li>
          ))}
        </ul>
        <button className="nav-book-btn" onClick={() => scrollTo('book')}>
          Book Now
        </button>
      </div>
    </nav>
  )
}

// ─── HERO ──────────────────────────────────────────────
function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero" id="home">
      <div className="hero-left">
        <div className="hero-eyebrow">Newport Beach, California</div>
        <h1>
          Where nails
          <br />
          become <em>art.</em>
        </h1>
        <p className="hero-sub">
          Gel, acrylics, nail art, and spa pedicures in a calm, beautifully appointed studio. Walk-ins welcome. Online booking always open.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => scrollTo('book')}>
            Book an Appointment
          </button>
          <button className="btn-outline" onClick={() => scrollTo('services')}>
            View Services
          </button>
        </div>
        <div className="hero-trust">
          {['Walk-ins Welcome', 'Online Booking', 'Licensed Techs', 'OC Local'].map((t) => (
            <div className="hero-trust-item" key={t}>
              <div className="hero-trust-dot" />
              {t}
            </div>
          ))}
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-photo hero-photo-main">
          <img
            src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&q=80&fit=crop"
            alt="Beautiful gel nail manicure"
          />
        </div>
        <div className="hero-photo">
          <img
            src="https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?w=800&q=80&fit=crop"
            alt="Spa pedicure treatment"
          />
        </div>
        <div className="hero-photo">
          <img
            src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80&fit=crop&crop=right"
            alt="Nail art close up"
          />
        </div>
      </div>
    </section>
  )
}

// ─── MARQUEE ───────────────────────────────────────────
function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  return (
    <div className="marquee-strip">
      <div className="marquee-track">
        {items.map((item, i) => (
          <div className="marquee-item" key={i}>
            {item}
            <div className="marquee-sep" />
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── SERVICES ──────────────────────────────────────────
function Services() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-eyebrow">What We Offer</div>
        <h2 className="section-title">Services & <em>Pricing</em></h2>
        <p className="section-sub">
          Every service includes consultation, cuticle care, and as much time as your nails need. No rushing.
        </p>
        <div className="services-grid">
          {SERVICES.map((s) => (
            <div className="service-card" key={s.name}>
              <div className="service-card-photo">
                <img src={s.img} alt={s.imgAlt} />
              </div>
              <div className="service-name">{s.name}</div>
              <div className="service-desc">{s.desc}</div>
              <div className="service-price">
                <span className="service-price-from">From</span>
                {s.price}
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <button className="btn-primary" onClick={() => scrollTo('book')}>
            Book a Service
          </button>
        </div>
      </div>
    </section>
  )
}

// ─── GALLERY ───────────────────────────────────────────
function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="gallery-header">
          <div>
            <div className="section-eyebrow">Our Work</div>
            <h2 className="section-title">The Gallery</h2>
          </div>
          <p style={{ fontSize: '0.85rem', fontWeight: 300, color: 'var(--text-muted)', maxWidth: '280px', lineHeight: 1.7 }}>
            Every set is photographed with the client's permission. Follow us on Instagram for daily updates.
          </p>
        </div>
        <div className="gallery-grid">
          {GALLERY.map((item, i) => (
            <div className={`gallery-item${item.wide ? ' gallery-item-wide' : ''}`} key={i}>
              <img src={item.img} alt={item.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── ABOUT ─────────────────────────────────────────────
function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-inner">
          <div className="about-photo-wrap">
            <div className="about-photo">
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80&fit=crop&crop=face"
                alt="Lune Nail Studio owner"
              />
            </div>
            <div className="about-photo-accent" />
          </div>
          <div>
            <div className="section-eyebrow">About the Studio</div>
            <h2 className="section-title">A studio built for <em>you.</em></h2>
            <div className="about-body">
              <p>
                Lune Nail Studio opened in Newport Beach in 2018 with one goal: create a space where women actually want to spend an hour. Not rushed, not clinical, not loud.
              </p>
              <p>
                Every technician is licensed and continuing their education. We use non-toxic, cruelty-free polish brands and sterilize tools between every single client.
              </p>
              <p>
                Walk-ins are always welcome, but booking online takes 30 seconds and guarantees your preferred technician.
              </p>
            </div>
            <div className="about-stats">
              {[
                { num: '6+', label: 'Years in Newport Beach' },
                { num: '4', label: 'Licensed technicians' },
                { num: '500+', label: 'Five-star reviews' },
                { num: '0', label: 'Toxic chemicals used' },
              ].map((s) => (
                <div className="about-stat" key={s.label}>
                  <div className="about-stat-num">{s.num}</div>
                  <div className="about-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── REVIEWS ───────────────────────────────────────────
function Reviews() {
  return (
    <section className="reviews">
      <div className="container">
        <div className="section-eyebrow">Client Reviews</div>
        <h2 className="section-title" style={{ color: 'var(--ivory)' }}>What they're saying</h2>
        <div className="reviews-grid">
          {REVIEWS.map((r) => (
            <div className="review-card" key={r.author}>
              <div className="review-stars">
                {Array.from({ length: r.stars }).map((_, i) => (
                  <div className="review-star" key={i} />
                ))}
              </div>
              <div className="review-text">{`"${r.text}"`}</div>
              <div className="review-author">{r.author}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── BOOKING ───────────────────────────────────────────
function Booking() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', date: '', time: '', notes: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = () => { if (form.name && form.service && form.date) setSubmitted(true) }

  return (
    <section className="booking" id="book">
      <div className="container">
        <div className="booking-inner">
          <div className="booking-pitch">
            <div className="section-eyebrow">Online Booking</div>
            <h2 className="section-title">Book your <em>appointment.</em></h2>
            <p className="section-sub">
              No phone tag, no waiting. Pick your service, choose a time, and you're confirmed. Walk-ins are always welcome but booking guarantees your spot.
            </p>
            <div className="booking-perks">
              {[
                'Book in under 60 seconds — no account required',
                'Choose your preferred technician at booking',
                'Free cancellation up to 24 hours before',
                'Confirmation sent by text immediately',
                'Walk-ins welcome based on availability',
              ].map((p) => (
                <div className="booking-perk" key={p}>
                  <div className="booking-perk-dot" />
                  {p}
                </div>
              ))}
            </div>
          </div>

          <div className="booking-form-wrap">
            {submitted ? (
              <div className="form-success">
                <div className="form-success-mark">
                  <svg viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div className="form-success-title">You're booked.</div>
                <div className="form-success-sub">
                  We'll send a confirmation text to your phone shortly. See you soon.
                </div>
              </div>
            ) : (
              <>
                <div className="booking-form-title">Request an Appointment</div>
                <div className="booking-form-sub">
                  We'll confirm your time within the hour.
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name</label>
                    <input type="text" name="name" placeholder="Jane Smith" value={form.name} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" name="phone" placeholder="(949) 555-0000" value={form.phone} onChange={handleChange} />
                  </div>
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" placeholder="you@email.com" value={form.email} onChange={handleChange} />
                </div>

                <div className="form-group">
                  <label>Service</label>
                  <select name="service" value={form.service} onChange={handleChange}>
                    <option value="">Choose a service...</option>
                    {SERVICES.map((s) => (
                      <option key={s.name} value={s.name}>{s.name} — {s.price}</option>
                    ))}
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Preferred Date</label>
                    <input type="date" name="date" value={form.date} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>Preferred Time</label>
                    <select name="time" value={form.time} onChange={handleChange}>
                      <option value="">Select a time...</option>
                      {['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'].map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Notes (optional)</label>
                  <textarea name="notes" placeholder="Inspo, preferences, anything we should know..." value={form.notes} onChange={handleChange} />
                </div>

                <button className="form-submit" onClick={handleSubmit}>
                  Request Appointment
                </button>
                <div className="form-note">
                  No credit card required. Confirmed within the hour.
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── FOOTER ────────────────────────────────────────────
function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="footer-brand-name">Lune Nail Studio</div>
            <div className="footer-brand-loc">Newport Beach, California</div>
            <div className="footer-brand-desc">
              A calm, beautifully appointed nail studio serving Newport Beach and surrounding OC communities since 2018.
            </div>
          </div>
          <div>
            <div className="footer-col-title">Navigate</div>
            <ul className="footer-links">
              {[['services', 'Services'], ['gallery', 'Gallery'], ['about', 'About'], ['book', 'Book Now']].map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollTo(id) }}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Contact</div>
            <div className="footer-contact-item">
              <a href="tel:9495550198">(949) 555-0198</a>
            </div>
            <div className="footer-contact-item">
              <a href="mailto:hello@lunenailstudio.com">hello@lunenailstudio.com</a>
            </div>
            <div className="footer-contact-item">Fashion Island area, Newport Beach, CA</div>
            <div className="footer-contact-item">Tue–Sat 9am–7pm · Sun 10am–5pm</div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">
            © {new Date().getFullYear()} Lune Nail Studio. Newport Beach, CA.
          </div>
          <div className="footer-credit">
            Site by{' '}
            <a href="https://rogers-websolutions.com" target="_blank" rel="noopener noreferrer">
              Rogers Web Solutions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── APP ───────────────────────────────────────────────
export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <Services />
      <Gallery />
      <About />
      <Reviews />
      <Booking />
      <Footer />
    </>
  )
}
