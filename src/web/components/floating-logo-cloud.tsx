import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

interface Props {
  logos: string[];
}

export const FloatingLogoCloud = ({ logos }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  // Create positions for floating logos
  const logoPositions = logos.map((_, i) => ({
    x: (i % 3) * 30 + 20,
    y: Math.floor(i / 3) * 50 + 25,
    delay: i * 0.1,
    duration: 3 + Math.random() * 2,
    amplitude: 8 + Math.random() * 8,
  }));

  return (
    <div ref={containerRef} className="relative">
      {/* Background glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-sky-500/5 blur-3xl" />
      </motion.div>

      {/* Connection network */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
        <defs>
          <linearGradient id="logo-connection-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0" />
            <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {isInView && logoPositions.slice(0, -1).map((pos, i) => {
          const nextPos = logoPositions[i + 1];
          if (!nextPos) return null;
          return (
            <motion.line
              key={`line-${i}`}
              x1={`${pos.x}%`}
              y1={`${pos.y}%`}
              x2={`${nextPos.x}%`}
              y2={`${nextPos.y}%`}
              stroke="url(#logo-connection-gradient)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: i * 0.15 }}
            />
          );
        })}
      </svg>

      {/* Scrolling logo banner - Infinite */}
      <div className="relative overflow-hidden py-4">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        {/* Scrolling container */}
        <motion.div
          className="flex gap-12 items-center"
          animate={{
            x: [0, -800],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* Duplicate logos for seamless loop */}
          {[...logos, ...logos, ...logos].map((logo, i) => (
            <motion.div
              key={`${logo}-${i}`}
              className="flex-shrink-0 group"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: (i % logos.length) * 0.1 }}
              whileHover={{ scale: 1.1 }}
            >
              {/* Logo container with effects */}
              <div className="relative">
                {/* Glow on hover */}
                <motion.div
                  className="absolute -inset-4 rounded-xl bg-sky-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                
                {/* Logo */}
                <motion.span
                  className="relative text-2xl font-bold text-white/30 group-hover:text-sky-400 transition-colors duration-300"
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 3 + (i % 3),
                    repeat: Infinity,
                    delay: (i % logos.length) * 0.2,
                    ease: "easeInOut",
                  }}
                >
                  {logo}
                </motion.span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Floating particles */}
      {isInView && [...Array(10)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 rounded-full bg-sky-400/40"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingLogoCloud;
