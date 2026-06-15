import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import { db } from '../firebase/config';
import { collection, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';

const defaultArtworks = [
  {
    title: 'Mystic Aura', size: '24×36 in', medium: 'Oil on Canvas',
    url: '/painting_mystic_aura.png',
    category: 'Spiritual',
    description: 'A spiritual journey depicted through deep mystic hues, symbolizing the inner guide and celestial aura.'
  },
  {
    title: 'Ethereal Dawn', size: '18×24 in', medium: 'Acrylic',
    url: '/painting_ethereal_dawn.png',
    category: 'Abstract',
    description: 'An abstract portrayal of the early morning light breaking through heavy clouds, bringing new hope and energy.'
  },
  {
    title: 'Cosmic Dance', size: '30×40 in', medium: 'Mixed Media',
    url: '/painting_cosmic_dance.png',
    category: 'Abstract',
    description: 'A vibrant mixed media expression of the cosmic energies dancing in absolute harmony across the infinite universe.'
  },
  {
    title: 'Silent Whispers', size: '20×20 in', medium: 'Watercolor',
    url: '/painting_silent_whispers.png',
    category: 'Nature',
    description: 'A delicate watercolor artwork capturing the quiet rustle of wind through autumn leaves and silent whispers of nature.'
  },
  {
    title: 'Golden Horizon', size: '36×48 in', medium: 'Oil on Canvas',
    url: '/painting_golden_horizon.png',
    category: 'Spiritual',
    description: 'An oil painting illustrating a beautiful golden sunset path over rolling hills, representing spiritual enlightenment.'
  },
  {
    title: 'Inner Light', size: '16×20 in', medium: 'Acrylic & Gold Leaf',
    url: '/painting_inner_light.png',
    category: 'Nature',
    description: 'An acrylic piece with hand-applied gold leaf highlights reflecting the sacred inner light residing in all souls.'
  },
];

const categories = ['All', 'Spiritual', 'Abstract', 'Nature'];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [artworksList, setArtworksList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Inquiry States
  const [isInquiring, setIsInquiring] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({ name: '', email: '', message: '' });
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [inquiryError, setInquiryError] = useState('');

  // Prefill inquiry form when a painting is selected
  useEffect(() => {
    if (selected) {
      setInquiryForm({
        name: '',
        email: '',
        message: `Hello, I am interested in inquiring about the piece "${selected.title}". Please share details regarding availability and price.`
      });
      setIsInquiring(false);
      setInquirySuccess(false);
      setInquiryError('');
    }
  }, [selected]);

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setInquirySubmitting(true);
    setInquiryError('');
    try {
      await addDoc(collection(db, 'inquiries'), {
        name: inquiryForm.name,
        email: inquiryForm.email,
        service: 'Art Gallery Inquiry',
        message: `Inquiry about artwork: "${selected.title}"\n\nUser Message: ${inquiryForm.message}`,
        createdAt: serverTimestamp(),
        status: 'unread'
      });
      setInquirySuccess(true);
    } catch (err) {
      console.error("Inquiry Error:", err);
      setInquiryError("Failed to send inquiry. Please try again later.");
    } finally {
      setInquirySubmitting(false);
    }
  };

  useEffect(() => {
    async function getArtworks() {
      try {
        const querySnapshot = await getDocs(collection(db, 'artworks'));
        if (querySnapshot.empty) {
          // Seed collection with default items
          const seedPromises = defaultArtworks.map(async (art) => {
            return addDoc(collection(db, 'artworks'), {
              ...art,
              createdAt: serverTimestamp(),
            });
          });
          await Promise.all(seedPromises);
          
          // Refetch
          const refetchedSnapshot = await getDocs(collection(db, 'artworks'));
          const items = refetchedSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          }));
          setArtworksList(items);
        } else {
          const items = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          }));
          // Sort items by createdAt or fallback
          items.sort((a, b) => {
            const dateA = a.createdAt?.seconds || 0;
            const dateB = b.createdAt?.seconds || 0;
            return dateB - dateA; // descending (newest first)
          });
          setArtworksList(items);
        }
      } catch (error) {
        console.error("Error loading artworks:", error);
        // Fallback to defaults locally if Firestore fails
        setArtworksList(defaultArtworks.map((a, idx) => ({ id: String(idx), ...a })));
      } finally {
        setLoading(false);
      }
    }
    getArtworks();
  }, []);

  const filtered = filter === 'All' ? artworksList : artworksList.filter(a => a.category === filter);

  return (
    <div>

      {/* ─── Hero ─── */}
      <section
        className="relative min-h-[55vh] flex items-end overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0a0a14 0%, #12103a 60%, #1e1a5e 100%)',
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 80% 20%, rgba(201,168,76,0.2) 0%, transparent 60%)' }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: 'linear-gradient(to top, #faf9f6, transparent)', zIndex: 10 }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-36 pb-24 w-full">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="section-tag"
            >
              Original Artworks
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
              style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.15, marginBottom: '1.5rem' }}
            >
              The <span className="gold-text italic">Art Gallery</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
              style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', lineHeight: 1.8 }}
            >
              Each painting is born from stillness — a meditation on color, form, and spirit. All works are available for inquiry.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ─── Gallery ─── */}
      <section className="py-20 px-6 lg:px-12" style={{ background: '#faf9f6' }}>
        <div className="max-w-7xl mx-auto">

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-3 mb-14 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className="text-sm font-medium px-6 py-2.5 rounded-full transition-all duration-300"
                style={{
                  background: filter === cat ? 'linear-gradient(135deg, #c9a84c, #e8c97e)' : 'transparent',
                  color: filter === cat ? '#12103a' : '#8b8795',
                  border: filter === cat ? 'none' : '1px solid rgba(18,16,58,0.15)',
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: '0.05em',
                  transform: filter === cat ? 'scale(1.02)' : 'scale(1)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-brand-accent" />
            </div>
          ) : (
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {filtered.map((art, index) => (
                <motion.div
                  key={art.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="group relative break-inside-avoid cursor-pointer"
                onClick={() => setSelected(art)}
              >
                <div
                  className="relative overflow-hidden rounded-xl"
                  style={{
                    border: '1px solid rgba(201,168,76,0.12)',
                    boxShadow: '0 10px 40px rgba(18,16,58,0.1)',
                  }}
                >
                  <img
                    src={art.url}
                    alt={art.title}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ display: 'block', minHeight: '280px' }}
                    onError={(e) => { e.target.src = `https://picsum.photos/seed/${encodeURIComponent(art.title || art.id)}/900/800`; }}
                  />
                  {/* Overlay */}
                  <div
                    className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                    style={{ background: 'linear-gradient(to top, rgba(10,10,20,0.9) 0%, transparent 50%)' }}
                  >
                    <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#c9a84c' }}>{art.category}</p>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: '1.25rem', marginBottom: '4px' }}>{art.title}</h3>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>{art.medium} • {art.size}</p>
                  </div>
                </div>
                {/* Card Footer */}
                <div className="bg-white px-5 py-4 rounded-b-xl -mt-2 relative z-10" style={{ borderTop: '1px solid rgba(201,168,76,0.1)' }}>
                  <h4 className="text-base font-semibold" style={{ fontFamily: "'Playfair Display', serif", color: '#12103a' }}>{art.title}</h4>
                  <p className="text-xs mt-0.5" style={{ color: '#8b8795' }}>{art.medium} · {art.size}</p>
                </div>
              </motion.div>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* ─── Lightbox ─── */}
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(10,10,20,0.92)', backdropFilter: 'blur(20px)' }}
          onClick={() => setSelected(null)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-white shadow-2xl flex flex-col md:flex-row"
            style={{ border: '1px solid rgba(201,168,76,0.2)', maxHeight: '90vh' }}
            onClick={e => e.stopPropagation()}
          >
            {/* Left side: Image */}
            <div className="md:w-1/2 bg-brand-dark flex items-center justify-center p-4 relative min-h-[250px] md:min-h-0" style={{ background: '#0a0a14' }}>
              <img
                src={selected.url}
                alt={selected.title}
                className="max-h-[35vh] md:max-h-[70vh] max-w-full object-contain rounded-lg shadow-lg"
                onError={(e) => { e.target.src = `https://picsum.photos/seed/${encodeURIComponent(selected.title || selected.id)}/900/600`; }}
              />
            </div>

            {/* Right side: Details & Form */}
            <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[95vh] md:max-h-none">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#c9a84c' }}>{selected.category}</p>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#12103a', fontSize: '1.5rem', lineHeight: '1.2' }}>{selected.title}</h3>
                    <p className="text-xs mt-1" style={{ color: '#8b8795' }}>{selected.medium} · {selected.size}</p>
                    {selected.description && (
                      <p className="text-xs mt-4 text-gray-600 leading-relaxed italic border-l-2 border-brand-accent/40 pl-3">
                        "{selected.description}"
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => setSelected(null)}
                    className="p-1.5 rounded-full transition-colors hover:bg-gray-100"
                    style={{ background: 'rgba(18,16,58,0.05)' }}
                  >
                    <X size={18} color="#12103a" />
                  </button>
                </div>

                <div className="mt-4 pt-4" style={{ borderTop: '1px solid rgba(18,16,58,0.06)' }}>
                  {!isInquiring ? (
                    <button
                      onClick={() => setIsInquiring(true)}
                      className="btn-primary text-xs w-full justify-center"
                    >
                      Inquire About This Piece
                    </button>
                  ) : (
                    <div>
                      {inquirySuccess ? (
                        <div className="text-center py-6 bg-emerald-50/50 rounded-xl p-4 border border-emerald-100">
                          <p className="text-sm text-emerald-700 font-semibold mb-1">Inquiry Sent Successfully!</p>
                          <p className="text-xs text-gray-500 mb-4">We will reach out to you within 24 hours.</p>
                          <button
                            onClick={() => {
                              setIsInquiring(false);
                              setInquirySuccess(false);
                            }}
                            className="text-xs font-semibold text-brand-primary underline hover:text-brand-accent transition-colors"
                          >
                            Back to Details
                          </button>
                        </div>
                      ) : (
                        <form onSubmit={handleInquirySubmit} className="space-y-4">
                          <div className="flex justify-between items-center">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-primary" style={{ letterSpacing: '0.05em' }}>
                              Send Inquiry
                            </h4>
                          </div>
                          <div className="grid grid-cols-1 gap-3">
                            <div>
                              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Your Name</label>
                              <input
                                type="text"
                                required
                                placeholder="Enter your name"
                                value={inquiryForm.name}
                                onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs outline-none focus:border-brand-accent bg-gray-50"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Email Address</label>
                              <input
                                type="email"
                                required
                                placeholder="your@email.com"
                                value={inquiryForm.email}
                                onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs outline-none focus:border-brand-accent bg-gray-50"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Message</label>
                            <textarea
                              required
                              rows={3}
                              value={inquiryForm.message}
                              onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs outline-none focus:border-brand-accent bg-gray-50 resize-none"
                            />
                          </div>

                          {inquiryError && (
                            <p className="text-xs text-red-500 font-medium">{inquiryError}</p>
                          )}

                          <div className="flex items-center gap-3 pt-2">
                            <button
                              type="submit"
                              disabled={inquirySubmitting}
                              className="btn-primary text-xs py-2 px-5 flex items-center gap-2"
                              style={{ padding: '8px 20px' }}
                            >
                              {inquirySubmitting ? (
                                <>
                                  Sending <Loader2 size={12} className="animate-spin" />
                                </>
                              ) : (
                                "Send Inquiry"
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => setIsInquiring(false)}
                              className="text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
