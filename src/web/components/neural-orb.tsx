import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

export const NeuralOrb = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full h-full min-h-[500px] flex items-center justify-center">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-violet-500/15 rounded-full blur-[80px]" />
      </div>

      {/* Orbital rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Outer ring */}
        <motion.div
          className="absolute w-80 h-80 rounded-full border border-white/[0.06]"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <motion.div
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-blue-500/60 blur-sm"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </motion.div>

        {/* Middle ring */}
        <motion.div
          className="absolute w-60 h-60 rounded-full border border-white/[0.08]"
          style={{ transform: "rotateX(60deg) rotateZ(0deg)" }}
          animate={{ rotateZ: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <motion.div
            className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-violet-500/70 blur-sm"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
        </motion.div>

        {/* Inner ring */}
        <motion.div
          className="absolute w-40 h-40 rounded-full border border-white/[0.1]"
          style={{ transform: "rotateX(70deg) rotateY(30deg)" }}
          animate={{ rotateZ: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <motion.div
            className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-cyan-500/80 blur-[2px]"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>

      {/* Central orb */}
      <motion.div
        className="relative"
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Outer glow */}
        <div className="absolute inset-0 scale-150">
          <motion.div
            className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500/40 to-violet-500/30 blur-2xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Main orb */}
        <div className="relative w-32 h-32">
          {/* Glass shell */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-2xl overflow-hidden">
            {/* Internal gradient */}
            <div className="absolute inset-2 rounded-full bg-gradient-to-br from-blue-600/30 via-violet-600/20 to-transparent" />
            
            {/* Light refraction */}
            <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/30 blur-lg" />
            <div className="absolute top-3 left-5 w-3 h-3 rounded-full bg-white/60 blur-sm" />
            
            {/* Neural patterns */}
            <svg
              className="absolute inset-0 w-full h-full opacity-30"
              viewBox="0 0 100 100"
            >
              <motion.circle
                cx="50"
                cy="50"
                r="30"
                fill="none"
                stroke="url(#neural-gradient)"
                strokeWidth="0.5"
                animate={{ r: [28, 32, 28] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle
                cx="50"
                cy="50"
                r="20"
                fill="none"
                stroke="url(#neural-gradient)"
                strokeWidth="0.5"
                animate={{ r: [18, 22, 18] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle
                cx="50"
                cy="50"
                r="10"
                fill="none"
                stroke="url(#neural-gradient)"
                strokeWidth="0.5"
                animate={{ r: [8, 12, 8] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <defs>
                <linearGradient id="neural-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Core glow */}
          <motion.div
            className="absolute inset-6 rounded-full bg-gradient-to-br from-blue-400 to-violet-500"
            animate={{ opacity: [0.6, 0.9, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="absolute inset-0 rounded-full bg-white/30 blur-md" />
          </motion.div>
        </div>
      </motion.div>

      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-blue-400/60"
          style={{
            left: `${30 + Math.random() * 40}%`,
            top: `${30 + Math.random() * 40}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() > 0.5 ? 10 : -10, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Connection lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <motion.line
          x1="40%"
          y1="30%"
          x2="50%"
          y2="50%"
          stroke="url(#line-gradient)"
          strokeWidth="0.5"
          animate={{ opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.line
          x1="60%"
          y1="25%"
          x2="50%"
          y2="50%"
          stroke="url(#line-gradient)"
          strokeWidth="0.5"
          animate={{ opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: 3.5, repeat: Infinity }}
        />
        <motion.line
          x1="70%"
          y1="60%"
          x2="50%"
          y2="50%"
          stroke="url(#line-gradient)"
          strokeWidth="0.5"
          animate={{ opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
        <motion.line
          x1="30%"
          y1="65%"
          x2="50%"
          y2="50%"
          stroke="url(#line-gradient)"
          strokeWidth="0.5"
          animate={{ opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <defs>
          <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="1" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default NeuralOrb;
