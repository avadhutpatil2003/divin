import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] },
});

const packages = [
  {
    name: 'Basic Reading',
    price: '₹999',
    desc: 'A concise overview of your Life Path, Destiny, and Soul Urge numbers.',
    features: ['Life Path Number', 'Destiny Number', 'Soul Urge Number', 'Written Report'],
  },
  {
    name: 'Complete Profile',
    price: '₹2,499',
    desc: 'A comprehensive analysis of all core numerology numbers with remedies.',
    features: ['All Core Numbers', 'Name Vibration Analysis', 'Personal Year Forecast', '1-on-1 Video Call', 'Remedy Suggestions'],
    highlight: true,
  },
  {
    name: 'Relationship',
    price: '₹1,799',
    desc: 'Understand compatibility and dynamics between two individuals.',
    features: ['Compatibility Report', 'Strengths & Challenges', 'Communication Style', 'Future Cycles'],
  },
];

const principles = [
  { number: '01', title: 'Birth Numbers', desc: 'Your birth date reveals your core life path and innate personality traits that guide your journey.' },
  { number: '02', title: 'Name Vibrations', desc: 'Every letter carries a frequency. Your name\'s vibration shapes your destiny and potential.' },
  { number: '03', title: 'Life Cycles', desc: 'Numerology maps out your personal years, months, and days to help you act at the right time.' },
  { number: '04', title: 'Remedies', desc: 'Simple, practical remedies help you align your energy, balance challenges, and amplify strengths.' },
];

export default function Numerology() {
  return (
    <div>

      {/* ─── Hero ─── */}
      <section
        className="relative min-h-[70vh] flex items-end pb-0 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0a0a14 0%, #12103a 60%, #1e1a5e 100%)',
        }}
      >
        <div
          className="absolute top-0 right-0 w-1/2 h-full opacity-20"
          style={{ background: 'radial-gradient(ellipse at top right, #c9a84c, transparent 70%)' }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-32 z-10" style={{ background: 'linear-gradient(to top, #faf9f6, transparent)' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-36 pb-24 w-full">
          <div className="max-w-3xl">
            <motion.p {...fadeUp(0)} className="section-tag">Ancient Wisdom</motion.p>
            <motion.h1
              {...fadeUp(0.1)}
              style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.15, marginBottom: '1.5rem' }}
            >
              Divine Decode of{' '}
              <span className="gold-text italic">Numerology</span>
            </motion.h1>
            <motion.p {...fadeUp(0.2)} style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.15rem', lineHeight: 1.8, maxWidth: '580px' }}>
              Numbers are not just mathematics — they are the language through which the universe communicates your unique purpose, strengths, and destiny.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ─── Philosophy ─── */}
      <section className="py-28 px-6 lg:px-12" style={{ background: '#faf9f6' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp(0)}>
              <p className="section-tag">Our Philosophy</p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#12103a', fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', marginBottom: '1.5rem' }}>
                A Language of Life and Energy
              </h2>
              <div className="space-y-5" style={{ color: '#6b6b80', lineHeight: '1.85', fontSize: '1.0rem' }}>
                <p>
                  The <strong style={{ color: '#12103a' }}>Divine Decode</strong> of numerology views numbers as a <strong style={{ color: '#12103a' }}>language of life and energy</strong>. Each number carries a unique vibration that reflects your <strong style={{ color: '#12103a' }}>strengths, challenges, and life patterns</strong>.
                </p>
                <p>
                  This system is not about predicting fixed outcomes — rather, it highlights your <strong style={{ color: '#12103a' }}>natural energies and life cycles</strong>, helping you make conscious choices, grow emotionally, and align with your purpose.
                </p>
                <p>
                  <strong style={{ color: '#c9a84c' }}>Key principle:</strong> Numbers reflect <strong style={{ color: '#12103a' }}>potential energies and tendencies</strong>, which can be guided and balanced through awareness, mindful actions, and positive habits.
                </p>
              </div>
              <div className="mt-8">
                <Link to="/contact" className="btn-primary">
                  Book a Session <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.2)} className="grid grid-cols-2 gap-4">
              {principles.map((p, i) => (
                <motion.div
                  key={p.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="rounded-xl p-6"
                  style={{
                    background: i % 2 === 0 ? 'linear-gradient(135deg, #12103a, #1e1a5e)' : '#fff',
                    border: i % 2 === 0 ? 'none' : '1px solid rgba(201,168,76,0.15)',
                    boxShadow: '0 8px 30px rgba(18,16,58,0.08)',
                  }}
                >
                  <p
                    className="text-3xl font-bold mb-3"
                    style={{ fontFamily: "'Playfair Display', serif", color: '#c9a84c' }}
                  >
                    {p.number}
                  </p>
                  <h4
                    className="text-base font-semibold mb-2"
                    style={{ color: i % 2 === 0 ? '#fff' : '#12103a', fontFamily: "'Inter', sans-serif" }}
                  >
                    {p.title}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: i % 2 === 0 ? 'rgba(255,255,255,0.6)' : '#8b8795' }}>
                    {p.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Packages ─── */}
      <section className="py-28 px-6 lg:px-12" style={{ background: '#f5f0e8' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-tag" style={{ justifyContent: 'center' }}>Services & Packages</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#12103a', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Choose Your Reading
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl p-8 relative"
                style={{
                  background: pkg.highlight ? 'linear-gradient(135deg, #12103a, #1e1a5e)' : '#fff',
                  border: pkg.highlight ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(18,16,58,0.08)',
                  boxShadow: pkg.highlight ? '0 30px 80px rgba(18,16,58,0.3)' : '0 10px 40px rgba(18,16,58,0.06)',
                  transition: 'all 0.4s ease',
                }}
              >
                {pkg.highlight && (
                  <div
                    className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
                    style={{ background: 'linear-gradient(135deg, #c9a84c, #e8c97e)', color: '#12103a' }}
                  >
                    Most Popular
                  </div>
                )}
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{ fontFamily: "'Playfair Display', serif", color: pkg.highlight ? '#fff' : '#12103a' }}
                >
                  {pkg.name}
                </h3>
                <p className="text-sm mb-5" style={{ color: pkg.highlight ? 'rgba(255,255,255,0.55)' : '#8b8795' }}>
                  {pkg.desc}
                </p>
                <p
                  className="text-4xl font-bold mb-6"
                  style={{ fontFamily: "'Playfair Display', serif", color: '#c9a84c' }}
                >
                  {pkg.price}
                </p>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map(f => (
                    <li key={f} className="flex items-center gap-3 text-sm" style={{ color: pkg.highlight ? 'rgba(255,255,255,0.75)' : '#6b6b80' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={pkg.highlight ? 'btn-primary w-full justify-center' : 'btn-outline-light w-full justify-center'}
                  style={{ display: 'flex' }}
                >
                  Book Now
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
