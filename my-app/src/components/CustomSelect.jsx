import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CustomSelect({ options, value, onChange, name }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSelect = (option) => {
    onChange({ target: { name, value: option } });
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={containerRef}>
      <div 
        className={`w-full px-4 py-3.5 rounded-xl text-sm outline-none transition-all cursor-pointer flex justify-between items-center bg-[#faf9f6] text-[#12103a] border-[1.5px] font-['Inter',sans-serif] ${isOpen ? 'border-[#c9a84c] shadow-[0_0_0_3px_rgba(201,168,76,0.08)]' : 'border-[rgba(18,16,58,0.12)]'}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="truncate pr-4">{value || 'Select an option'}</span>
        <ChevronDown size={16} className={`text-gray-400 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 w-full mt-2 bg-white border border-[rgba(18,16,58,0.08)] rounded-xl shadow-[0_10px_40px_rgba(18,16,58,0.12)] overflow-hidden"
          >
            <div className="max-h-60 overflow-y-auto py-2">
              {options.map((option) => (
                <div
                  key={option}
                  onClick={() => handleSelect(option)}
                  className={`px-4 py-3 text-sm cursor-pointer transition-colors ${value === option ? 'bg-[rgba(201,168,76,0.1)] text-[#c9a84c] font-semibold' : 'text-[#12103a] hover:bg-gray-50'}`}
                >
                  {option}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
