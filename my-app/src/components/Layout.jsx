import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, Star } from 'lucide-react';
import { useState, useEffect } from 'react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/numerology', label: 'Numerology' },
  { to: '/gallery', label: 'Art Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function Layout() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ─── Navbar ─── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? 'rgba(10, 10, 20, 0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201, 168, 76, 0.15)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 no-underline group">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #c9a84c, #e8c97e)' }}
              >
                <Star size={18} fill="#12103a" color="#12103a" />
              </div>
              <div>
                <span
                  className="block font-bold tracking-wide text-lg"
                  style={{ fontFamily: "'Playfair Display', serif", color: '#fff' }}
                >
                  Divine Decode
                </span>
                <span
                  className="block text-xs tracking-widest uppercase"
                  style={{ color: '#c9a84c', fontSize: '0.6rem' }}
                >
                  By MS
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="no-underline text-sm font-medium tracking-wider uppercase transition-all duration-300 relative"
                  style={{
                    color: location.pathname === link.to ? '#c9a84c' : 'rgba(255,255,255,0.8)',
                    letterSpacing: '0.1em',
                  }}
                >
                  {link.label}
                  {location.pathname === link.to && (
                    <span
                      className="absolute -bottom-1 left-0 right-0 h-px"
                      style={{ background: 'linear-gradient(90deg, #c9a84c, #e8c97e)' }}
                    />
                  )}
                </Link>
              ))}
              <Link to="/book" className="btn-primary text-xs py-3 px-6" style={{ fontFamily: "'Inter', sans-serif" }}>
                Book Consultation
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white p-2 rounded-md"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div
            className="md:hidden"
            style={{
              background: 'rgba(10, 10, 20, 0.97)',
              backdropFilter: 'blur(20px)',
              borderTop: '1px solid rgba(201, 168, 76, 0.15)',
            }}
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block text-sm font-medium tracking-widest uppercase py-3 border-b no-underline transition-colors"
                  style={{
                    color: location.pathname === link.to ? '#c9a84c' : 'rgba(255,255,255,0.7)',
                    borderColor: 'rgba(201,168,76,0.1)',
                    letterSpacing: '0.15em',
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2">
                <Link to="/book" className="btn-primary w-full justify-center">
                  Book Consultation
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ─── Page Content ─── */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* ─── Footer ─── */}
      <footer style={{ background: '#0a0a14', color: 'rgba(255,255,255,0.65)' }}>
        <div
          className="h-px w-full"
          style={{ background: 'linear-gradient(90deg, transparent, #c9a84c 30%, #e8c97e 50%, #c9a84c 70%, transparent)' }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #c9a84c, #e8c97e)' }}
                >
                  <Star size={16} fill="#12103a" color="#12103a" />
                </div>
                <span style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontWeight: 600, fontSize: '1.1rem' }}>
                  Divine Decode
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
                Blending the ancient wisdom of numerology with the beauty of fine art to guide your life's journey.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: '#c9a84c' }}>
                Quick Links
              </h4>
              <ul className="space-y-3">
                {[['/', 'Home'], ['/numerology', 'Numerology'], ['/gallery', 'Art Gallery'], ['/contact', 'Contact'], ['/admin/login', 'Sign In']].map(([href, label]) => (
                  <li key={href}>
                    <Link to={href} className="text-xs hover:text-yellow-400 transition-colors no-underline" style={{ color: 'rgba(255,255,255,0.55)' }}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: '#c9a84c' }}>
                Get In Touch
              </h4>
              <div className="space-y-3">
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
                  <span className="block" style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '2px' }}>Email</span>
                  divinedecode.ms@gmail.com
                </p>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
                  <span className="block" style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '2px' }}>DM</span>
                  @divinedecode.ms
                </p>
              </div>
            </div>
          </div>

          <div
            className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
              © {new Date().getFullYear()} Divine Decode by MS. All rights reserved.
            </p>
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
              Crafted with intention ✦
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
