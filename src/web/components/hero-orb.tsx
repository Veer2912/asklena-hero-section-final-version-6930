import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Mini UI panel component for floating data displays
const MiniPanel = ({ 
  x, y, title, children, delay 
}: { 
  x: number; 
  y: number; 
  title: string; 
  children: React.ReactNode; 
  delay: number;
}) => {
  return (
    <motion.div
      className="absolute"
      style={{ 
        left: `calc(50% + ${x}px)`, 
        top: `calc(50% + ${y}px)`,
      }}
      initial={{ opacity: 0, scale: 0.8, y: 10 }}
      animate={{ 
        opacity: [0.6, 0.9, 0.6],
        y: [0, -8, 0],
        scale: 1,
      }}
      transition={{
        opacity: { duration: 5, repeat: Infinity, delay },
        y: { duration: 4, repeat: Infinity, delay },
        scale: { duration: 0.5, delay: delay * 0.5 },
      }}
    >
      <div className="relative bg-black/80 border border-sky-500/30 rounded-lg backdrop-blur-md overflow-hidden min-w-[120px]">
        {/* Header */}
        <div className="px-3 py-1.5 bg-sky-500/10 border-b border-sky-500/20">
          <span className="text-[10px] text-sky-400 uppercase tracking-wider font-medium">{title}</span>
        </div>
        {/* Content */}
        <div className="p-2.5">
          {children}
        </div>
        {/* Corner accent */}
        <motion.div
          className="absolute top-0 right-0 w-2 h-2"
          style={{
            background: "linear-gradient(135deg, transparent 50%, rgba(14,165,233,0.5) 50%)",
          }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
};

// Waveform visualization component
const Waveform = () => {
  const [bars, setBars] = useState<number[]>([]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setBars(Array.from({ length: 12 }, () => Math.random() * 100));
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-end gap-0.5 h-8">
      {bars.map((height, i) => (
        <motion.div
          key={i}
          className="w-1.5 bg-sky-400/60 rounded-full"
          animate={{ height: `${Math.max(15, height)}%` }}
          transition={{ duration: 0.15, ease: "easeOut" }}
        />
      ))}
    </div>
  );
};

// Live counter component
const LiveCounter = ({ value, label }: { value: number; label: string }) => {
  const [current, setCurrent] = useState(value);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => prev + Math.floor(Math.random() * 3));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center">
      <motion.span 
        className="text-lg font-bold text-sky-400 block"
        key={current}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {current.toLocaleString()}
      </motion.span>
      <span className="text-[9px] text-white/40 uppercase tracking-wider">{label}</span>
    </div>
  );
};

// Mini chart component
const MiniChart = () => {
  const [points, setPoints] = useState<number[]>([50, 60, 45, 70, 55, 80, 65]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setPoints(prev => {
        const newPoints = [...prev.slice(1), 30 + Math.random() * 60];
        return newPoints;
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  const pathD = points.map((p, i) => 
    `${i === 0 ? 'M' : 'L'} ${i * 14} ${50 - p * 0.4}`
  ).join(' ');

  return (
    <svg className="w-full h-6" viewBox="0 0 84 20" preserveAspectRatio="none">
      <motion.path
        d={pathD}
        fill="none"
        stroke="#0EA5E9"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.3 }}
      />
      {/* Glow */}
      <motion.path
        d={pathD}
        fill="none"
        stroke="#0EA5E9"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.2}
        filter="blur(2px)"
      />
    </svg>
  );
};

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
      {/* Animated background grid */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(14, 165, 233, 0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(14, 165, 233, 0.04) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
          animate={{
            backgroundPosition: ["0px 0px", "60px 60px"],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Pulsing rings from center */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-sky-500/20"
          style={{
            width: 200,
            height: 200,
          }}
          animate={{
            scale: [1, 4],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 1.3,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(14,165,233,0.2) 0%, transparent 60%)",
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[350px] h-[350px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(14,165,233,0.25) 0%, transparent 60%)",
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
          className="absolute w-[350px] h-[350px] rounded-full border border-sky-400/15"
          style={{ transform: "rotateX(75deg)" }}
          animate={{ rotateZ: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {[0, 90, 180, 270].map((angle, i) => (
            <motion.div
              key={i}
              className="absolute w-2.5 h-2.5 rounded-full bg-sky-400"
              style={{
                top: "50%",
                left: "50%",
                transform: `rotate(${angle}deg) translateX(175px) translateY(-50%)`,
                boxShadow: "0 0 15px rgba(14,165,233,0.8)",
              }}
              animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
            />
          ))}
        </motion.div>

        {/* Inner ring */}
        <motion.div
          className="absolute w-[240px] h-[240px] rounded-full border border-sky-400/20"
          style={{ transform: "rotateX(70deg) rotateY(20deg)" }}
          animate={{ rotateZ: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[0, 120, 240].map((angle, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-sky-300"
              style={{
                top: "50%",
                left: "50%",
                transform: `rotate(${angle}deg) translateX(120px) translateY(-50%)`,
                boxShadow: "0 0 12px rgba(56,189,248,0.7)",
              }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
        </motion.div>

        {/* Third tilted ring */}
        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full border border-cyan-400/10"
          style={{ transform: "rotateX(60deg) rotateY(-30deg)" }}
          animate={{ rotateZ: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        >
          {[0, 180].map((angle, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400"
              style={{
                top: "50%",
                left: "50%",
                transform: `rotate(${angle}deg) translateX(150px) translateY(-50%)`,
                boxShadow: "0 0 10px rgba(34,211,238,0.6)",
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
          className="absolute -inset-20 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(14,165,233,0.4) 0%, transparent 60%)",
          }}
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Main orb */}
        <motion.div
          className="relative w-36 h-36"
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Outer shell */}
          <div 
            className="absolute inset-0 rounded-full overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(14,165,233,0.4) 50%, rgba(14,165,233,0.15) 100%)",
              border: "1px solid rgba(255,255,255,0.35)",
              backdropFilter: "blur(20px)",
              boxShadow: "inset 0 0 40px rgba(14,165,233,0.4), 0 0 80px rgba(14,165,233,0.3)",
            }}
          >
            {/* Inner glow */}
            <motion.div
              className="absolute inset-4 rounded-full"
              style={{
                background: "radial-gradient(circle at 40% 40%, rgba(255,255,255,0.9), rgba(56,189,248,0.7), rgba(14,165,233,0.4))",
              }}
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.8, 1, 0.8],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Light reflections */}
            <div className="absolute top-5 left-7 w-7 h-7 rounded-full bg-white/50 blur-lg" />
            <div className="absolute top-4 left-8 w-2.5 h-2.5 rounded-full bg-white/90" />
          </div>
        </motion.div>
      </motion.div>

      {/* Floating particles - more of them with varied sizes */}
      {[
        { x: -150, y: -80, delay: 0, size: 1.5 },
        { x: 140, y: -60, delay: 0.5, size: 2 },
        { x: -120, y: 100, delay: 1, size: 1.5 },
        { x: 160, y: 80, delay: 1.5, size: 2 },
        { x: -80, y: -130, delay: 2, size: 1 },
        { x: 100, y: 130, delay: 2.5, size: 1.5 },
        { x: -180, y: 30, delay: 0.3, size: 1 },
        { x: 180, y: -20, delay: 0.8, size: 1.5 },
        { x: -50, y: 150, delay: 1.2, size: 2 },
        { x: 60, y: -150, delay: 1.8, size: 1 },
        { x: -200, y: -50, delay: 2.2, size: 1.5 },
        { x: 200, y: 50, delay: 2.8, size: 1 },
      ].map((particle, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-sky-400"
          style={{ 
            left: `calc(50% + ${particle.x}px)`, 
            top: `calc(50% + ${particle.y}px)`,
            width: `${particle.size * 4}px`,
            height: `${particle.size * 4}px`,
            boxShadow: `0 0 ${particle.size * 6}px rgba(14,165,233,0.6)`,
          }}
          animate={{
            opacity: [0.3, 0.9, 0.3],
            y: [0, -12, 0],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: 3 + particle.size,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Data stream lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="line-gradient-sky" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0" />
            <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[
          { x1: "25%", y1: "30%", x2: "50%", y2: "50%" },
          { x1: "75%", y1: "25%", x2: "50%", y2: "50%" },
          { x1: "20%", y1: "65%", x2: "50%", y2: "50%" },
          { x1: "80%", y1: "70%", x2: "50%", y2: "50%" },
          { x1: "35%", y1: "75%", x2: "50%", y2: "50%" },
          { x1: "65%", y1: "20%", x2: "50%", y2: "50%" },
        ].map((line, i) => (
          <motion.line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="url(#line-gradient-sky)"
            strokeWidth="1"
            strokeDasharray="8 6"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              strokeDashoffset: [-30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              ease: "linear", 
              delay: i * 0.4,
            }}
          />
        ))}
      </svg>

      {/* Floating Mini UI Panels */}
      <div className="hidden lg:block">
        {/* Voice Activity Panel */}
        <MiniPanel x={-230} y={-120} title="Voice Activity" delay={0}>
          <Waveform />
        </MiniPanel>

        {/* Live Requests Panel */}
        <MiniPanel x={210} y={-100} title="Live Requests" delay={0.5}>
          <LiveCounter value={12847} label="today" />
        </MiniPanel>

        {/* Response Time Panel */}
        <MiniPanel x={-210} y={100} title="Response Time" delay={1}>
          <MiniChart />
        </MiniPanel>

        {/* System Health Panel */}
        <MiniPanel x={220} y={80} title="System Health" delay={1.5}>
          <div className="flex items-center gap-2">
            <motion.div 
              className="w-3 h-3 rounded-full bg-emerald-400"
              animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ boxShadow: "0 0 10px rgba(52,211,153,0.5)" }}
            />
            <span className="text-xs text-emerald-400 font-medium">All Systems Operational</span>
          </div>
        </MiniPanel>
      </div>

      {/* Simple floating data nodes for mobile/tablet */}
      <div className="lg:hidden">
        {[
          { x: -130, y: -80, label: "99.7%" },
          { x: 130, y: -60, label: "<23ms" },
          { x: -120, y: 80, label: "127 langs" },
          { x: 120, y: 70, label: "200+ nodes" },
        ].map((node, i) => (
          <motion.div
            key={i}
            className="absolute px-3 py-1.5 rounded-lg bg-black/60 border border-sky-500/30 backdrop-blur-sm"
            style={{ 
              left: `calc(50% + ${node.x}px)`, 
              top: `calc(50% + ${node.y}px)`,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: [0.5, 0.9, 0.5],
              y: [0, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.7,
              ease: "easeInOut",
            }}
          >
            <span className="text-xs font-medium text-sky-400">{node.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default HeroOrb;
