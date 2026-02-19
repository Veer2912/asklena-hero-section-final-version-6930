import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// The central AI core visualization - dominates the hero scene
export const SystemCore = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[600px] flex items-center justify-center">
      {/* Deep space glow layers */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(0,102,255,0.15) 0%, transparent 60%)",
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 60%)",
          }}
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Orbital rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Outer ring */}
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full border border-white/[0.04]"
          style={{ transform: `rotateX(75deg)` }}
          animate={{ rotateZ: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        >
          {/* Orbital nodes */}
          {[0, 90, 180, 270].map((angle, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-blue-500/40"
              style={{
                top: "50%",
                left: "50%",
                transform: `rotate(${angle}deg) translateX(200px) translateY(-50%)`,
              }}
              animate={{
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.75,
              }}
            />
          ))}
        </motion.div>

        {/* Middle ring */}
        <motion.div
          className="absolute w-[280px] h-[280px] rounded-full border border-white/[0.06]"
          style={{ transform: `rotateX(70deg) rotateY(20deg)` }}
          animate={{ rotateZ: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          {[0, 120, 240].map((angle, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-violet-500/50"
              style={{
                top: "50%",
                left: "50%",
                transform: `rotate(${angle}deg) translateX(140px) translateY(-50%)`,
              }}
              animate={{
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.8,
              }}
            />
          ))}
        </motion.div>

        {/* Inner ring */}
        <motion.div
          className="absolute w-[180px] h-[180px] rounded-full border border-cyan-500/10"
          style={{ transform: `rotateX(60deg) rotateY(-15deg)` }}
          animate={{ rotateZ: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Central core */}
      <motion.div
        className="relative z-10"
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
          transition: "transform 0.3s ease-out",
        }}
      >
        {/* Core outer glow */}
        <motion.div
          className="absolute -inset-16 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(0,102,255,0.3) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Core middle glow */}
        <motion.div
          className="absolute -inset-8 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(0,212,255,0.2) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1.1, 1, 1.1],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Main core sphere */}
        <motion.div
          className="relative w-32 h-32"
          animate={{ 
            y: [-5, 5, -5],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Outer shell */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20">
            {/* Internal energy */}
            <motion.div
              className="absolute inset-4 rounded-full bg-gradient-to-br from-blue-500/40 via-violet-500/30 to-cyan-500/20"
              animate={{
                opacity: [0.6, 0.9, 0.6],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Light reflection */}
            <div className="absolute top-4 left-6 w-6 h-6 rounded-full bg-white/40 blur-lg" />
            <div className="absolute top-3 left-7 w-2 h-2 rounded-full bg-white/70" />
          </div>

          {/* Inner core */}
          <motion.div
            className="absolute inset-8 rounded-full bg-gradient-to-br from-blue-400 via-blue-500 to-violet-500"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="absolute inset-0 rounded-full bg-white/20 blur-md" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Floating data nodes */}
      {[
        { x: -200, y: -100, delay: 0 },
        { x: 180, y: -80, delay: 0.5 },
        { x: -150, y: 120, delay: 1 },
        { x: 200, y: 100, delay: 1.5 },
        { x: -80, y: -150, delay: 2 },
        { x: 100, y: 150, delay: 2.5 },
      ].map((node, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `calc(50% + ${node.x}px)`, top: `calc(50% + ${node.y}px)` }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.2, 0.6, 0.2],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: node.delay,
            ease: "easeInOut",
          }}
        >
          <div className="w-2 h-2 rounded-full bg-cyan-400/60" />
        </motion.div>
      ))}

      {/* Connection lines SVG */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="connection-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0066FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#00D4FF" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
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
            {...line}
            className="connection-line"
            animate={{
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default SystemCore;
