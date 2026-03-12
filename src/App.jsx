import { useEffect, useState } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import logoImage from './assets/The Claritas Company-logo.png'
import heroProjectImage from './assets/hero-project.jpg'
import aboutImage from './assets/about-image.jpg'
import debrisServiceImage from './assets/service-debris.jpg'
import tenantImage from './assets/tenant-image.jpg'
import demolitionServiceImage from './assets/service-demolition.jpg'
import sitePrepImage from './assets/service-site-prep.jpg'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Why The Claritas Company', href: '/why-The Claritas Company' },
  { label: 'Contact', href: '/contact' },
]

const serviceGroups = [
  {
    title: 'Commercial Cleaning',
    image: demolitionServiceImage,
    imageAlt: 'Demolition services project site with heavy equipment',
    items: [
      'Full facility cleaning services',
      'Office and commercial property cleaning ',
      'Common areas and high-traffic space cleaning',
      'Scheduled maintenance cleaning',
    ],
  },
  {
    title: 'Industrial Cleaning',
    image: sitePrepImage,
    imageAlt: 'Site preparation work with demolition equipment on location',
    items: [
      'Warehouse cleaning',
      'Manufacturing facility cleaning',
      'Equipment and production area cleaning ',
      'Industrial floor and surface cleaning',
    ],
  },
  {
    title: 'Construction Cleaning',
    image: debrisServiceImage,
    imageAlt: 'Debris removal and disposal work on a demolition site',
    items: [
      'New construction cleanup',
      'Contractor turnover cleaning',
      'Contractor punch-list cleaning',
      'Jobsite debris and surface preparation',
    ],
  },
  {
    title: 'Tenant & Interior Build-Out Cleaning',
    image: tenantImage,
    imageAlt: 'Debris removal and disposal work on a demolition site',
    items: [
      'Tenant improvement cleanup',
      'Interior build-out cleaning',
      'Office and retail space preparation',
      'Move-in ready final cleaning',
    ],
  },
]

const aboutPoints = [
  'Execute with precision and accountability',
  'Maintain aggressive schedules without sacrificing safety',
  'Coordinate cleanly with all trades and project teams',
  'Solve jobsite challenges quickly and intelligently',
  'Stand behind our work',
  'Deliver consistent, inspection-ready results on every project',
]

const whyCards = [
  {
    number: '01',
    title: 'Field-Tested Leadership',
    text: 'Our team is built from real jobsite experience. We understand construction sequencing, coordination, and facility standards — which means fewer disruptions and better results.',
  },
  {
    number: '02',
    title: 'Precision Execution',
    text: 'Cleaning on active job sites and operational facilities requires careful planning and coordination. Our team works alongside contractors and facility managers to deliver results efficiently and on schedule.',
    result: 'Result: cleaner spaces, smoother turnovers, and fewer project delays.',
  },
  {
    number: '03',
    title: 'Schedule-Driven Performance',
    text: 'We plan ahead, staff appropriately, and stay aligned with project milestones and facility schedules to ensure spaces are clean and ready when they are needed.',
  },
  {
    number: '04',
    title: 'Solutions in the Field',
    text: 'When challenges arise, we respond quickly with practical solutions that keep projects moving and facilities operating smoothly.',
  },
  {
    number: '05',
    title: 'Safety First',
    text: 'Our trained team follows disciplined safety practices that protect our crew, our partners, and the jobsite — because safe work produces better results.',
  },
  {
    number: '06',
    title: 'Reliable Performance',
    text: 'Experienced cleaning professionals, dependable service, and strong coordination with project teams ensure every job is completed with consistency and care.',
  },
]

const differenceItems = [
  'Experienced cleaning professionals',
  'Coordination that prevents delays',
  'Schedule-focused execution',
  'Rapid problem solving on the jobsite',
  'Safe, compliant jobsite practices',
  'Reliable performance you can depend on',
]

function Placeholder({ title, subtitle, className = '' }) {
  return (
    <div className={`image-placeholder ${className}`.trim()} aria-label={title}>
      <div>
        <span>{title}</span>
        <small>{subtitle}</small>
      </div>
    </div>
  )
}

function PageHero({ label, title, subtitle, dark = false }) {
  return (
    <section className={`page-hero ${dark ? 'dark' : ''}`}>
      <div className="container section-intro centered narrow">
        <p className="section-label">{label}</p>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  )
}

function HomePage() {
  return (
    <section className="hero home-hero-simple">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Where precision meets cleanliness</p>
          <h1>Professional Commercial Cleaning Services</h1>
          <h2>Exceptional Cleaning. Safety First. Delivered On Schedule.</h2>
          <p className="hero-text">
            The Claritas Company provides professional cleaning services for commercial, industrial, construction, and property management environments. We help contractors, property owners, and facility managers keep spaces clean, safe, and ready for operation.
          </p>
          <div className="hero-actions">
            <NavLink className="button button-primary" to="/contact">
              Request Quote
            </NavLink>
            <NavLink className="button button-secondary" to="/services">
              View Services
            </NavLink>
          </div>
        </div>

        <div className="hero-image-wrap">
          <img src={heroProjectImage} alt="Demolition project site" className="hero-project-image" />
        </div>
      </div>
    </section>
  )
}

function AboutPage() {
  return (
    <>
      <PageHero
        label="About Us"
        title="Built on Grit. Driven by Precision. Trusted to Deliver."
        subtitle="The Claritas Company was founded on hard work, integrity, and relentless execution in the field."
        dark
      />
      <section className="section about-section">
        <div className="container section-intro">
          <p>
            The Claritas Company was created with a simple focus: providing dependable commercial cleaning services that help businesses operate in safe, well-maintained environments. From active construction projects to operating commercial facilities, we understand that clean, properly maintained spaces are essential to day-to-day operations.
          </p>
          <p>
          Our team brings years of hands-on experience working in demanding job site environments, where attention to detail, consistency, and accountability are critical. That background shaped a company built around reliability, professionalism, and doing the work the right way.
          </p>
          <p>
            Today, The Claritas Company provides commercial cleaning services for public and private sector clients across commercial facilities, industrial spaces, construction sites, and property management environments.
          </p>
        </div>

        <div className="container about-grid">
          <div className="about-copy">
            <h3>Clients rely on The Claritas Company because we:</h3>
            <div className="feature-grid compact">
              {aboutPoints.map((point) => (
                <article className="feature-card small" key={point}>
                  <span className="feature-check">✓</span>
                  <p>{point}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="about-image-wrap">
            <img src={aboutImage} alt="Demolition equipment and crew on site" className="about-page-image" />
          </div>
        </div>
      </section>
    </>
  )
}

function ServicesPage() {
  return (
    <>
      <PageHero
        label="Core Services"
        title="Professional cleaning that keeps spaces operating."
        subtitle="The Claritas Company helps contractors, property managers, and businesses keep spaces clean, safe, and ready for operation."
        dark
      />
      <section className="section services-section services-page-section">
        <div className="container service-grid">
          {serviceGroups.map((group) => (
            <article className="service-card" key={group.title}>
              {group.image ? (
                <div className="service-image-wrap">
                  <img src={group.image} alt={group.imageAlt} className="service-card-image" />
                </div>
              ) : (
                <Placeholder
                  className="service-image"
                  title={`${group.title} Image`}
                  subtitle="Replace with project photo"
                />
              )}
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

function WhyPage() {
  return (
    <>
      <PageHero
        label="Why The Claritas Company"
        title="Cleaning That Keep Projects and Facilities Running."
        subtitle="The Claritas Company delivers professional commercial cleaning services focused on coordination, reliability, and efficient execution across construction sites, facilities, and operational environments."
        dark
      />
      <section className="section why-section why-page-section">
        <div className="container section-intro centered narrow light-text">
          <p className="accent-line">Integrity in every detail. Performance in every space.</p>
          <p>
            We help contractors and property owners protect timelines, maintain clean and safe environments, and deliver spaces that are ready for operation.
          </p>
        </div>

        <div className="container why-grid">
          {whyCards.map((card) => (
            <article className="why-card" key={card.number}>
              <span className="why-number">{card.number}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              {card.result && <p className="result-line">{card.result}</p>}
            </article>
          ))}
        </div>
      </section>

      <section className="section difference-section">
        <div className="container difference-wrap">
          <div>
            <p className="section-label">The Claritas Company Difference</p>
            <h2>Built to perform in real jobsite and facility environments.</h2>
            <p>
               We understand that cleanliness is not just appearance — it is critical to safety, operations, and long-term facility performance. Our team delivers professional cleaning that keeps construction sites and operational spaces running smoothly.
            </p>
          </div>
          <div className="difference-list">
            {differenceItems.map((item) => (
              <div className="difference-item" key={item}>
                <span>✓</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact Us"
        title="Request a quote or get in touch with our team."
        subtitle="We’re here to discuss your project scope, schedule, and cleaning needs."
        dark
      />
      <section className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-copy">
            <h2>Get In Touch</h2>
            <p>Tell us about your project and we&apos;ll follow up promptly.</p>
            <div className="contact-list">
              <div>
                <h4>Phone</h4>
                <p>(555) 000-0000</p>
              </div>
              <div>
                <h4>Email</h4>
                <p>info@BlueBeamElectric.com</p>
              </div>
              <div>
                <h4>Hours</h4>
                <p>Monday – Friday: 7am – 6pm</p>
                <p>Saturday: 8am – 2pm</p>
              </div>
            </div>
          </div>

          <form className="contact-form">
            <div className="form-grid">
              <label>
                Full Name *
                <input type="text" placeholder="John Smith" />
              </label>
              <label>
                Email *
                <input type="email" placeholder="john@example.com" />
              </label>
              <label>
                Phone
                <input type="tel" placeholder="(555) 000-0000" />
              </label>
              <label>
                Service Needed
                <select defaultValue="">
                  <option value="" disabled>Select a service</option>
                  <option>Structural demolition</option>
                  <option>Interior / selective demolition</option>
                  <option>Site preparation</option>
                  <option>Debris removal & disposal</option>
                </select>
              </label>
            </div>
            <label>
              Message *
              <textarea rows="6" placeholder="Describe what you need..." />
            </label>
            <button className="button button-primary" type="submit">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const pageTitles = {
    '/': 'Home',
    '/about': 'About',
    '/services': 'Services',
    '/why-The Claritas Company': 'Why The Claritas Company',
    '/contact': 'Contact',
  }

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false)
    window.addEventListener('resize', closeMenu)
    return () => window.removeEventListener('resize', closeMenu)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.title = pageTitles[location.pathname] || 'The Claritas Company'
  }, [location.pathname])

  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="container nav-row">
          <NavLink className="brand" to="/">
            <span className="brand-mark" aria-hidden="true"><img src={logoImage} alt="" className="brand-logo-image" /></span>
            <span className="brand-text">The Claritas Company</span>
          </NavLink>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) => (isActive ? 'active' : '')}
                end={item.href === '/'}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink className="button button-primary mobile-only" to="/contact">
              Request Quote
            </NavLink>
          </nav>

          <div className="nav-actions">
            <NavLink className="button button-primary desktop-only" to="/contact">
              Request Quote
            </NavLink>
            <button
              className={`menu-toggle ${menuOpen ? 'open' : ''}`}
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/why-The Claritas Company" element={<WhyPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

        <footer className="footer">
  <div className="container footer-grid footer-grid-compact">
    <div className="footer-company">
      <NavLink className="brand footer-brand" to="/">
        <span className="brand-mark" aria-hidden="true"><img src={logoImage} alt="" className="brand-logo-image" /></span>
        <span className="brand-text">The Claritas Company</span>
      </NavLink>
      <p>
       Professional commercial cleaning services built for reliability, safety, and dependable execution.
      </p>
    </div>

    <div>
      <h4>Navigation</h4>
      <div className="footer-links">
        {navItems.map((item) => (
          <NavLink key={item.href} to={item.href} end={item.href === '/'}>
            {item.label}
          </NavLink>
        ))}
      </div>
    </div>

    <div>
      <h4>Services</h4>
      <div className="footer-links">
        <NavLink to="/services">Commercial Cleaning</NavLink>
        <NavLink to="/services">Industrial Cleaning</NavLink>
        <NavLink to="/services">Construction Cleaning</NavLink>
        <NavLink to="/services">Tenant & Interior Build-Out Cleaning</NavLink>
      </div>
    </div>

    <div className="footer-contact">
      <h4>Get In Touch</h4>
      <div className="footer-links">
        <a href="tel:5550000000">(555) 000-0000</a>
        <NavLink className="button button-primary footer-button" to="/contact">
          Request a Quote
        </NavLink>
      </div>
    </div>
  </div>

  <div className="container footer-bottom">
    <p>© 2026 The Claritas Company All rights reserved.</p>
    <p>Where Precision Meets Cleanliness</p>
  </div>
</footer>
    </div>
  )
}

export default App
