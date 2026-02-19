import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { LucideIcon } from "lucide-react";

interface FeatureNode {
  icon: LucideIcon;
  title: string;
  description: string;
  stats: { label: string; value: string }[];
}

interface Props {
  features: FeatureNode[];
}

// Generate positions for nodes in a constellation layout
const generateNodePositions = (count: number) => {
  const positions = [
    { x: 15, y: 25 },
    { x: 50, y: 8 },
    { x: 85, y: 25 },
    { x: 8, y: 60 },
    { x: 50, y: 55 },
    { x: 92, y: 60 },
  ];
  return positions.slice(0, count);
};

// Define connections between nodes
const connections = [
  [0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5], [0, 4], [2, 4]
];

export const NeuralConstellation = ({ features }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const [pulsingConnection, setPulsingConnection] = useState<number>(0);
  const positions = generateNodePositions(features.length);

  // Cycle through connections for the pulse effect
  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setPulsingConnection((prev) => (prev + 1) % connections.length);
    }, 1500);
    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <div ref={containerRef} className="relative w-full h-[700px] lg:h-[600px]">
      {/* Background glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-sky-500/5 blur-3xl" />
      </motion.div>

      {/* Connection Lines SVG */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="line-grad-constellation" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.1" />
          </linearGradient>
          <filter id="glow-constellation">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {isInView && connections.map(([from, to], i) => {
          const fromPos = positions[from];
          const toPos = positions[to];
          if (!fromPos || !toPos) return null;

          const isActive = activeNode === from || activeNode === to;
          const isPulsing = pulsingConnection === i;

          return (
            <g key={`connection-${i}`}>
              {/* Base line */}
              <motion.line
                x1={`${fromPos.x}%`}
                y1={`${fromPos.y}%`}
                x2={`${toPos.x}%`}
                y2={`${toPos.y}%`}
                stroke="url(#line-grad-constellation)"
                strokeWidth={isActive ? 2 : 1}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: isActive ? 0.8 : 0.3 }}
                transition={{ duration: 1, delay: i * 0.1 }}
                filter={isActive ? "url(#glow-constellation)" : undefined}
              />

              {/* Traveling pulse */}
              {isPulsing && (
                <motion.circle
                  r="4"
                  fill="#0EA5E9"
                  filter="url(#glow-constellation)"
                  initial={{ 
                    cx: `${fromPos.x}%`, 
                    cy: `${fromPos.y}%`,
                    opacity: 0 
                  }}
                  animate={{ 
                    cx: [`${fromPos.x}%`, `${toPos.x}%`],
                    cy: [`${fromPos.y}%`, `${toPos.y}%`],
                    opacity: [0, 1, 1, 0]
                  }}
                  transition={{ 
                    duration: 1.2, 
                    ease: "easeInOut",
                  }}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Feature Nodes */}
      {features.map((feature, i) => {
        const pos = positions[i];
        if (!pos) return null;

        return (
          <motion.div
            key={feature.title}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.1, type: "spring" }}
            onMouseEnter={() => setActiveNode(i)}
            onMouseLeave={() => setActiveNode(null)}
          >
            <motion.div
              className="relative group cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              {/* Outer glow ring */}
              <motion.div
                className="absolute -inset-3 rounded-2xl bg-sky-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />

              {/* Pulse rings on hover */}
              {activeNode === i && [0, 1, 2].map((ring) => (
                <motion.div
                  key={ring}
                  className="absolute inset-0 rounded-2xl border border-sky-500/30"
                  initial={{ scale: 1, opacity: 0.5 }}
                  animate={{ scale: 1.5 + ring * 0.3, opacity: 0 }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: ring * 0.4 }}
                />
              ))}

              {/* Card */}
              <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5 w-[280px] group-hover:border-sky-500/40 transition-all duration-300">
                {/* Top glow line */}
                <motion.div
                  className="absolute -top-px left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-sky-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                />

                {/* Icon */}
                <div className="flex items-center gap-4 mb-4">
                  <motion.div
                    className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center relative"
                    animate={activeNode === i ? { 
                      boxShadow: ["0 0 20px rgba(14,165,233,0.3)", "0 0 40px rgba(14,165,233,0.5)", "0 0 20px rgba(14,165,233,0.3)"]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <feature.icon className="w-5 h-5 text-sky-400" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                </div>

                {/* Description */}
                <p className="text-sm text-white/50 leading-relaxed mb-4">{feature.description}</p>

                {/* Stats */}
                <div className="flex gap-6 pt-4 border-t border-white/5">
                  {feature.stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col gap-0.5">
                      <span className="text-[10px] text-white/30 uppercase tracking-wider">{stat.label}</span>
                      <span className="text-sm font-semibold text-sky-400">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        );
      })}

      {/* Floating particles */}
      {isInView && [...Array(20)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 rounded-full bg-sky-400/50"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
          }}
          animate={{
            y: [0, -30 - Math.random() * 20, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default NeuralConstellation;
