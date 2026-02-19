import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

interface Stat {
  value: string;
  label: string;
  numericValue?: number;
}

interface UseCase {
  title: string;
  description: string;
}

const cyclingUseCases: UseCase[] = [
  {
    title: "Customer Support",
    description: "24/7 intelligent voice agents handling customer inquiries with 99.7% accuracy",
  },
  {
    title: "Sales Automation",
    description: "Qualify leads and book meetings automatically through natural conversations",
  },
  {
    title: "Healthcare",
    description: "HIPAA-compliant voice assistants for patient scheduling and follow-ups",
  },
  {
    title: "Financial Services",
    description: "Secure voice authentication and account management for banking",
  },
];

const cyclingStats: Stat[] = [
  { value: "10M+", label: "Conversations Daily", numericValue: 10000000 },
  { value: "99.7%", label: "Accuracy Rate", numericValue: 99.7 },
  { value: "<23ms", label: "Response Latency", numericValue: 23 },
  { value: "127", label: "Languages Supported", numericValue: 127 },
];

export const AutoCyclingCards = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const [currentUseCase, setCurrentUseCase] = useState(0);
  const [currentStat, setCurrentStat] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Auto cycle use cases
  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentUseCase((prev) => (prev + 1) % cyclingUseCases.length);
        setIsTransitioning(false);
      }, 300);
    }, 4000);
    return () => clearInterval(interval);
  }, [isInView]);

  // Auto cycle stats
  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % cyclingStats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isInView]);

  const activeUseCase = cyclingUseCases[currentUseCase];
  const activeStat = cyclingStats[currentStat];

  return (
    <div ref={containerRef} className="grid md:grid-cols-2 gap-6">
      {/* Use Cases Card */}
      <motion.div
        className="relative p-8 rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden group"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        whileHover={{ borderColor: "rgba(14,165,233,0.3)" }}
      >
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Top accent line */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(14,165,233,0.5), transparent)",
          }}
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Label */}
        <div className="flex items-center gap-2 mb-6">
          <motion.div
            className="w-2 h-2 rounded-full bg-sky-500"
            animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-xs text-sky-400 uppercase tracking-wider font-medium">
            Use Cases
          </span>
        </div>

        {/* Content with animation */}
        <motion.div
          key={currentUseCase}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isTransitioning ? 0 : 1, y: isTransitioning ? -10 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-white mb-3">{activeUseCase.title}</h3>
          <p className="text-white/50 leading-relaxed">{activeUseCase.description}</p>
        </motion.div>

        {/* Progress dots */}
        <div className="flex gap-2 mt-8">
          {cyclingUseCases.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setIsTransitioning(true);
                setTimeout(() => {
                  setCurrentUseCase(i);
                  setIsTransitioning(false);
                }, 150);
              }}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === currentUseCase ? "w-8 bg-sky-500" : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* Floating decorative element */}
        <motion.div
          className="absolute -right-4 -bottom-4 w-32 h-32 rounded-full bg-sky-500/10 blur-2xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </motion.div>

      {/* Stats Card */}
      <motion.div
        className="relative p-8 rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden group"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        whileHover={{ borderColor: "rgba(14,165,233,0.3)" }}
      >
        {/* Background effect */}
        <div className="absolute inset-0 bg-gradient-to-bl from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Label */}
        <div className="flex items-center gap-2 mb-6">
          <motion.div
            className="w-2 h-2 rounded-full bg-emerald-500"
            animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          <span className="text-xs text-emerald-400 uppercase tracking-wider font-medium">
            Live Metrics
          </span>
        </div>

        {/* Stat display */}
        <div className="relative">
          <motion.div
            key={currentStat}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.4 }}
            className="mb-3"
          >
            <span className="text-6xl font-bold text-sky-400">{activeStat.value}</span>
          </motion.div>
          
          <motion.p
            key={`label-${currentStat}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="text-lg text-white/50"
          >
            {activeStat.label}
          </motion.p>
        </div>

        {/* Mini progress ring */}
        <div className="absolute top-8 right-8">
          <svg className="w-12 h-12 -rotate-90">
            <circle
              cx="24"
              cy="24"
              r="20"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
            />
            <motion.circle
              cx="24"
              cy="24"
              r="20"
              fill="none"
              stroke="#0EA5E9"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={126}
              animate={{
                strokeDashoffset: [126, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </svg>
        </div>

        {/* Progress dots */}
        <div className="flex gap-2 mt-8">
          {cyclingStats.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentStat(i)}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === currentStat ? "w-8 bg-sky-500" : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default AutoCyclingCards;
