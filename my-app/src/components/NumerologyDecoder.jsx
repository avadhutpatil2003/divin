import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, User, RefreshCw, Send, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Pythagorean Numerology chart
const letterValues = {
  a: 1, j: 1, s: 1,
  b: 2, k: 2, t: 2,
  c: 3, l: 3, u: 3,
  d: 4, m: 4, v: 4,
  e: 5, n: 5, w: 5,
  f: 6, o: 6, x: 6,
  g: 7, p: 7, y: 7,
  h: 8, q: 8, z: 8,
  i: 9, r: 9
};

const numberProfiles = {
  1: {
    title: 'The Pioneer & Leader',
    vibes: 'Independence, originality, courage, self-reliance',
    desc: 'You carry the seed of initiation. You are built to blaze trails and lead others. Your energy is raw, direct, and creative.',
    artId: 1,
    artName: 'Mystic Aura'
  },
  2: {
    title: 'The Peacemaker & Partner',
    vibes: 'Harmony, cooperation, sensitivity, balance',
    desc: 'You are the gentle force of resolution. You feel the subtle energies around you and hold the space for deep connection.',
    artId: 4,
    artName: 'Silent Whispers'
  },
  3: {
    title: 'The Creative Catalyst',
    vibes: 'Self-expression, joy, imagination, enthusiasm',
    desc: 'You translate cosmic wisdom into human joy. Words, paint, music, and laughter are your natural languages.',
    artId: 3,
    artName: 'Cosmic Dance'
  },
  4: {
    title: 'The Architect & Builder',
    vibes: 'Structure, discipline, reliability, foundation',
    desc: 'You manifest order from chaos. You construct solid foundations that stand the test of time.',
    artId: 5,
    artName: 'Golden Horizon'
  },
  5: {
    title: 'The Free Spirit & Explorer',
    vibes: 'Adaptability, adventure, sensory curiosity, expansion',
    desc: 'You are a catalyst for change. You thrive on freedom, travel, and seeking new experiences that expand consciousness.',
    artId: 2,
    artName: 'Ethereal Dawn'
  },
  6: {
    title: 'The Nurturer & Healer',
    vibes: 'Responsibility, service, empathy, harmony',
    desc: 'Your vibration is of protective love. You bring beauty and balance to your environment and heal those around you.',
    artId: 6,
    artName: 'Inner Light'
  },
  7: {
    title: 'The Mystic & Seeker',
    vibes: 'Analysis, spirituality, inner wisdom, mystery',
    desc: 'You walk the path of self-discovery. You look beyond the surface of life to find the hidden truths of the universe.',
    artId: 1,
    artName: 'Mystic Aura'
  },
  8: {
    title: 'The Master Manifestor',
    vibes: 'Authority, abundance, cosmic balance, power',
    desc: 'You bridge the spiritual and material realms. You command energy, resources, and systems with strength.',
    artId: 5,
    artName: 'Golden Horizon'
  },
  9: {
    title: 'The Humanitarian & Sage',
    vibes: 'Universal love, compassion, completions, wisdom',
    desc: 'Your awareness is boundless. You feel the collective heartbeat and are here to guide humanity towards higher consciousness.',
    artId: 6,
    artName: 'Inner Light'
  },
  11: {
    title: 'The Intuitive Portal (Master Number)',
    vibes: 'Illumination, high-frequency energy, psychic insight',
    desc: 'You act as a bridge between dimensions. Your life is filled with sudden insights and a calling to elevate collective vibration.',
    artId: 1,
    artName: 'Mystic Aura'
  },
  22: {
    title: 'The Master Builder (Master Number)',
    vibes: 'Grand-scale execution, cosmic order, high ideals',
    desc: 'You possess the practical power to turn dreams into global realities. You assemble foundations for future generations.',
    artId: 5,
    artName: 'Golden Horizon'
  }
};

function reduceToSingleOrMaster(num) {
  while (num > 9 && num !== 11 && num !== 22 && num !== 33) {
    num = String(num).split('').reduce((acc, curr) => acc + parseInt(curr), 0);
  }
  return num;
}

export default function NumerologyDecoder() {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [result, setResult] = useState(null);
  const [isDecoding, setIsDecoding] = useState(false);

  const handleDecode = (e) => {
    e.preventDefault();
    if (!dob) return;

    setIsDecoding(true);

    setTimeout(() => {
      // Calculate Life Path Number
      const cleanDob = dob.replace(/[^0-9]/g, ''); // yyyymmdd
      const sumDob = cleanDob.split('').reduce((acc, curr) => acc + parseInt(curr), 0);
      const lifePath = reduceToSingleOrMaster(sumDob);

      // Calculate Destiny Number ( Pythagorean )
      let nameSum = 0;
      if (name.trim()) {
        const cleanName = name.toLowerCase().replace(/[^a-z]/g, '');
        nameSum = cleanName.split('').reduce((acc, char) => acc + (letterValues[char] || 0), 0);
      }
      const destinyNum = nameSum > 0 ? reduceToSingleOrMaster(nameSum) : null;

      setResult({
        lifePath,
        destinyNum,
        profile: numberProfiles[lifePath] || numberProfiles[9],
      });
      setIsDecoding(false);
    }, 1500);
  };

  const handleReset = () => {
    setName('');
    setDob('');
    setResult(null);
  };

  return (
    <section className="py-24 px-6 lg:px-12 relative overflow-hidden" style={{ background: '#0a0a14' }}>
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at 10% 30%, #c9a84c 0%, transparent 50%)' }} />
      <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at 90% 80%, #6b48ff 0%, transparent 50%)' }} />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-tag"
            style={{ justifyContent: 'center', margin: '0 auto 1rem' }}
          >
            <Sparkles size={14} />
            Interactive Experience
          </motion.div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem' }}
          >
            Decode Your <span className="gold-text italic">Cosmic Vibration</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', maxWidth: '560px', margin: '0 auto', lineHeight: '1.7' }}>
            Enter your details below to calculate your core numbers and discover which original painting resonates with your soul's current alignment.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          {/* Form Card */}
          <div className="lg:col-span-5 bg-white/5 backdrop-blur-md rounded-2xl p-8 lg:p-10 border border-white/10 flex flex-col justify-between" style={{ boxShadow: '0 30px 60px rgba(0,0,0,0.4)' }}>
            <form onSubmit={handleDecode} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-widest mb-2 font-semibold" style={{ color: '#c9a84c' }}>
                  Full Name (Optional)
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-3.5 pl-11 pr-4 focus:outline-none focus:border-[#c9a84c]/50 transition-all text-sm font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest mb-2 font-semibold" style={{ color: '#c9a84c' }}>
                  Date of Birth *
                </label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    type="date"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-3.5 pl-11 pr-4 focus:outline-none focus:border-[#c9a84c]/50 transition-all text-sm font-medium"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isDecoding}
                className="w-full btn-primary py-4 justify-center"
              >
                {isDecoding ? (
                  <>
                    <RefreshCw size={16} className="animate-spin" />
                    Calculating Alignment...
                  </>
                ) : (
                  <>
                    Calculate Alignment <Send size={14} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/10 text-center">
              <p className="text-xs text-white/40">
                Calculations are done client-side using Pythagorean systems. Your data is private.
              </p>
            </div>
          </div>

          {/* Result / Visualizer Card */}
          <div className="lg:col-span-7 bg-white/[0.02] border border-white/5 rounded-2xl p-8 lg:p-10 flex items-center justify-center min-h-[400px]">
            <AnimatePresence mode="wait">
              {!result && !isDecoding && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center max-w-sm"
                >
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6 border border-white/10">
                    <Sparkles size={24} color="#c9a84c" />
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: '1.25rem', marginBottom: '8px' }}>
                    Awaiting Calculation
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed">
                    Fill in your details and let the cosmic numbers reveal their wisdom.
                  </p>
                </motion.div>
              )}

              {isDecoding && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center"
                >
                  {/* Rotating Mandala Simulation */}
                  <div className="relative w-32 h-32 mx-auto mb-8">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-0 rounded-full border-2 border-dashed border-[#c9a84c]/20"
                    />
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-2 rounded-full border border-dashed border-white/10"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-6 rounded-full bg-gradient-to-tr from-[#c9a84c]/20 to-violet-500/10 flex items-center justify-center"
                    >
                      <Sparkles size={20} color="#c9a84c" />
                    </motion.div>
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: '1.25rem', marginBottom: '4px' }}>
                    Mapping Vibrations
                  </h3>
                  <p className="text-xs uppercase tracking-widest text-[#c9a84c]">
                    Reducing to core values
                  </p>
                </motion.div>
              )}

              {result && !isDecoding && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="w-full space-y-8"
                >
                  <div className="flex flex-wrap gap-6 items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#c9a84c] mb-1">Your Life Path Number</p>
                      <div className="flex items-baseline gap-4">
                        <span style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: '4rem', fontWeight: 700, lineHeight: 1 }}>
                          {result.lifePath}
                        </span>
                        <span className="text-sm font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80">
                          {result.profile.title}
                        </span>
                      </div>
                    </div>

                    {result.destinyNum && (
                      <div>
                        <p className="text-xs uppercase tracking-widest text-[#c9a84c] mb-1">Destiny Number</p>
                        <div className="flex items-baseline gap-3">
                          <span style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: '2.5rem', fontWeight: 700, lineHeight: 1 }}>
                            {result.destinyNum}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-6 rounded-xl bg-white/[0.03] border border-white/5 space-y-3">
                    <p className="text-xs uppercase tracking-widest text-white/40 font-semibold">Key Resonance</p>
                    <p className="text-sm italic text-[#c9a84c]">{result.profile.vibes}</p>
                    <p className="text-sm text-white/75 leading-relaxed">{result.profile.desc}</p>
                  </div>

                  {/* Artwork Match Connection */}
                  <div className="flex flex-col md:flex-row gap-6 items-center p-6 rounded-xl bg-[#c9a84c]/5 border border-[#c9a84c]/20">
                    <div className="flex-1 text-center md:text-left">
                      <p className="text-xs uppercase tracking-widest text-[#c9a84c] mb-1">Resonating Artwork</p>
                      <h4 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: '1.25rem' }} className="mb-2">
                        {result.profile.artName}
                      </h4>
                      <p className="text-xs text-white/50 mb-4">
                        This painting captures the exact vibrational frequencies of your Life Path.
                      </p>
                      <Link to="/gallery" className="btn-primary py-2 px-4 text-xs">
                        View Artwork Details <ArrowRight size={12} />
                      </Link>
                    </div>
                    <div className="w-28 h-28 rounded-lg overflow-hidden border border-[#c9a84c]/20">
                      <img
                        src={`/painting_${result.profile.artName.toLowerCase().replace(/ /g, '_')}.png`}
                        alt={result.profile.artName}
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = '/painting_golden_horizon.png'; }}
                      />
                    </div>
                  </div>

                  <div className="text-center">
                    <button
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 hover:text-[#c9a84c] transition-colors"
                    >
                      <RefreshCw size={12} /> Recalculate Alignment
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
