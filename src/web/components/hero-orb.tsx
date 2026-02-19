import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

export const HeroOrb = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 30, stiffness: 150 });
  const smoothY = useSpring(mouseY, { damping: 30, stiffness: 150 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set((e.clientX - centerX) / 25);
      mouseY.set((e.clientY - centerY) / 25);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[500px] flex items-center justify-center"
    >
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 60%)",
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.7, 0.5],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[350px] h-[350px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 60%)",
          }}
          animate={{
            scale: [1.1, 1, 1.1],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Orbital rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Outer ring */}
        <motion.div
          className="absolute w-[350px] h-[350px] rounded-full border border-indigo-500/10"
          style={{ transform: "rotateX(75deg)" }}
          animate={{ rotateZ: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {[0, 90, 180, 270].map((angle, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-indigo-400"
              style={{
                top: "50%",
                left: "50%",
                transform: `rotate(${angle}deg) translateX(175px) translateY(-50%)`,
                boxShadow: "0 0 10px rgba(99,102,241,0.6)",
              }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
            />
          ))}
        </motion.div>

        {/* Inner ring */}
        <motion.div
          className="absolute w-[240px] h-[240px] rounded-full border border-indigo-500/15"
          style={{ transform: "rotateX(70deg) rotateY(20deg)" }}
          animate={{ rotateZ: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[0, 120, 240].map((angle, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-indigo-300"
              style={{
                top: "50%",
                left: "50%",
                transform: `rotate(${angle}deg) translateX(120px) translateY(-50%)`,
                boxShadow: "0 0 8px rgba(99,102,241,0.5)",
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Central orb */}
      <motion.div
        className="relative z-10"
        style={{ x: smoothX, y: smoothY }}
      >
        {/* Ambient glow */}
        <motion.div
          className="absolute -inset-16 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 60%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Main orb */}
        <motion.div
          className="relative w-32 h-32"
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Outer shell */}
          <div 
            className="absolute inset-0 rounded-full overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(99,102,241,0.3) 50%, rgba(99,102,241,0.1) 100%)",
              border: "1px solid rgba(255,255,255,0.3)",
              backdropFilter: "blur(20px)",
              boxShadow: "inset 0 0 30px rgba(99,102,241,0.3), 0 0 60px rgba(99,102,241,0.2)",
            }}
          >
            {/* Inner glow */}
            <motion.div
              className="absolute inset-4 rounded-full"
              style={{
                background: "radial-gradient(circle at 40% 40%, rgba(255,255,255,0.8), rgba(99,102,241,0.6), rgba(99,102,241,0.3))",
              }}
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.8, 1, 0.8],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Light reflections */}
            <div className="absolute top-4 left-6 w-6 h-6 rounded-full bg-white/40 blur-lg" />
            <div className="absolute top-3 left-7 w-2 h-2 rounded-full bg-white/80" />
          </div>
        </motion.div>
      </motion.div>

      {/* Floating particles */}
      {[
        { x: -150, y: -80, delay: 0 },
        { x: 140, y: -60, delay: 0.5 },
        { x: -120, y: 100, delay: 1 },
        { x: 160, y: 80, delay: 1.5 },
        { x: -80, y: -130, delay: 2 },
        { x: 100, y: 130, delay: 2.5 },
      ].map((particle, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-indigo-400/60"
          style={{ 
            left: `calc(50% + ${particle.x}px)`, 
            top: `calc(50% + ${particle.y}px)`,
            boxShadow: "0 0 6px rgba(99,102,241,0.5)",
          }}
          animate={{
            opacity: [0.3, 0.8, 0.3],
            y: [0, -8, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Connection lines to center */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
        <defs>
          <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0" />
            <stop offset="50%" stopColor="#6366F1" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[
          { x1: "30%", y1: "35%", x2: "50%", y2: "50%" },
          { x1: "70%", y1: "30%", x2: "50%", y2: "50%" },
          { x1: "25%", y1: "60%", x2: "50%", y2: "50%" },
          { x1: "75%", y1: "65%", x2: "50%", y2: "50%" },
        ].map((line, i) => (
          <motion.line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="url(#line-gradient)"
            strokeWidth="1"
            strokeDasharray="6 4"
            initial={{ pathLength: 0 }}
            animate={{ strokeDashoffset: [-20, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
          />
        ))}
      </svg>
    </div>
  );
};

export default HeroOrb;
