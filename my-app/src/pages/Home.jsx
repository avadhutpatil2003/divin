import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import NameNumerologyCalculator from '../components/NameNumerologyCalculator';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const testimonials = [
  { name: 'Priya S.', text: 'The reading was deeply accurate. MS helped me understand patterns I had been ignoring for years.' },
  { name: 'Rohan M.', text: 'Absolutely transformative experience. The art pieces carry such spiritual energy.' },
  { name: 'Ananya K.', text: 'I found clarity about my life path. Grateful for this divine service.' },
];

export default function Home() {
  return (
    <div>

      {/* ═══ HERO SECTION ═══ */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0a0a14 0%, #12103a 45%, #1e1a5e 70%, #0a0a14 100%)',
        }}
      >
        {/* Decorative floating orbs */}
        <div
          className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 animate-float"
          style={{ background: 'radial-gradient(circle, #c9a84c, transparent 70%)', filter: 'blur(60px)' }}
        />
        <div
          className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full opacity-8"
          style={{ background: 'radial-gradient(circle, #6b48ff, transparent 70%)', filter: 'blur(80px)', animationDelay: '3s' }}
        />

        {/* Star particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              background: '#c9a84c',
              opacity: Math.random() * 0.6 + 0.1,
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animation: `float ${4 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: Math.random() * 5 + 's',
            }}
          />
        ))}

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">

            {/* Left: Numerology */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
              className="text-center lg:text-left"
            >
              <motion.div variants={fadeUp} custom={0} className="section-tag" style={{ justifyContent: 'center' }}>
                <Sparkles size={14} />
                Ancient Wisdom
              </motion.div>
              <motion.h1
                variants={fadeUp}
                custom={0.1}
                style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: '1.1', marginBottom: '1.5rem' }}
              >
                Decode Your{' '}
                <span style={{ fontStyle: 'italic' }} className="gold-text">
                  Life's Numbers
                </span>
              </motion.h1>
              <motion.p
                variants={fadeUp}
                custom={0.2}
                style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem', maxWidth: '480px' }}
              >
                Every number in your birth date and name carries a unique vibration. Discover your strengths, life patterns, and true purpose through the ancient art of numerology.
              </motion.p>
              <motion.div variants={fadeUp} custom={0.3} className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <Link to="/numerology" className="btn-primary">
                  Explore Numerology <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="btn-outline">
                  Book a Session
                </Link>
              </motion.div>
            </motion.div>

            {/* Right: Art Gallery */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative"
            >
              <div
                className="relative rounded-2xl overflow-hidden"
                style={{
                  border: '1px solid rgba(201, 168, 76, 0.25)',
                  boxShadow: '0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,168,76,0.1)',
                }}
              >
                <img
                  src="/painting_hero_featured.png"
                  alt="Featured artwork"
                  className="w-full object-cover"
                  style={{ height: '480px' }}
                  onError={(e) => { e.target.src = '/painting_golden_horizon.png'; }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(10,10,20,0.9) 0%, transparent 50%)' }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <p className="text-xs uppercase tracking-widest mb-2" style={{ color: '#c9a84c' }}>Featured Collection</p>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: '1.5rem', marginBottom: '8px' }}>
                    Ethereal Expressions
                  </h3>
                  <Link to="/gallery" className="btn-outline text-xs py-2 px-5">
                    View Gallery <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute -top-6 -left-6 glass rounded-xl p-5"
                style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}
              >
                <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#c9a84c' }}>Consultations</p>
                <p style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: '2rem', fontWeight: 700 }}>500+</p>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>Lives transformed</p>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ color: 'rgba(255,255,255,0.3)' }}
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown size={18} className="animate-bounce" />
        </motion.div>
      </section>

      {/* ═══ SERVICES SECTION ═══ */}
      <section className="py-28 px-6 lg:px-12" style={{ background: '#faf9f6' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="section-tag" style={{ justifyContent: 'center' }}>What We Offer</p>
            <h2
              style={{ fontFamily: "'Playfair Display', serif", color: '#12103a', fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem' }}
            >
              Two Paths to Inner Harmony
            </h2>
            <p style={{ color: '#8b8795', maxWidth: '520px', margin: '0 auto', lineHeight: '1.8' }}>
              Whether through the language of numbers or the beauty of art, every offering is crafted to elevate your awareness.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Numerology Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #12103a 0%, #1e1a5e 100%)',
                border: '1px solid rgba(201, 168, 76, 0.2)',
                boxShadow: '0 20px 60px rgba(18, 16, 58, 0.15)',
                transition: 'all 0.4s ease',
              }}
            >
              <div className="p-10">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.05))' }}
                >
                  <Sparkles size={28} color="#c9a84c" />
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: '1.75rem', marginBottom: '1rem' }}>
                  Numerology <span className="gold-text">Consultation</span>
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.8', marginBottom: '2rem' }}>
                  Gain deep insight into your life path, personality, and potential through a personalized numerology reading based on your birth date and name.
                </p>
                <ul className="space-y-3 mb-8">
                  {['Personal Life Path Analysis', 'Name Vibration Study', 'Relationship Compatibility', 'Yearly Forecast'].map(item => (
                    <li key={item} className="flex items-center gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#c9a84c', flexShrink: 0 }} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/numerology" className="btn-primary text-xs">
                  Learn More <ArrowRight size={14} />
                </Link>
              </div>
              {/* Decorative corner */}
              <div
                className="absolute top-0 right-0 w-40 h-40 opacity-10 group-hover:opacity-20 transition-opacity"
                style={{ background: 'radial-gradient(circle at top right, #c9a84c, transparent 70%)' }}
              />
            </motion.div>

            {/* Art Gallery Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: '#fff',
                border: '1px solid rgba(18, 16, 58, 0.1)',
                boxShadow: '0 20px 60px rgba(18, 16, 58, 0.08)',
                transition: 'all 0.4s ease',
              }}
            >
              <div className="p-10">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: 'rgba(18, 16, 58, 0.05)' }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#12103a" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#12103a', fontSize: '1.75rem', marginBottom: '1rem' }}>
                  Painting <span style={{ color: '#9c7c24' }}>Art Gallery</span>
                </h3>
                <p style={{ color: '#4a4a55', lineHeight: '1.8', marginBottom: '2rem' }}>
                  Explore an exclusive collection of original paintings, each infused with spiritual intention and artistic mastery. Available for viewing and acquisition.
                </p>
                <ul className="space-y-3 mb-8">
                  {['Original Canvas Paintings', 'Spiritual & Abstract Art', 'Art Inquiry & Purchase', 'Limited Edition Prints'].map(item => (
                    <li key={item} className="flex items-center gap-3 text-sm" style={{ color: '#2d2d3a' }}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#9c7c24', flexShrink: 0 }} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/gallery" className="btn-outline-light text-xs">
                  View Gallery <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ NAME NUMEROLOGY CALCULATOR ═══ */}
      <NameNumerologyCalculator />

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="py-24 px-6 lg:px-12" style={{ background: '#f5f0e8' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-tag" style={{ justifyContent: 'center' }}>Testimonials</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#12103a', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Words from the Enlightened
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-8"
                style={{
                  border: '1px solid rgba(201, 168, 76, 0.15)',
                  boxShadow: '0 10px 40px rgba(18, 16, 58, 0.06)',
                }}
              >
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, si) => (
                    <svg key={si} width="16" height="16" viewBox="0 0 24 24" fill="#c9a84c"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: '#6b6b80', fontStyle: 'italic' }}>
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: 'linear-gradient(135deg, #12103a, #1e1a5e)', color: '#c9a84c' }}
                  >
                    {t.name[0]}
                  </div>
                  <span className="text-sm font-semibold" style={{ color: '#12103a' }}>{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA SECTION ═══ */}
      <section
        className="py-28 px-6 lg:px-12 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #12103a 0%, #1e1a5e 100%)' }}
      >
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.15) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="section-tag" style={{ justifyContent: 'center' }}>Begin Your Journey</p>
          <h2
            style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem' }}
          >
            Ready to Unlock Your{' '}
            <span className="gold-text italic">True Potential?</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '2.5rem', lineHeight: '1.8' }}>
            Schedule a personalized numerology consultation and begin your journey toward clarity, purpose, and transformation.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="btn-primary">
              Book a Consultation <ArrowRight size={16} />
            </Link>
            <Link to="/numerology" className="btn-outline">
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
