import { motion } from 'framer-motion';
import { useState } from 'react';
import { Send, CheckCircle, Loader2, Calendar, Clock, MessageSquare, User, Mail, Phone, MapPin, Activity, Video, ChevronDown } from 'lucide-react';
import { db } from '../firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import CustomSelect from '../components/CustomSelect';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] },
});

const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export default function BookSession() {
  const [form, setForm] = useState({ 
    fullName: '', 
    mobileNumber: '', 
    email: '', 
    gender: 'Male',
    dob: '',
    tob: '',
    pob: '',
    consultationSelection: 'Personal Numerology Reading',
    otherConsultationReason: '',
    preferredDate: '',
    preferredTimeSlot: '',
    consultationMode: 'Phone Call',
    message: '' 
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePaymentAndSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const isLoaded = await loadRazorpay();
    if (!isLoaded) {
      setError('Razorpay SDK failed to load. Are you online?');
      setIsSubmitting(false);
      return;
    }

    const options = {
      key: 'rzp_test_T4aNfBvmJnaRxj', // Razorpay Test Key
      amount: '50000', // 500 INR
      currency: 'INR',
      name: 'Divine Decode',
      description: 'Session Booking Payment',
      handler: async function (response) {
        try {
          await addDoc(collection(db, 'bookings'), {
            ...form,
            paymentId: response.razorpay_payment_id,
            createdAt: serverTimestamp(),
            status: 'confirmed'
          });
          setSubmitted(true);
          setForm({ 
            fullName: '', mobileNumber: '', email: '', gender: 'Male',
            dob: '', tob: '', pob: '', consultationSelection: 'Personal Numerology Reading', otherConsultationReason: '',
            preferredDate: '', preferredTimeSlot: '', consultationMode: 'Phone Call', message: '' 
          });
        } catch (err) {
          console.error("Firestore Error:", err);
          setError("Payment succeeded but failed to save booking. Please contact us.");
        } finally {
          setIsSubmitting(false);
        }
      },
      prefill: {
        name: form.fullName,
        email: form.email,
        contact: form.mobileNumber
      },
      theme: {
        color: '#c9a84c'
      }
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.on('payment.failed', function () {
      setError('Payment failed. Please try again.');
      setIsSubmitting(false);
    });
    
    paymentObject.open();
  };

  const today = new Date().toISOString().split('T')[0];

  const inputClass = "w-full px-4 py-3.5 rounded-xl text-sm outline-none transition-all bg-[#faf9f6] text-[#12103a] border-[1.5px] border-[rgba(18,16,58,0.12)] font-['Inter',sans-serif] focus:border-[#c9a84c] focus:shadow-[0_0_0_3px_rgba(201,168,76,0.08)]";
  const labelClass = "block text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-2 text-[#12103a] tracking-[0.1em]";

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
              Book a Session
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
              style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.15, marginBottom: '1.5rem' }}
            >
              Schedule Your <span className="gold-text italic">Consultation</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
              style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', lineHeight: 1.8 }}
            >
              Provide your birth details and choose your consultation mode to proceed. 
            </motion.p>
          </div>
        </div>
      </section>

      {/* ─── Content ─── */}
      <section className="py-24 px-6 lg:px-12" style={{ background: '#faf9f6' }}>
        <div className="max-w-4xl mx-auto">
          <motion.div {...fadeUp(0.15)}>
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
                    Booking Confirmed!
                  </h3>
                  <p style={{ color: '#8b8795', lineHeight: 1.8 }}>
                    Your session has been successfully booked. We will review your details and connect with you at the scheduled time.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-outline-light mt-8 mx-auto"
                  >
                    Book Another Session
                  </button>
                </div>
              ) : (
                <>
                  <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#12103a', fontSize: '1.75rem', marginBottom: '0.5rem' }}>
                    Booking Details
                  </h2>
                  <p style={{ color: '#8b8795', marginBottom: '2.5rem', fontSize: '0.95rem' }}>
                    Please fill out the form carefully for an accurate reading.
                  </p>

                  <form onSubmit={handlePaymentAndSubmit} className="space-y-8">
                    
                    {/* 1. Personal Information */}
                    <div>
                      <h3 className="text-lg font-bold text-[#12103a] mb-4 border-b border-[rgba(18,16,58,0.1)] pb-2 font-['Playfair_Display',serif]">
                        1. Personal Information
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label className={labelClass}><User size={14} color="#c9a84c" /> Full Name</label>
                          <input type="text" name="fullName" required value={form.fullName} onChange={handleChange} placeholder="Current Name" className={inputClass} />
                        </div>
                        <div>
                          <label className={labelClass}><Phone size={14} color="#c9a84c" /> Mobile Number</label>
                          <input type="tel" name="mobileNumber" required value={form.mobileNumber} onChange={handleChange} className={inputClass} />
                        </div>
                        <div>
                          <label className={labelClass}><Mail size={14} color="#c9a84c" /> Email Address</label>
                          <input type="email" name="email" required value={form.email} onChange={handleChange} className={inputClass} />
                        </div>
                        <div>
                          <label className={labelClass}><User size={14} color="#c9a84c" /> Gender</label>
                          <CustomSelect
                            name="gender"
                            value={form.gender}
                            onChange={handleChange}
                            options={['Male', 'Female', 'Other']}
                          />
                        </div>
                      </div>
                    </div>

                    {/* 2. Birth Information */}
                    <div>
                      <h3 className="text-lg font-bold text-[#12103a] mb-4 border-b border-[rgba(18,16,58,0.1)] pb-2 font-['Playfair_Display',serif]">
                        2. Birth Information
                      </h3>
                      <div className="grid sm:grid-cols-3 gap-6">
                        <div>
                          <label className={labelClass}><Calendar size={14} color="#c9a84c" /> Date of Birth</label>
                          <input type="date" name="dob" required value={form.dob} onChange={handleChange} className={inputClass} />
                        </div>
                        <div>
                          <label className={labelClass}><Clock size={14} color="#c9a84c" /> Time of Birth</label>
                          <input type="time" name="tob" value={form.tob} onChange={handleChange} className={inputClass} />
                          <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-wider">Optional but Recommended</p>
                        </div>
                        <div>
                          <label className={labelClass}><MapPin size={14} color="#c9a84c" /> Place of Birth</label>
                          <input type="text" name="pob" required value={form.pob} onChange={handleChange} placeholder="City, State, Country" className={inputClass} />
                        </div>
                      </div>
                    </div>

                    {/* 3. Consultation Selection */}
                    <div>
                      <h3 className="text-lg font-bold text-[#12103a] mb-4 border-b border-[rgba(18,16,58,0.1)] pb-2 font-['Playfair_Display',serif]">
                        3. Consultation Selection
                      </h3>
                      <div className="grid sm:grid-cols-1 gap-6">
                        <div>
                          <label className={labelClass}><Activity size={14} color="#c9a84c" /> Select Service</label>
                          <CustomSelect
                            name="consultationSelection"
                            value={form.consultationSelection}
                            onChange={handleChange}
                            options={[
                              'Name Correction',
                              'Personal Numerology Reading',
                              'Business Name Suggestion',
                              'Mobile Number Analysis',
                              'Career Guidance',
                              'Relationship / Marriage Compatibility',
                              'Lucky Number Consultation',
                              'Child Name Suggestion',
                              'Other'
                            ]}
                          />
                        </div>
                        {form.consultationSelection === 'Other' && (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
                            <label className={labelClass}><MessageSquare size={14} color="#c9a84c" /> Please Specify Reason</label>
                            <input type="text" name="otherConsultationReason" required value={form.otherConsultationReason} onChange={handleChange} placeholder="Briefly describe what you need..." className={inputClass} />
                          </motion.div>
                        )}
                      </div>
                    </div>

                    {/* 4. Appointment Details */}
                    <div>
                      <h3 className="text-lg font-bold text-[#12103a] mb-4 border-b border-[rgba(18,16,58,0.1)] pb-2 font-['Playfair_Display',serif]">
                        4. Appointment Details
                      </h3>
                      <div className="grid sm:grid-cols-3 gap-6">
                        <div>
                          <label className={labelClass}><Calendar size={14} color="#c9a84c" /> Preferred Date</label>
                          <input type="date" name="preferredDate" required min={today} value={form.preferredDate} onChange={handleChange} className={inputClass} />
                        </div>
                        <div>
                          <label className={labelClass}><Clock size={14} color="#c9a84c" /> Preferred Time Slot</label>
                          <input type="time" name="preferredTimeSlot" required value={form.preferredTimeSlot} onChange={handleChange} className={inputClass} />
                        </div>
                        <div>
                          <label className={labelClass}><Video size={14} color="#c9a84c" /> Consultation Mode</label>
                          <CustomSelect
                            name="consultationMode"
                            value={form.consultationMode}
                            onChange={handleChange}
                            options={['Phone Call', 'WhatsApp Call', 'Video Call', 'In-Person Meeting']}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Optional Message */}
                    <div>
                      <label className={labelClass}><MessageSquare size={14} color="#c9a84c" /> Additional Notes (Optional)</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Any specific questions or context you'd like to share?"
                        className={inputClass + " resize-none"}
                      />
                    </div>

                    {error && (
                      <div className="text-sm p-4 rounded-xl text-red-600 bg-red-50 border border-red-200">
                        {error}
                      </div>
                    )}

                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-primary w-full justify-center py-4 text-base"
                      >
                        {isSubmitting ? (
                          <>
                            Processing <Loader2 size={18} className="animate-spin" />
                          </>
                        ) : (
                          <>
                            Proceed to Payment <Send size={18} />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
