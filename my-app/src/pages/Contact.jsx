import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, MessageCircle, Phone, Send, CheckCircle, Loader2 } from 'lucide-react';
import { db } from '../firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] },
});

const contactInfo = [
  {
    icon: Mail, label: 'Email', value: 'divinedecode.ms@gmail.com',
    href: 'mailto:divinedecode.ms@gmail.com',
  },
  {
    icon: MessageCircle, label: 'Direct Message', value: '@divinedecode.ms',
    href: '#',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: 'Numerology Consultation', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      await addDoc(collection(db, 'inquiries'), {
        ...form,
        createdAt: serverTimestamp(),
        status: 'unread'
      });
      setSubmitted(true);
      setForm({ name: '', email: '', service: 'Numerology Consultation', message: '' });
    } catch (err) {
      console.error("Firestore Error:", err);
      setError("Failed to send your message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>

      {/* ─── Hero ─── */}
      <section
        className="relative min-h-[55vh] flex items-end overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0a0a14 0%, #12103a 60%, #1e1a5e 100%)' }}
      >
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 30% 30%, rgba(201,168,76,0.2) 0%, transparent 60%)' }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: 'linear-gradient(to top, #faf9f6, transparent)', zIndex: 10 }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-36 pb-24 w-full">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="section-tag"
            >
              Let's Connect
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
              style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.15, marginBottom: '1.5rem' }}
            >
              Begin Your <span className="gold-text italic">Journey</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
              style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', lineHeight: 1.8 }}
            >
              Reach out to schedule a consultation, inquire about artwork, or simply say hello. We respond within 24 hours.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ─── Content ─── */}
      <section className="py-24 px-6 lg:px-12" style={{ background: '#faf9f6' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* Contact Info Panel */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div {...fadeUp(0)}>
                {/* Info Card */}
                <div
                  className="rounded-2xl p-8 mb-6"
                  style={{
                    background: 'linear-gradient(135deg, #12103a, #1e1a5e)',
                    border: '1px solid rgba(201,168,76,0.2)',
                    boxShadow: '0 20px 60px rgba(18,16,58,0.2)',
                  }}
                >
                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: '#c9a84c', letterSpacing: '0.2em' }}>
                      Warm Regards
                    </p>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: '2rem', marginBottom: '0.5rem' }}>MS</h3>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                      Any queries related to your report or remedies can be addressed. Feedback on impact of remedies after a month is always appreciated.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {contactInfo.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="flex items-center gap-4 p-4 rounded-xl transition-all group no-underline"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }}
                      >
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                          style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.25), rgba(201,168,76,0.1))' }}
                        >
                          <item.icon size={18} color="#c9a84c" />
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-wider font-medium" style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '0.12em' }}>
                            {item.label}
                          </p>
                          <p className="text-sm font-medium" style={{ color: '#fff' }}>{item.value}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Response Time Note */}
                <div
                  className="rounded-xl p-5 flex items-center gap-4"
                  style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)' }}
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(201,168,76,0.15)' }}>
                    <Phone size={16} color="#c9a84c" />
                  </div>
                  <p className="text-sm" style={{ color: '#6b6b80' }}>
                    <span style={{ color: '#12103a', fontWeight: 600 }}>Response within 24 hours.</span> For urgent queries, use Direct Message.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Form */}
            <motion.div {...fadeUp(0.15)} className="lg:col-span-3">
              <div
                className="bg-white rounded-2xl p-10"
                style={{
                  border: '1px solid rgba(18,16,58,0.08)',
                  boxShadow: '0 20px 60px rgba(18,16,58,0.06)',
                }}
              >
                {submitted ? (
                  <div className="text-center py-16">
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                      style={{ background: 'rgba(201,168,76,0.1)' }}
                    >
                      <CheckCircle size={40} color="#c9a84c" />
                    </div>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#12103a', fontSize: '1.75rem', marginBottom: '1rem' }}>
                      Message Sent!
                    </h3>
                    <p style={{ color: '#8b8795', lineHeight: 1.8 }}>
                      Thank you for reaching out. MS will get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-outline-light mt-8 mx-auto"
                    >
                      Send Another
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#12103a', fontSize: '1.75rem', marginBottom: '0.5rem' }}>
                      Send a Message
                    </h2>
                    <p style={{ color: '#8b8795', marginBottom: '2rem', fontSize: '0.95rem' }}>
                      Fill out the form and we'll be in touch shortly.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#12103a', letterSpacing: '0.1em' }}>
                            Your Name
                          </label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            className="w-full px-4 py-3.5 rounded-xl text-sm outline-none transition-all"
                            style={{
                              border: '1.5px solid rgba(18,16,58,0.12)',
                              color: '#12103a',
                              background: '#faf9f6',
                              fontFamily: "'Inter', sans-serif",
                            }}
                            onFocus={e => { e.target.style.borderColor = '#c9a84c'; e.target.style.boxShadow = '0 0 0 3px rgba(201,168,76,0.08)'; }}
                            onBlur={e => { e.target.style.borderColor = 'rgba(18,16,58,0.12)'; e.target.style.boxShadow = 'none'; }}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#12103a', letterSpacing: '0.1em' }}>
                            Email Address
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                            className="w-full px-4 py-3.5 rounded-xl text-sm outline-none transition-all"
                            style={{
                              border: '1.5px solid rgba(18,16,58,0.12)',
                              color: '#12103a',
                              background: '#faf9f6',
                              fontFamily: "'Inter', sans-serif",
                            }}
                            onFocus={e => { e.target.style.borderColor = '#c9a84c'; e.target.style.boxShadow = '0 0 0 3px rgba(201,168,76,0.08)'; }}
                            onBlur={e => { e.target.style.borderColor = 'rgba(18,16,58,0.12)'; e.target.style.boxShadow = 'none'; }}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#12103a', letterSpacing: '0.1em' }}>
                          Service Interest
                        </label>
                        <select
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 rounded-xl text-sm outline-none transition-all"
                          style={{
                            border: '1.5px solid rgba(18,16,58,0.12)',
                            color: '#12103a',
                            background: '#faf9f6',
                            fontFamily: "'Inter', sans-serif",
                          }}
                          onFocus={e => { e.target.style.borderColor = '#c9a84c'; e.target.style.boxShadow = '0 0 0 3px rgba(201,168,76,0.08)'; }}
                          onBlur={e => { e.target.style.borderColor = 'rgba(18,16,58,0.12)'; e.target.style.boxShadow = 'none'; }}
                        >
                          <option>Numerology Consultation</option>
                          <option>Art Gallery Inquiry</option>
                          <option>Report Follow-Up / Feedback</option>
                          <option>Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#12103a', letterSpacing: '0.1em' }}>
                          Message
                        </label>
                        <textarea
                          name="message"
                          required
                          value={form.message}
                          onChange={handleChange}
                          rows={5}
                          placeholder="Share your query or intent..."
                          className="w-full px-4 py-3.5 rounded-xl text-sm outline-none transition-all resize-none"
                          style={{
                            border: '1.5px solid rgba(18,16,58,0.12)',
                            color: '#12103a',
                            background: '#faf9f6',
                            fontFamily: "'Inter', sans-serif",
                          }}
                          onFocus={e => { e.target.style.borderColor = '#c9a84c'; e.target.style.boxShadow = '0 0 0 3px rgba(201,168,76,0.08)'; }}
                          onBlur={e => { e.target.style.borderColor = 'rgba(18,16,58,0.12)'; e.target.style.boxShadow = 'none'; }}
                        />
                      </div>

                      {error && (
                        <div className="text-sm p-4 rounded-xl text-red-600 bg-red-50 border border-red-200">
                          {error}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-primary w-full justify-center"
                      >
                        {isSubmitting ? (
                          <>
                            Sending Message <Loader2 size={16} className="animate-spin" />
                          </>
                        ) : (
                          <>
                            Send Message <Send size={16} />
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
