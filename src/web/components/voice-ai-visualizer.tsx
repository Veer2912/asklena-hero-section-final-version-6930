import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Voice command snippets that float around the visualizer
const voiceCommands = [
  "Schedule my meeting...",
  "Send an email to...",
  "What's on my calendar?",
  "Book a flight to...",
  "Set a reminder for...",
  "Call the team...",
  "Summarize the report...",
  "Find available times...",
];

// Floating voice command component
const FloatingCommand = ({
  command,
  index,
  totalCommands,
}: {
  command: string;
  index: number;
  totalCommands: number;
}) => {
  const angle = (index / totalCommands) * Math.PI * 2;
  const radius = 200 + Math.random() * 60;
  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius * 0.6; // Elliptical distribution

  return (
    <motion.div
      className="absolute whitespace-nowrap pointer-events-none"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
      }}
      initial={{ opacity: 0, scale: 0.8, x: -20 }}
      animate={{
        opacity: [0, 0.7, 0.7, 0],
        scale: [0.8, 1, 1, 0.9],
        y: [10, 0, 0, -10],
      }}
      transition={{
        duration: 6,
        delay: index * 1.2,
        repeat: Infinity,
        repeatDelay: (totalCommands - 1) * 1.2,
        ease: "easeInOut",
      }}
    >
      <div className="relative">
        <span className="text-sm text-white/60 font-medium tracking-wide">
          "{command}"
        </span>
        {/* Subtle glow behind text */}
        <div
          className="absolute inset-0 blur-lg -z-10"
          style={{
            background: "rgba(14, 165, 233, 0.2)",
          }}
        />
      </div>
    </motion.div>
  );
};

// Individual sound wave bar
const WaveBar = ({ index, total }: { index: number; total: number }) => {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  const baseRadius = 85;
  const barHeight = 25;

  return (
    <motion.div
      className="absolute origin-bottom"
      style={{
        left: "50%",
        top: "50%",
        width: "3px",
        height: `${barHeight}px`,
        transform: `translate(-50%, -50%) rotate(${angle}rad) translateY(-${baseRadius}px)`,
      }}
      animate={{
        scaleY: [0.3, 1, 0.5, 0.9, 0.3],
        opacity: [0.4, 0.9, 0.6, 0.8, 0.4],
      }}
      transition={{
        duration: 1.5,
        delay: index * 0.05,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div
        className="w-full h-full rounded-full"
        style={{
          background: "linear-gradient(to top, rgba(14, 165, 233, 0.3), rgba(14, 165, 233, 0.9))",
          boxShadow: "0 0 10px rgba(14, 165, 233, 0.5)",
        }}
      />
    </motion.div>
  );
};

// Circular audio spectrum visualizer
const CircularSpectrum = () => {
  const bars = 36;

  return (
    <div className="absolute inset-0">
      {Array.from({ length: bars }).map((_, i) => (
        <WaveBar key={i} index={i} total={bars} />
      ))}
    </div>
  );
};

// Inner pulse ring
const PulseRing = ({ delay, size }: { delay: number; size: number }) => (
  <motion.div
    className="absolute rounded-full border-2 border-sky-400/30"
    style={{
      width: size,
      height: size,
      left: "50%",
      top: "50%",
      transform: "translate(-50%, -50%)",
    }}
    animate={{
      scale: [1, 1.8, 2.5],
      opacity: [0.6, 0.3, 0],
    }}
    transition={{
      duration: 3,
      delay,
      repeat: Infinity,
      ease: "easeOut",
    }}
  />
);

// Central AI core with breathing effect
const AICore = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Outer glow */}
      <motion.div
        className="absolute w-44 h-44 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(14, 165, 233, 0.4) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Main core circle */}
      <motion.div
        className="relative w-32 h-32 rounded-full overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(14, 165, 233, 0.2) 0%, rgba(14, 165, 233, 0.1) 100%)",
          border: "2px solid rgba(14, 165, 233, 0.5)",
          boxShadow: `
            0 0 60px rgba(14, 165, 233, 0.4),
            inset 0 0 40px rgba(14, 165, 233, 0.2)
          `,
        }}
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Inner glow */}
        <motion.div
          className="absolute inset-4 rounded-full"
          style={{
            background: "radial-gradient(circle at 50% 50%, rgba(14, 165, 233, 0.6) 0%, rgba(14, 165, 233, 0.2) 60%, transparent 100%)",
          }}
          animate={{
            scale: [0.9, 1.1, 0.9],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Center microphone icon abstraction */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="relative"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Microphone body */}
            <div className="w-6 h-10 rounded-full bg-gradient-to-b from-sky-400/80 to-sky-500/60 relative overflow-hidden">
              {/* Microphone grill lines */}
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  className="absolute w-full h-px bg-white/30"
                  style={{ top: `${20 + i * 15}%` }}
                  animate={{ opacity: [0.2, 0.5, 0.2] }}
                  transition={{
                    duration: 1,
                    delay: i * 0.1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
            {/* Microphone stand */}
            <div className="w-px h-3 bg-sky-400/50 mx-auto" />
            <div className="w-4 h-1 rounded-full bg-sky-400/40 mx-auto" />
          </motion.div>
        </div>

        {/* Light reflection */}
        <div className="absolute top-3 left-5 w-4 h-4 rounded-full bg-white/30 blur-sm" />
        <div className="absolute top-2 left-6 w-1.5 h-1.5 rounded-full bg-white/60" />
      </motion.div>
    </div>
  );
};

// Sound wave ripples emanating from center
const SoundRipples = () => {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-sky-400/20"
          style={{
            width: 130,
            height: 130,
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            scale: [1, 3, 4],
            opacity: [0.4, 0.2, 0],
          }}
          transition={{
            duration: 4,
            delay: i * 1,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
    </>
  );
};

// Particle field around the visualizer
const Particle = ({ index }: { index: number }) => {
  const angle = Math.random() * Math.PI * 2;
  const distance = 120 + Math.random() * 100;
  const x = Math.cos(angle) * distance;
  const y = Math.sin(angle) * distance;
  const size = 2 + Math.random() * 3;

  return (
    <motion.div
      className="absolute rounded-full bg-sky-400"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        width: size,
        height: size,
        boxShadow: `0 0 ${size * 3}px rgba(14, 165, 233, 0.6)`,
      }}
      animate={{
        opacity: [0.2, 0.8, 0.2],
        scale: [1, 1.5, 1],
        y: [0, -8, 0],
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        delay: index * 0.3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

// Active listening indicator
const ListeningIndicator = () => {
  return (
    <motion.div
      className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-3"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <motion.div
        className="w-2 h-2 rounded-full bg-sky-400"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{ boxShadow: "0 0 10px rgba(14, 165, 233, 0.8)" }}
      />
      <span className="text-sm text-white/50 tracking-wide">Listening...</span>
    </motion.div>
  );
};

// Main Voice AI Visualizer Component
export const VoiceAIVisualizer = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 30, stiffness: 100 });
  const smoothY = useSpring(mouseY, { damping: 30, stiffness: 100 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set((e.clientX - centerX) / 40);
      mouseY.set((e.clientY - centerY) / 40);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[500px] flex items-center justify-center"
    >
      {/* Background gradient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, transparent 60%)",
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Animated grid background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(14, 165, 233, 0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(14, 165, 233, 0.03) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
          animate={{
            backgroundPosition: ["0px 0px", "50px 50px"],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Sound ripples */}
      <SoundRipples />

      {/* Main visualizer container with mouse follow */}
      <motion.div
        className="relative"
        style={{ x: smoothX, y: smoothY }}
      >
        {/* Circular spectrum */}
        <div className="relative w-[300px] h-[300px]">
          <CircularSpectrum />
          
          {/* Pulse rings */}
          <PulseRing delay={0} size={160} />
          <PulseRing delay={1.5} size={160} />
          <PulseRing delay={3} size={160} />
          
          {/* AI Core */}
          <AICore />
        </div>

        {/* Listening indicator */}
        <ListeningIndicator />
      </motion.div>

      {/* Floating particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <Particle key={i} index={i} />
      ))}

      {/* Floating voice commands - desktop only */}
      <div className="hidden lg:block">
        {voiceCommands.slice(0, 5).map((cmd, i) => (
          <FloatingCommand
            key={cmd}
            command={cmd}
            index={i}
            totalCommands={5}
          />
        ))}
      </div>

      {/* Mobile: simplified floating commands */}
      <div className="lg:hidden">
        <AnimatePresence>
          {voiceCommands.slice(0, 3).map((cmd, i) => (
            <motion.div
              key={cmd}
              className="absolute whitespace-nowrap"
              style={{
                left: "50%",
                top: i === 0 ? "5%" : i === 1 ? "85%" : "50%",
                transform: `translateX(${i === 2 ? (i % 2 === 0 ? "-150%" : "50%") : "-50%"})`,
              }}
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 0.6, 0.6, 0],
              }}
              transition={{
                duration: 5,
                delay: i * 2,
                repeat: Infinity,
                repeatDelay: 4,
              }}
            >
              <span className="text-xs text-white/50 font-medium">
                "{cmd}"
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Decorative orbital ring */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full border border-sky-400/10 pointer-events-none"
        style={{
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%) rotateX(75deg)",
        }}
        animate={{ rotateZ: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {[0, 120, 240].map((angle, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-sky-400"
            style={{
              top: "50%",
              left: "50%",
              transform: `rotate(${angle}deg) translateX(200px) translateY(-50%)`,
              boxShadow: "0 0 12px rgba(14, 165, 233, 0.8)",
            }}
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, delay: i * 0.6, repeat: Infinity }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default VoiceAIVisualizer;
