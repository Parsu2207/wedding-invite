import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import confetti from 'canvas-confetti';
import { Heart, MapPin, Calendar, Clock, Music, Camera, Utensils, PartyPopper, Sparkles, X, Flame, Gem } from 'lucide-react';

// --- CONFIGURATION ---
const WEDDING_DATE = "2026-05-11T12:36:00"; // Format: YYYY-MM-DDTHH:mm:ss
const BRIDE_NAME = "Vinayak";
const GROOM_NAME = "Kiran";


// --- BACKGROUND IMAGES ---
// 0: Hero & Poll | 1: Meet Couple & Itinerary | 2: Venue Details
const BG_IMAGES = [
  "/Couple1.jpeg", // Couple Image 1
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80", // Couple Image 2
  "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80"  // Venue/Architecture Image
];
// ==========================================
// 1. SPLASH SCREEN (Pre-loader)
// ==========================================
const SplashScreen = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      key="splash"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50, filter: "blur(10px)" }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#5C162E] text-[#FDFBF7]"
    >
      <motion.div
        animate={{ rotateY: [0, 360] }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        style={{ perspective: 1000 }}
      >
        <Heart className="w-20 h-20 text-[#B76E79] fill-current drop-shadow-2xl" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="mt-8 text-2xl font-serif tracking-widest uppercase"
      >
        A Love Story
      </motion.div>
      <motion.div className="w-48 h-1 bg-white/20 mt-4 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 3, ease: "easeInOut" }}
          className="h-full bg-[#B76E79]"
        />
      </motion.div>
      <motion.div key="splash" initial={{ opacity: 1 }} exit={{ opacity: 0, y: -50, filter: "blur(10px)" }} transition={{ duration: 1, ease: "easeInOut" }} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#5C162E] text-[#FDFBF7]">
      <motion.div animate={{ rotateY: [0, 360] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} style={{ perspective: 1000 }}>
        <Heart className="w-20 h-20 text-[#B76E79] fill-current drop-shadow-2xl" />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-8 text-2xl font-serif tracking-widest uppercase">
        A Love Story
      </motion.div>
      <motion.div className="w-48 h-1 bg-white/20 mt-4 rounded-full overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 3, ease: "easeInOut" }} className="h-full bg-[#B76E79]" />
      </motion.div>
    </motion.div>
    </motion.div>
  );
};

// ==========================================
// 2. 3D ENVELOPE COMPONENT
// ==========================================
// ==========================================
// 2. 3D ENVELOPE COMPONENT (Mobile Optimized)
// ==========================================
const Envelope = ({ onOpen }) => {
  const handleOpen = () => {
    // 1. Reduced particle count slightly for zero frame-drops on older phones
    confetti({
      particleCount: 100, 
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#B76E79', '#FDFBF7', '#5C162E', '#EAB308']
    });
    onOpen();
  };

  return (
    <motion.div
      key="envelope"
      // 2. Reduced exit scale and blur to prevent lag spikes on mobile browsers
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.1, filter: "blur(4px)" }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#5C162E] overflow-hidden supports-[height:100dvh]:h-[100dvh]"
    >
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>

      {/* 3. Added gyroscope={false} to stop jittery movement while users are holding their phones */}
      <Tilt glareEnable={true} glareMaxOpacity={0.2} glareColor="#ffffff" glarePosition="all" scale={1.02} tiltMaxAngleX={10} tiltMaxAngleY={10} gyroscope={false} transitionSpeed={2500}>
        <div className="relative flex flex-col items-center justify-center p-6 sm:p-8 bg-[#FDFBF7] rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] w-[92vw] sm:w-[90vw] max-w-md aspect-[3/4] text-center border-[6px] sm:border-[8px] border-[#B76E79]/20 transform-gpu">
          <div className="absolute top-3 left-3 right-3 bottom-3 sm:top-4 sm:left-4 sm:right-4 sm:bottom-4 border border-[#B76E79]/40 rounded-lg pointer-events-none"></div>
          
          <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 2.5 }}>
            <Heart className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 text-[#B76E79] fill-current shadow-inner" />
          </motion.div>
          
          {/* 4. Responsive Text Scaling: Prevents long names from breaking onto 3 lines on small iPhones */}
          <h1 className="text-4xl sm:text-4xl md:text-5xl font-serif text-[#5C162E] mb-2 font-bold drop-shadow-sm px-2">
            {BRIDE_NAME} <span className="text-[#B76E79]">&</span> {GROOM_NAME}
          </h1>
          
          <p className="text-[#B76E79] tracking-[0.2em] sm:tracking-[0.3em] text-[10px] sm:text-xs font-bold uppercase mb-8 sm:mb-12">Are Getting Married</p>
          <p className="text-gray-500 italic mb-8 sm:mb-10 font-serif text-sm sm:text-base">A Special Invitation For You</p>
          
          {/* 5. Added active:scale-95 for tactile mobile tap feedback */}
          <button 
            onClick={handleOpen} 
            className="relative px-8 sm:px-10 py-3 sm:py-4 bg-gradient-to-r from-[#5C162E] to-[#B76E79] text-white rounded-full uppercase tracking-wider text-xs sm:text-sm font-bold shadow-lg transition-all active:scale-95 sm:hover:-translate-y-1 sm:hover:shadow-[0_15px_30px_rgba(183,110,121,0.6)]"
          >
            <span className="absolute inset-0 rounded-full animate-ping bg-[#B76E79] opacity-30"></span>
            Break the Seal
          </button>
        </div>
      </Tilt>
    </motion.div>
  );
};

//==========================================
// 2. SCROLLING SECTIONS (Now Transparent)
// ==========================================
const Hero = ({ onEnter }) => {
  const [timeLeft, setTimeLeft] = useState({});
  const [isWeddingDay, setIsWeddingDay] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const diff = +new Date(WEDDING_DATE) - +new Date();
      
      if (diff > 0) {
        setTimeLeft({ 
          Days: Math.floor(diff / 86400000), 
          Hours: Math.floor((diff / 3600000) % 24), 
          Minutes: Math.floor((diff / 60000) % 60), 
          Seconds: Math.floor((diff / 1000) % 60) 
        });
        setIsWeddingDay(false);
      } else {
        // Time has reached 0! 
        setTimeLeft({});
        setIsWeddingDay(true);
        clearInterval(timer); // Stop the timer to save browser memory
      }
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.section onViewportEnter={onEnter} viewport={{ amount: 0.5 }} className="relative h-screen flex items-center justify-center">
      <div className="relative z-10 text-center px-4 flex flex-col items-center mt-20 w-full max-w-4xl">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} className="text-amber-100 italic text-xl md:text-2xl mb-4 font-serif drop-shadow-md">
          Welcome to the beginning of our forever
        </motion.p>
        
        <motion.h1  initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.8, duration: 0.8 }} 
          className="text-5xl sm:text-6xl md:text-8xl font-serif text-white font-bold mb-10 drop-shadow-2xl">
          {BRIDE_NAME} <span className="text-[#B76E79]">&</span> {GROOM_NAME}
        </motion.h1>

        <AnimatePresence mode="wait">
          {!isWeddingDay ? (
            /* --- THE COUNTDOWN TIMER --- */
            <motion.div 
              key="timer"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ delay: 2.2 }} 
              className="flex gap-4 md:gap-8 p-6 md:p-8 rounded-[40px] backdrop-blur-xl bg-white/10 border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]"
            >
              {Object.entries(timeLeft).map(([interval, value]) => (
                <div key={interval} className="flex flex-col items-center min-w-[60px] md:min-w-[90px]">
                  <span className="text-5xl md:text-6xl font-serif text-white font-bold drop-shadow-lg">{value}</span>
                  <span className="text-xs md:text-sm text-amber-100 uppercase tracking-widest mt-3 font-semibold">{interval}</span>
                </div>
              ))}
            </motion.div>
          ) : (
            /* --- THE "TODAY IS THE DAY" ANNOUNCEMENT --- */
            <motion.div 
              key="announcement"
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, type: "spring" }}
              className="flex flex-col items-center p-8 md:p-12 rounded-[40px] backdrop-blur-xl bg-[#5C162E]/80 border border-[#B76E79]/50 shadow-[0_0_50px_rgba(183,110,121,0.5)] text-center w-full max-w-2xl"
            >
              <Sparkles className="w-12 h-12 text-yellow-300 mb-4 animate-pulse" />
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-4 drop-shadow-md">Today is the Day!</h2>
              <p className="text-amber-100 text-lg md:text-xl mb-8 italic">We can't wait to celebrate our new beginning with you.</p>

              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center text-white font-medium">
                <div className="flex items-center justify-center gap-3 bg-white/20 px-6 py-3 rounded-full border border-white/20">
                  <Clock className="w-5 h-5 text-yellow-300" />
                  <span>12:36 PM</span>
                </div>
                <div className="flex items-center justify-center gap-3 bg-white/20 px-6 py-3 rounded-full border border-white/20">
                  <a href="https://maps.app.goo.gl/Qx15FHBBEKGJPDDx8" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-8 py-4 bg-[#5C162E] text-white rounded-full hover:bg-[#4a1124] transition-all shadow-lg hover:-translate-y-1 font-semibold">
                  <MapPin className="w-5 h-5 text-yellow-300" />
                  <span>Mangal Karyalay, Vadgoan </span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};

const Poll = ({ onEnter }) => {
  const [voted, setVoted] = useState(null);
  const [votes, setVotes] = useState({ bride: 142, groom: 138 });

  const handleVote = (team) => {
    if (voted) return;
    setVoted(team);
    setVotes(prev => ({ ...prev, [team]: prev[team] + 1 }));
  };

  return (
    <motion.section onViewportEnter={onEnter} viewport={{ amount: 0.5 }} className="py-24 px-4 text-center">
      {/* Wrapped in a glassmorphism card so it floats beautifully over the fixed background */}
      <div className="max-w-3xl mx-auto p-10 md:p-16 rounded-[40px] bg-[#FDFBF7]/90 backdrop-blur-xl shadow-2xl border border-white/50">
        <h2 className="text-4xl font-serif text-[#5C162E] mb-4">Which side are you on?</h2>
        <p className="text-gray-600 mb-10 font-medium">Cast your vote and join the celebration squad!</p>
        {!voted ? (
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button onClick={() => handleVote('bride')} className="group px-8 py-4 rounded-full border-2 border-[#B76E79] text-[#5C162E] font-bold hover:bg-[#B76E79] hover:text-white transition-all w-full sm:w-auto flex items-center justify-center gap-3"><Sparkles className="w-5 h-5 text-[#B76E79] group-hover:text-white" /> Team Bride</button>
            <button onClick={() => handleVote('groom')} className="group px-8 py-4 rounded-full border-2 border-[#5C162E] text-[#5C162E] font-bold hover:bg-[#5C162E] hover:text-white transition-all w-full sm:w-auto flex items-center justify-center gap-3"><PartyPopper className="w-5 h-5 text-[#5C162E] group-hover:text-white" /> Team Groom</button>
          </div>
        ) : (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <h3 className="text-3xl font-serif text-[#B76E79] mb-8">Yay! Thanks for the love! 🥂</h3>
            <div className="flex justify-center items-end gap-12">
              <div className="text-center w-24">
                <div className="h-32 w-full bg-[#B76E79]/10 rounded-t-xl mx-auto relative flex items-end justify-center pb-3 overflow-hidden"><motion.div initial={{ height: 0 }} animate={{ height: `${(votes.bride/(votes.bride+votes.groom))*100}%` }} className="absolute bottom-0 w-full bg-[#B76E79] transition-all duration-1000"></motion.div><span className="relative z-10 text-[#5C162E] font-bold text-xl">{votes.bride}</span></div>
                <p className="mt-3 text-xs font-bold uppercase tracking-widest text-gray-500">Bride</p>
              </div>
              <div className="text-center w-24">
                <div className="h-32 w-full bg-[#5C162E]/10 rounded-t-xl mx-auto relative flex items-end justify-center pb-3 overflow-hidden"><motion.div initial={{ height: 0 }} animate={{ height: `${(votes.groom/(votes.bride+votes.groom))*100}%` }} className="absolute bottom-0 w-full bg-[#5C162E] transition-all duration-1000"></motion.div><span className="relative z-10 text-white font-bold text-xl">{votes.groom}</span></div>
                <p className="mt-3 text-xs font-bold uppercase tracking-widest text-gray-500">Groom</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
};

const MeetTheCouple = ({ onEnter }) => {
  return (
    <motion.section onViewportEnter={onEnter} viewport={{ amount: 0.3 }} className="py-24 px-4">
      <div className="max-w-5xl mx-auto bg-[#FDFBF7]/90 backdrop-blur-xl p-10 md:p-16 rounded-[40px] shadow-2xl border border-white/50">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif text-[#5C162E]">Meet the Couple</h2>
          <div className="w-24 h-1 bg-[#B76E79] mx-auto mt-6 rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-16 md:gap-8">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex flex-col items-center text-center">
            <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05}>
              <div className="w-64 h-64 md:w-72 md:h-75 rounded-full overflow-hidden mb-8 border-[6px] border-[#B76E79]/20 shadow-xl p-1 bg-white">
                <img src="/Groom.jpeg" alt="Bride" className="w-full h-full object-cover rounded-full" />
              </div>
            </Tilt>
            <h3 className="text-4xl font-serif text-[#5C162E] mb-4">{BRIDE_NAME}</h3>
            <p className="text-gray-600 leading-relaxed max-w-sm text-lg">The calm to her chaos. A tech geek by day and romantic by night. He knew she was the one from the moment they first met.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex flex-col items-center text-center">
            <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05}>
              <div className="w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden mb-8 border-[6px] border-[#5C162E]/20 shadow-xl p-1 bg-white">
                <img src="/bride1.jpeg" alt="Groom" className="w-full h-full object-cover rounded-full" />
              </div>
            </Tilt>
            <h3 className="text-4xl font-serif text-[#5C162E] mb-4">{GROOM_NAME}</h3>
            <p className="text-gray-600 leading-relaxed max-w-sm text-lg">Lover of sunsets, chai, and spontaneous adventures. She found her perfect match in someone who brings out her brightest smile.</p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

const events = [
  { id: "engagment", title: "Engagment", date: "May 9", time: "6:00 PM", location: "Mangal Karyalay, Dhamne road, Chavdi galli, vadgoan, Belgaum", icon: <Gem className="w-8 h-8 text-rose-500" />, color: "#FCE7F3", spotlightColor: "rgba(171, 49, 205, 0.4)", textTheme: "text-[#881337]", titleColor: "text-rose-500", desc: "The start of our happily ever after. Join us as we exchange rings and celebrate with our favorite people." },
  { id: "haldi", title: "Haldi", date: "May 9", time: "07:00 PM", location: "Mangal Karyalay, Dhamne road, Chavdi galli, vadgoan, Belgaum", icon: <Camera className="w-8 h-8 text-yellow-500" />, color: "#FACC15", spotlightColor: "rgba(234, 179, 8, 0.4)", textTheme: "text-[#78350F]", titleColor: "text-orange-600", desc: "Let's get messy! A joyful ceremony of turmeric, water splashes, and endless laughter." },
  { id: "wedding", title: "The Wedding", date: "May 10", time: "12:36 PM", location: "Mangal Karyalay, Dhamne road, Chavdi galli, vadgoan, Belgaum", icon: <Sparkles className="w-8 h-8 text-300" />, color: "#0F172A", spotlightColor: "rgba(113, 199, 239, 0.35)", textTheme: "text-white", highlight: true, desc: "The sacred vows. Witness us tie the knot under the stars in a traditional ceremony." },
  { id: "Pooja", title: "Pooja", date: "May 11", time: "11:00 AM", location: "Khanapur, Nandgad road, Karambal", icon: <Flame className="w-8 h-8 text-red-500" />, color: "#EA580C", spotlightColor: "rgba(249, 115, 22, 0.4)", textTheme: "text-[#E0E7FF]", desc: "Time to celebrate! Join us for a night of dancing, toasts, and a grand feast." },
];
const Itinerary = ({ onEnter }) => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  
  // Prevent background scrolling when modal is open
  useEffect(() => { document.body.style.overflow = selectedEvent ? 'hidden' : 'auto'; }, [selectedEvent]);

  // Procedural gradient overlay based on event colors to create a 'shimmer'
  const getModalShimmerGradient = (event) => {
    // Generate subtle white/gold shimmer colors appropriate for a wedding
    const accent = event.highlight ? 'rgba(255, 255, 255, 0.15)' : 'rgba(251, 191, 36, 0.1)'; // White for wedding, soft gold/white for others
    const peak = event.highlight ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.3)';   // Bright white light peak

    return `linear-gradient(135deg, 
      ${accent} 0%, 
      ${accent} 30%, 
      ${peak} 50%, 
      ${accent} 70%, 
      ${accent} 100%
    )`;
  };

  return (
    <motion.section onViewportEnter={onEnter} viewport={{ amount: 0.2 }} className="py-24 px-4 relative border-t border-gray-100/50">
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif text-white drop-shadow-lg mb-4">Event Itinerary</h2>
          <p className="text-white/80 italic text-lg drop-shadow-md">Tap any event card to view full details</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((event) => {
            let mouseX = useMotionValue(0);
            let mouseY = useMotionValue(0);

            function handleMouseMove({ currentTarget, clientX, clientY }) {
              let { left, top } = currentTarget.getBoundingClientRect();
              mouseX.set(clientX - left);
              mouseY.set(clientY - top);
            }

            function handleTouchMove({ currentTarget, touches }) {
              let { left, top } = currentTarget.getBoundingClientRect();
              mouseX.set(touches[0].clientX - left);
              mouseY.set(touches[0].clientY - top);
            }

            return (
              <Tilt key={event.id} tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2000}>
                <motion.div layoutId={`card-${event.id}`} onClick={() => setSelectedEvent(event)} onMouseMove={handleMouseMove} onTouchMove={handleTouchMove} className={`group relative overflow-hidden cursor-pointer p-8 rounded-3xl shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] border flex items-center gap-6 ${event.highlight ? 'bg-[#5C162E] text-white border-transparent' : 'bg-[#FDFBF7]/90 backdrop-blur-md border-white/50 text-[#5C162E] hover:bg-[#FDFBF7]'} transition-colors`}>
                  <motion.div
                    className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-500 group-hover:opacity-100"
                    style={{
                      background: useMotionTemplate`
                        radial-gradient(
                          400px circle at ${mouseX}px ${mouseY}px,
                          ${event.spotlightColor},
                          transparent 80%
                        )
                      `,
                    }}
                  />
                  <motion.div layoutId={`icon-${event.id}`} className={`relative z-10 p-4 rounded-full ${event.highlight ? 'bg-white/20' : 'bg-[#5C162E]/10'}`}>{event.icon}</motion.div>
                  <div className="relative z-10">
                    <motion.h3 layoutId={`title-${event.id}`} className="text-2xl font-serif font-semibold mb-1">{event.title}</motion.h3>
                    <p className={`font-medium ${event.highlight ? 'text-white/80' : 'text-gray-600'}`}>{event.date} • {event.time}</p>
                  </div>
                </motion.div>
              </Tilt>
            );
          })}
        </div>
      </div>

      {/* FULL SCREEN MODAL WITH MOVING GRADIENT EFFECT */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[110] flex items-center justify-center p-4 backdrop-blur-xl bg-black/50" onClick={() => setSelectedEvent(null)}>
            
            {/* The Main Modal Card */}
            <motion.div 
              layoutId={`card-${selectedEvent.id}`} 
              style={{ backgroundColor: selectedEvent.color }} 
              className={`relative w-full max-w-2xl overflow-hidden rounded-[40px] p-10 md:p-16 shadow-2xl flex flex-col items-center text-center ${selectedEvent.textTheme}`} 
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* === THE NEW CONTINUOUS SHIMMER GRADIENT EFFECT === */}
              {/* This div sits strictly above the background but below the content */}
              <motion.div
                key={`${selectedEvent.id}-shimmer`} // unique key ensures fresh animation on open
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{
                  background: getModalShimmerGradient(selectedEvent),
                  backgroundSize: "200% 100%", // Double size so we can shift position
                }}
                animate={{
                  backgroundPosition: ["100% 0%", "-100% 0%"], // Scroll the gradient diagonally from right to left
                }}
                transition={{
                  duration: 6, // Slow and smooth
                  ease: "linear",
                  repeat: Infinity, // Loop forever
                }}
              />
              {/* ============================================== */}


              {/* Decorative elements - Z-10 keeps them below shimmer and content */}
              <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none z-10"></div>
              
              {/* Z-20 keeps actual content and close button above everything */}
              <button onClick={() => setSelectedEvent(null)} className="absolute top-6 right-6 p-3 rounded-full bg-black/10 hover:bg-black/20 transition-colors z-20"><X className="w-6 h-6" /></button>
              
              <motion.div layoutId={`icon-${selectedEvent.id}`} className="relative z-20 mb-8 p-6 bg-white/20 rounded-full backdrop-blur-sm shadow-inner">{selectedEvent.icon}</motion.div>
              
              <motion.h2 layoutId={`title-${selectedEvent.id}`} className="relative z-20 text-5xl font-serif font-bold mb-6 drop-shadow-sm">{selectedEvent.title}</motion.h2>
              
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="relative z-20 space-y-8 text-lg md:text-xl font-medium w-full">
                <p className="opacity-95 leading-relaxed max-w-md mx-auto drop-shadow-sm">{selectedEvent.desc}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t border-white/20">
                  <div className="flex flex-col items-center bg-black/5 p-4 rounded-2xl backdrop-blur-sm"><Calendar className="w-6 h-6 mb-2 opacity-70" /><span className="text-sm md:text-base">{selectedEvent.date}</span></div>
                  <div className="flex flex-col items-center bg-black/5 p-4 rounded-2xl backdrop-blur-sm"><Clock className="w-6 h-6 mb-2 opacity-70" /><span className="text-sm md:text-base">{selectedEvent.time}</span></div>
                  <div className="flex flex-col items-center bg-black/5 p-4 rounded-2xl backdrop-blur-sm"><MapPin className="w-6 h-6 mb-2 opacity-70" /><span className="text-sm md:text-base">{selectedEvent.location}</span></div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

const Venue = ({ onEnter }) => {
  return (
    <motion.section onViewportEnter={onEnter} viewport={{ amount: 0.3 }} className="py-24 px-4">
      <div className="max-w-6xl mx-auto bg-[#FDFBF7]/95 backdrop-blur-xl p-6 md:p-12 rounded-[40px] shadow-2xl border border-white/50">
        <div className="text-center mb-16 mt-8">
          <h2 className="text-5xl font-serif text-[#5C162E] mb-4">Getting There</h2>
          <p className="text-gray-500 font-medium text-lg">Shree Mallikarjun devastan Mangal Karyalay, Vadgoan</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8 items-center bg-white/50 p-4 md:p-10 rounded-[30px] shadow-inner border border-white">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-8 p-4">
            <div>
              <h3 className="text-3xl font-serif text-[#5C162E] mb-4">Venue Details</h3>
              <p className="text-gray-600 leading-relaxed text-lg">Shree Mallikarjun Devastan Mangal Karyalay,<br/> Dhamne road, Chavdi galli, Vadgoan<br />Belgaum, Karnataka 590005</p>
            </div>
                        <a href="https://maps.app.goo.gl/Qx15FHBBEKGJPDDx8" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-[#5C162E] text-white rounded-full hover:bg-[#4a1124] transition-all shadow-lg hover:-translate-y-1 font-semibold">
              <MapPin className="w-5 h-5" /> Open in Google Maps
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="h-[450px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30708.200609900836!2d74.5080958!3d15.828976849999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbf66f4cfa4c009%3A0xd338150c04d0d5ef!2sShri%20Mallikarjuna%20Swamy%20Temple!5e0!3m2!1sen!2sin!4v1776886622724!5m2!1sen!2sin" width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          </motion.div>
        </div>
        <div className="mt-20 text-center pb-8">
          <Heart className="w-8 h-8 mx-auto text-[#B76E79] mb-6 fill-current opacity-50" />
          <p className="text-[#5C162E] font-serif italic text-2xl">We can't wait to celebrate with you!</p>
        </div>
      </div>
    </motion.section>
  );
};

// ==========================================
// 3. MAIN APP ASSEMBLY (With Fixed Background)
// ==========================================
export default function App() {
  const [appState, setAppState] = useState('splash');
  const [currentBg, setCurrentBg] = useState(0);

  return (
    <div className="font-sans antialiased min-h-screen">
      <AnimatePresence mode="wait">
        {appState === 'splash' && <SplashScreen key="splash" onComplete={() => setAppState('envelope')} />}
        {appState === 'envelope' && <Envelope key="envelope" onOpen={() => setAppState('website')} />}
      </AnimatePresence>

      <div className={`transition-all duration-1000 ease-in-out ${appState === 'website' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none h-screen overflow-hidden'}`}>
        
        {/* GLOBAL FIXED BACKGROUND */}
        <div className="fixed inset-0 z-[-1] bg-black">
          <AnimatePresence>
            <motion.div 
              key={currentBg}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${BG_IMAGES[currentBg]})` }}
            />
          </AnimatePresence>
          {/* Dark Glass Overlay to ensure text readability globally */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
        </div>

        {/* SCROLLING CONTENT SECTIONS */}
        <Hero onEnter={() => setCurrentBg(0)} />
        <Poll onEnter={() => setCurrentBg(0)} />
        <MeetTheCouple onEnter={() => setCurrentBg(1)} />
        <Itinerary onEnter={() => setCurrentBg(1)} />
        <Venue onEnter={() => setCurrentBg(2)} />
        
      </div>
    </div>
  );
}