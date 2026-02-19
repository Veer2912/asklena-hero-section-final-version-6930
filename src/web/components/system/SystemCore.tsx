import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// The morphing plasma orb with internal aurora lights
export const SystemCore = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Smooth mouse tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 25, stiffness: 150 });
  const smoothY = useSpring(mouseY, { damping: 25, stiffness: 150 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const x = (e.clientX - centerX) / 20;
      const y = (e.clientY - centerY) / 20;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full min-h-[550px] flex items-center justify-center perspective-1000"
    >
      {/* ========== BREATHING AURORA BACKGROUND ========== */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Outer aurora glow */}
        <motion.div
          className="absolute w-[700px] h-[700px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(0,229,255,0.08) 0%, rgba(167,139,250,0.05) 40%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Middle aurora pulse */}
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(167,139,250,0.1) 0%, rgba(244,114,182,0.04) 50%, transparent 70%)",
          }}
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.3, 0.5, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Inner cyan core glow */}
        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(0,229,255,0.15) 0%, transparent 60%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* ========== ORBITAL RINGS WITH PARTICLES ========== */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Outer ring */}
        <motion.div
          className="absolute w-[420px] h-[420px] rounded-full"
          style={{ 
            border: "1px solid rgba(0,229,255,0.08)",
            transform: "rotateX(75deg)",
          }}
          animate={{ rotateZ: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <motion.div
              key={i}
              className="absolute w-2.5 h-2.5 rounded-full"
              style={{
                background: "linear-gradient(135deg, #00E5FF, #A78BFA)",
                top: "50%",
                left: "50%",
                transformOrigin: "center",
                transform: `rotate(${angle}deg) translateX(210px) translateY(-50%)`,
                boxShadow: "0 0 15px rgba(0,229,255,0.6)",
              }}
              animate={{
                opacity: [0.4, 1, 0.4],
                scale: [1, 1.4, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.6,
              }}
            />
          ))}
        </motion.div>

        {/* Middle ring */}
        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full"
          style={{ 
            border: "1px solid rgba(167,139,250,0.1)",
            transform: "rotateX(70deg) rotateY(25deg)",
          }}
          animate={{ rotateZ: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        >
          {[0, 90, 180, 270].map((angle, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: "#A78BFA",
                top: "50%",
                left: "50%",
                transform: `rotate(${angle}deg) translateX(150px) translateY(-50%)`,
                boxShadow: "0 0 12px rgba(167,139,250,0.6)",
              }}
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.6,
              }}
            />
          ))}
        </motion.div>

        {/* Inner ring */}
        <motion.div
          className="absolute w-[200px] h-[200px] rounded-full"
          style={{ 
            border: "1px solid rgba(244,114,182,0.1)",
            transform: "rotateX(65deg) rotateY(-15deg)",
          }}
          animate={{ rotateZ: 360 }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        >
          {[0, 120, 240].map((angle, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{
                background: "#F472B6",
                top: "50%",
                left: "50%",
                transform: `rotate(${angle}deg) translateX(100px) translateY(-50%)`,
                boxShadow: "0 0 10px rgba(244,114,182,0.6)",
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* ========== CENTRAL MORPHING PLASMA ORB ========== */}
      <motion.div
        className="relative z-10"
        style={{
          x: smoothX,
          y: smoothY,
        }}
      >
        {/* Outer ambient glow */}
        <motion.div
          className="absolute -inset-24 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(0,229,255,0.25) 0%, rgba(167,139,250,0.15) 40%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Aurora internal glow */}
        <motion.div
          className="absolute -inset-12 rounded-full"
          style={{
            background: "conic-gradient(from 0deg, rgba(0,229,255,0.2), rgba(167,139,250,0.2), rgba(244,114,182,0.15), rgba(251,191,36,0.1), rgba(0,229,255,0.2))",
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          }}
        />

        {/* Main orb container */}
        <motion.div
          className="relative w-36 h-36"
          animate={{ 
            y: [-6, 6, -6],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Glass outer shell */}
          <div 
            className="absolute inset-0 rounded-full overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 50%, rgba(255,255,255,0.02) 100%)",
              border: "1px solid rgba(255,255,255,0.2)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Internal plasma energy - morphing layers */}
            <motion.div
              className="absolute inset-3 rounded-full"
              style={{
                background: "linear-gradient(135deg, rgba(0,229,255,0.5) 0%, rgba(167,139,250,0.4) 50%, rgba(244,114,182,0.3) 100%)",
              }}
              animate={{
                background: [
                  "linear-gradient(135deg, rgba(0,229,255,0.5) 0%, rgba(167,139,250,0.4) 50%, rgba(244,114,182,0.3) 100%)",
                  "linear-gradient(225deg, rgba(167,139,250,0.5) 0%, rgba(244,114,182,0.4) 50%, rgba(0,229,255,0.3) 100%)",
                  "linear-gradient(315deg, rgba(244,114,182,0.5) 0%, rgba(0,229,255,0.4) 50%, rgba(167,139,250,0.3) 100%)",
                  "linear-gradient(135deg, rgba(0,229,255,0.5) 0%, rgba(167,139,250,0.4) 50%, rgba(244,114,182,0.3) 100%)",
                ],
                opacity: [0.7, 0.9, 0.7],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Inner core plasma */}
            <motion.div
              className="absolute inset-8 rounded-full"
              style={{
                background: "radial-gradient(circle at 40% 40%, rgba(255,255,255,0.9) 0%, rgba(0,229,255,0.8) 30%, rgba(167,139,250,0.6) 60%, rgba(244,114,182,0.4) 100%)",
              }}
              animate={{
                scale: [1, 1.15, 1],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Light reflections */}
            <div className="absolute top-5 left-7 w-8 h-8 rounded-full bg-white/50 blur-xl" />
            <div className="absolute top-4 left-8 w-3 h-3 rounded-full bg-white/80" />
            <div className="absolute bottom-6 right-5 w-4 h-4 rounded-full bg-white/20 blur-md" />
          </div>
        </motion.div>
      </motion.div>

      {/* ========== FLOATING DATA CRYSTALS ========== */}
      {[
        { x: -220, y: -100, size: 16, delay: 0, color: "#00E5FF" },
        { x: 200, y: -80, size: 14, delay: 0.5, color: "#A78BFA" },
        { x: -180, y: 130, size: 12, delay: 1, color: "#F472B6" },
        { x: 220, y: 110, size: 15, delay: 1.5, color: "#00E5FF" },
        { x: -100, y: -170, size: 10, delay: 2, color: "#FBBF24" },
        { x: 130, y: 170, size: 13, delay: 2.5, color: "#A78BFA" },
        { x: -250, y: 20, size: 11, delay: 3, color: "#F472B6" },
        { x: 260, y: -20, size: 12, delay: 3.5, color: "#00E5FF" },
      ].map((crystal, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ 
            left: `calc(50% + ${crystal.x}px)`, 
            top: `calc(50% + ${crystal.y}px)`,
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.3, 0.8, 0.3],
            y: [0, -12, 0],
            rotateY: [0, 360],
          }}
          transition={{
            opacity: { duration: 4, repeat: Infinity, delay: crystal.delay },
            y: { duration: 5, repeat: Infinity, delay: crystal.delay },
            rotateY: { duration: 12, repeat: Infinity, ease: "linear", delay: crystal.delay },
          }}
        >
          {/* Crystal shape */}
          <div
            className="relative"
            style={{
              width: crystal.size,
              height: crystal.size * 1.6,
              transform: "rotateX(10deg)",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                background: `linear-gradient(135deg, ${crystal.color}80, ${crystal.color}40)`,
                clipPath: "polygon(50% 0%, 100% 30%, 100% 70%, 50% 100%, 0% 70%, 0% 30%)",
                boxShadow: `0 0 ${crystal.size}px ${crystal.color}60`,
              }}
            />
          </div>
        </motion.div>
      ))}

      {/* ========== NEURAL CONSTELLATION CONNECTIONS ========== */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="aurora-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0" />
            <stop offset="30%" stopColor="#00E5FF" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#A78BFA" stopOpacity="0.4" />
            <stop offset="70%" stopColor="#F472B6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#F472B6" stopOpacity="0" />
          </linearGradient>
          
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Neural connection paths */}
        {[
          { x1: "25%", y1: "35%", x2: "50%", y2: "50%" },
          { x1: "75%", y1: "30%", x2: "50%", y2: "50%" },
          { x1: "20%", y1: "60%", x2: "50%", y2: "50%" },
          { x1: "80%", y1: "65%", x2: "50%", y2: "50%" },
          { x1: "35%", y1: "20%", x2: "50%", y2: "50%" },
          { x1: "65%", y1: "80%", x2: "50%", y2: "50%" },
        ].map((line, i) => (
          <motion.line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="url(#aurora-gradient)"
            strokeWidth="1"
            filter="url(#glow)"
            strokeDasharray="6 4"
            animate={{
              opacity: [0.2, 0.5, 0.2],
              strokeDashoffset: [0, -20],
            }}
            transition={{
              opacity: { duration: 3, repeat: Infinity, delay: i * 0.4 },
              strokeDashoffset: { duration: 4, repeat: Infinity, ease: "linear" },
            }}
          />
        ))}
        
        {/* Pulsing signal dots traveling along paths */}
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            r="3"
            fill="#00E5FF"
            filter="url(#glow)"
            animate={{
              cx: ["25%", "50%"],
              cy: ["35%", "50%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default SystemCore;
