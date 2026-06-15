import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, HelpCircle, RefreshCw, Send, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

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

const vowels = ['a', 'e', 'i', 'o', 'u'];

const profiles = {
  expression: {
    1: { title: 'The Leader', desc: 'Driven, ambitious, and highly independent. You possess the pioneer spirit and are destined to lead, innovate, and forge new paths.' },
    2: { title: 'The Diplomat', desc: 'Cooperative, sensitive, and intuitive. You excel in creating harmony, mediating conflict, and working closely with others.' },
    3: { title: 'The Creative', desc: 'Expressive, joyful, and charismatic. Your talents lie in communication, art, entertainment, and inspiring the world.' },
    4: { title: 'The Builder', desc: 'Methodical, disciplined, and reliable. You are the architect of systems, producing practical results that stand the test of time.' },
    5: { title: 'The Explorer', desc: 'Versatile, adventure-seeking, and dynamic. You thrive on change, personal freedom, and experiencing life to the absolute fullest.' },
    6: { title: 'The Healer', desc: 'Compassionate, nurturing, and responsible. You are a natural caretaker, seeking beauty, balance, and harmony in home and community.' },
    7: { title: 'The Thinker', desc: 'Analytical, introspective, and spiritually inclined. You search for truth, inner wisdom, and the mysteries behind the surface.' },
    8: { title: 'The Executive', desc: 'Powerful, efficient, and material-minded. You have a grand vision and the power to organize, lead, and manifest abundance.' },
    9: { title: 'The Humanitarian', desc: 'Philanthropic, creative, and selfless. You operate on global love, wisdom, and are here to guide humanity to higher consciousness.' },
    11: { title: 'The Visionary', desc: 'Highly intuitive, inspirational, and spiritually charged. You are a bridge of light, sparking transformation and awakening in others.' },
    22: { title: 'The Master Builder', desc: 'Capable of manifestating massive, practical structures. You take lofty spiritual goals and anchor them into real-world systems.' }
  },
  soulUrge: {
    1: { title: 'Independence', desc: 'Deep down, you desire to be first, to be recognized as original, and to stand entirely on your own feet without reliance on others.' },
    2: { title: 'Connection', desc: 'Your soul craves peace, validation, close relationships, and the opportunity to support and build harmony.' },
    3: { title: 'Expression', desc: 'You long to create, write, paint, or speak. Your inner self is happiest when expressing its joy and creative energy.' },
    4: { title: 'Security', desc: 'You desire order, predictability, safety, and clear structures. You want your life and relationships to be solid.' },
    5: { title: 'Freedom', desc: 'You crave constant change, travel, new horizons, and the absolute freedom to do as you please without constraints.' },
    6: { title: 'Harmony', desc: 'Your deepest urge is to love, nurture, be responsible for others, and surround yourself with beauty and art.' },
    7: { title: 'Wisdom', desc: 'You desire quiet contemplation, study, understanding the truth of existence, and developing a deep spiritual foundation.' },
    8: { title: 'Manifestation', desc: 'Your inner drive is for power, legacy, mastery of the material realm, and organizing resources at a high level.' },
    9: { title: 'Compassion', desc: 'You crave universal love, artistic completeness, and giving back. Your soul wants to serve the global family.' },
    11: { title: 'Illumination', desc: 'You have a spiritual calling to explore occult, metaphysical, or spiritual truths, seeking higher consciousness.' },
    22: { title: 'Mastery', desc: 'You yearn to build something of lasting significance for humanity, leaving a concrete footprint of your ideals.' }
  },
  personality: {
    1: { title: 'Independent & Bold', desc: 'Others see you as strong, decisive, confident, and a natural pioneer who stands out in a crowd.' },
    2: { title: 'Gentle & Welcoming', desc: 'You appear friendly, approachable, peaceful, and clean. You make people feel comfortable instantly.' },
    3: { title: 'Vibrant & Witty', desc: 'You come across as playful, conversational, creative, and full of life. People are drawn to your energy.' },
    4: { title: 'Practical & Grounded', desc: 'You project reliability, stability, seriousness, and efficiency. Others trust you with details.' },
    5: { title: 'Dynamic & Charismatic', desc: 'You appear adventurous, fashionable, free-spirited, and highly energetic to those around you.' },
    6: { title: 'Warm & Protective', desc: 'You look nurturing, responsible, and caring. You project a loving aura that invites people to seek advice.' },
    7: { title: 'Mysterious & Intellectual', desc: 'You seem quiet, observant, dignified, and deep. People see you as wise and hard to read.' },
    8: { title: 'Professional & Authoritative', desc: 'Others perceive you as successful, powerful, composed, and ready to take charge.' },
    9: { title: 'Generous & Inspiring', desc: 'You appear worldly, warm, open-minded, and philosophical. You have a magnetic, broad appeal.' },
    11: { title: 'Electric & Unique', desc: 'You project an unusual, highly creative, and visionary energy that sets you apart from the crowd.' },
    22: { title: 'Capable & Masterful', desc: 'Others perceive you as exceptionally competent, structured, and capable of leading huge operations.' }
  }
};

const artRecommendations = {
  1: { id: 1, name: 'Mystic Aura' },
  2: { id: 4, name: 'Silent Whispers' },
  3: { id: 3, name: 'Cosmic Dance' },
  4: { id: 5, name: 'Golden Horizon' },
  5: { id: 2, name: 'Ethereal Dawn' },
  6: { id: 6, name: 'Inner Light' },
  7: { id: 1, name: 'Mystic Aura' },
  8: { id: 5, name: 'Golden Horizon' },
  9: { id: 6, name: 'Inner Light' },
  11: { id: 1, name: 'Mystic Aura' },
  22: { id: 5, name: 'Golden Horizon' }
};

function calculatePythagorean(text, type = 'all') {
  const letters = text.toLowerCase().replace(/[^a-z]/g, '').split('');
  let sum = 0;
  
  letters.forEach(char => {
    const val = letterValues[char] || 0;
    if (type === 'vowels' && vowels.includes(char)) {
      sum += val;
    } else if (type === 'consonants' && !vowels.includes(char)) {
      sum += val;
    } else if (type === 'all') {
      sum += val;
    }
  });

  return reduceValue(sum);
}

function reduceValue(num) {
  if (num === 0) return 0;
  while (num > 9 && num !== 11 && num !== 22 && num !== 33) {
    num = String(num).split('').reduce((acc, curr) => acc + parseInt(curr), 0);
  }
  return num;
}

export default function NameNumerologyCalculator() {
  const [fullName, setFullName] = useState('');
  const [result, setResult] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [activeTab, setActiveTab] = useState('expression');

  const handleCalculate = (e) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    setIsCalculating(true);
    
    setTimeout(() => {
      const cleanName = fullName.toLowerCase().replace(/[^a-z]/g, '');
      
      // Calculate Expression/Destiny
      const expression = calculatePythagorean(cleanName, 'all');
      
      // Calculate Soul Urge
      const soulUrge = calculatePythagorean(cleanName, 'vowels');
      
      // Calculate Personality
      const personality = calculatePythagorean(cleanName, 'consonants');

      setResult({
        expression,
        soulUrge,
        personality,
        letters: fullName.split('').map(char => {
          const lower = char.toLowerCase();
          return {
            char,
            val: letterValues[lower] || null,
            isVowel: vowels.includes(lower)
          };
        })
      });
      setIsCalculating(false);
    }, 1200);
  };

  const handleReset = () => {
    setFullName('');
    setResult(null);
    setActiveTab('expression');
  };

  const getProfile = () => {
    if (!result) return null;
    const num = result[activeTab];
    return profiles[activeTab]?.[num] || { title: 'Unknown', desc: 'No profile found for this vibration.' };
  };

  const activeProfile = getProfile();
  const recommendedArt = result ? (artRecommendations[result.expression] || artRecommendations[6]) : null;

  return (
    <section className="py-24 px-6 lg:px-12 relative overflow-hidden" style={{ background: '#0a0a14' }}>
      <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at 5% 25%, #c9a84c 0%, transparent 45%)' }} />
      <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at 95% 75%, #6b48ff 0%, transparent 45%)' }} />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-tag"
            style={{ justifyContent: 'center', margin: '0 auto 1rem' }}
          >
            <Sparkles size={14} />
            Name Decipher
          </motion.div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem' }}
          >
            Name <span className="gold-text italic">Numerology Calculator</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', maxWidth: '560px', margin: '0 auto', lineHeight: '1.7' }}>
            In Pythagorean numerology, your name reveals your inner aspirations, talents, and public persona. Decode your name's energetic frequency.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          {/* Input Panel */}
          <div className="lg:col-span-5 bg-white/5 backdrop-blur-md rounded-2xl p-8 lg:p-10 border border-white/10 flex flex-col justify-between" style={{ boxShadow: '0 30px 60px rgba(0,0,0,0.4)' }}>
            <div>
              <h3 className="text-white font-medium mb-6 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem' }}>
                Enter Your Full Name
              </h3>
              <form onSubmit={handleCalculate} className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest mb-2 font-semibold" style={{ color: '#c9a84c' }}>
                    First, Middle & Last Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Emily Rose Smith"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-3.5 px-4 focus:outline-none focus:border-[#c9a84c]/50 transition-all text-sm font-medium"
                  />
                  <p className="text-xs text-white/30 mt-2">
                    Enter the name you were given at birth for the most accurate cosmic reading.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isCalculating || !fullName.trim()}
                  className="w-full btn-primary py-4 justify-center"
                >
                  {isCalculating ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" />
                      Deconstruction in progress...
                    </>
                  ) : (
                    <>
                      Analyze Name Vibrations <Send size={14} />
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <h4 className="text-xs uppercase tracking-widest text-[#c9a84c] mb-2 font-semibold flex items-center gap-1.5">
                <HelpCircle size={13} /> Pythagorean Guide
              </h4>
              <p className="text-xs text-white/40 leading-relaxed">
                A/J/S=1 • B/K/T=2 • C/L/U=3 • D/M/V=4 • E/N/W=5 • F/O/X=6 • G/P/Y=7 • H/Q/Z=8 • I/R=9. Master numbers 11 & 22 are kept.
              </p>
            </div>
          </div>

          {/* Output / Results Visualizer */}
          <div className="lg:col-span-7 bg-white/[0.02] border border-white/5 rounded-2xl p-8 lg:p-10 flex items-center justify-center min-h-[420px]">
            <AnimatePresence mode="wait">
              {!result && !isCalculating && (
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
                    Ready to Calculate
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed">
                    Provide your birth/given name on the left to see your cosmic breakdown.
                  </p>
                </motion.div>
              )}

              {isCalculating && (
                <motion.div
                  key="calculating"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center"
                >
                  <div className="relative w-28 h-28 mx-auto mb-6">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-0 rounded-full border border-dashed border-[#c9a84c]/30"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="absolute inset-4 rounded-full bg-white/5 flex items-center justify-center border border-white/10"
                    >
                      <Sparkles size={22} color="#c9a84c" />
                    </motion.div>
                  </div>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: '1.1rem', marginBottom: '4px' }}>
                    Parsing Pythagorean Values
                  </h4>
                  <p className="text-xs uppercase tracking-widest text-[#c9a84c]">
                    Reducing name patterns...
                  </p>
                </motion.div>
              )}

              {result && !isCalculating && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="w-full space-y-8"
                >
                  {/* Letter Blueprint Grid */}
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/40 mb-3 font-semibold">Your Name Blueprint</p>
                    <div className="flex flex-wrap gap-1.5 p-4 rounded-xl bg-white/[0.02] border border-white/5 max-h-[120px] overflow-y-auto">
                      {result.letters.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col items-center justify-center w-8 h-10 rounded border"
                          style={{
                            borderColor: item.val ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.05)',
                            background: item.val ? 'rgba(201,168,76,0.03)' : 'transparent',
                          }}
                        >
                          <span className="text-xs font-semibold text-white/90">{item.char}</span>
                          {item.val && (
                            <span
                              className="text-[9px]"
                              style={{ color: item.isVowel ? '#c9a84c' : 'rgba(255,255,255,0.4)' }}
                            >
                              {item.val}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tri-number overview */}
                  <div className="grid grid-cols-3 gap-4">
                    <button
                      onClick={() => setActiveTab('expression')}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        activeTab === 'expression'
                          ? 'border-[#c9a84c] bg-[#c9a84c]/5'
                          : 'border-white/5 bg-transparent hover:bg-white/[0.02]'
                      }`}
                    >
                      <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-1">Expression</span>
                      <span className="block text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {result.expression}
                      </span>
                    </button>

                    <button
                      onClick={() => setActiveTab('soulUrge')}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        activeTab === 'soulUrge'
                          ? 'border-[#c9a84c] bg-[#c9a84c]/5'
                          : 'border-white/5 bg-transparent hover:bg-white/[0.02]'
                      }`}
                    >
                      <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-1">Soul Urge</span>
                      <span className="block text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {result.soulUrge}
                      </span>
                    </button>

                    <button
                      onClick={() => setActiveTab('personality')}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        activeTab === 'personality'
                          ? 'border-[#c9a84c] bg-[#c9a84c]/5'
                          : 'border-white/5 bg-transparent hover:bg-white/[0.02]'
                      }`}
                    >
                      <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-1">Personality</span>
                      <span className="block text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {result.personality}
                      </span>
                    </button>
                  </div>

                  {/* Active Analysis Details */}
                  <div className="p-6 rounded-xl bg-white/[0.03] border border-white/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-widest text-[#c9a84c] font-semibold">
                        {activeTab === 'expression' ? 'Expression / Destiny' : activeTab === 'soulUrge' ? "Soul Urge (Heart's Desire)" : 'Personality'}
                      </span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/80">
                        {activeProfile.title}
                      </span>
                    </div>
                    <p className="text-sm text-white/75 leading-relaxed pt-1">{activeProfile.desc}</p>
                  </div>



                  <div className="text-center">
                    <button
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 hover:text-[#c9a84c] transition-colors"
                    >
                      <RefreshCw size={11} /> Clear Calculator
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
