import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface Integration {
  name: string;
  color: string;
  icon: string;
}

const integrations: Integration[] = [
  { name: "Gmail", color: "#EA4335", icon: "M" },
  { name: "Calendar", color: "#4285F4", icon: "C" },
  { name: "Slack", color: "#4A154B", icon: "S" },
  { name: "Teams", color: "#6264A7", icon: "T" },
  { name: "Zoom", color: "#2D8CFF", icon: "Z" },
  { name: "Salesforce", color: "#00A1E0", icon: "SF" },
  { name: "HubSpot", color: "#FF7A59", icon: "H" },
  { name: "Notion", color: "#FFFFFF", icon: "N" },
  { name: "Zapier", color: "#FF4A00", icon: "⚡" },
  { name: "Discord", color: "#5865F2", icon: "D" },
];

const IntegrationNode = ({ 
  integration, 
  angle, 
  radius, 
  delay, 
  orbitDuration 
}: { 
  integration: Integration; 
  angle: number; 
  radius: number; 
  delay: number;
  orbitDuration: number;
}) => {
  return (
    <motion.div
      className="absolute"
      style={{
        left: "50%",
        top: "50%",
      }}
      animate={{
        rotate: 360,
      }}
      transition={{
        duration: orbitDuration,
        repeat: Infinity,
        ease: "linear",
        delay,
      }}
    >
      <motion.div
        className="absolute"
        style={{
          x: "-50%",
          y: "-50%",
          left: Math.cos((angle * Math.PI) / 180) * radius,
          top: Math.sin((angle * Math.PI) / 180) * radius,
        }}
        animate={{
          rotate: -360,
        }}
        transition={{
          duration: orbitDuration,
          repeat: Infinity,
          ease: "linear",
          delay,
        }}
      >
        <motion.div
          className="relative group cursor-pointer"
          whileHover={{ scale: 1.15 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: delay + 0.5, duration: 0.5 }}
        >
          {/* Glow effect */}
          <motion.div
            className="absolute -inset-2 rounded-full blur-lg opacity-0 group-hover:opacity-70 transition-opacity duration-300"
            style={{ backgroundColor: integration.color }}
          />
          
          {/* Icon container */}
          <div 
            className="relative w-14 h-14 rounded-xl flex items-center justify-center border border-white/10 backdrop-blur-sm"
            style={{
              background: `linear-gradient(135deg, ${integration.color}20 0%, ${integration.color}05 100%)`,
              boxShadow: `0 0 20px ${integration.color}30`,
            }}
          >
            <span 
              className="text-lg font-bold"
              style={{ color: integration.color === "#FFFFFF" ? "#fff" : integration.color }}
            >
              {integration.icon}
            </span>
          </div>
          
          {/* Label */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <span className="text-xs text-white/70 whitespace-nowrap">{integration.name}</span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export const IntegrationsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-32 overflow-hidden" ref={containerRef}>
      {/* Background effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(14,165,233,0.1) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            <span className="text-sm text-sky-400 font-medium">50+ Integrations</span>
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="text-white">Connect </span>
            <span className="text-sky-400">Everything</span>
          </h2>
          <p className="text-lg text-white/50 max-w-xl mx-auto">
            AskLena seamlessly integrates with your favorite tools, creating a unified voice-powered workflow.
          </p>
        </motion.div>

        {/* Orbital visualization */}
        <div className="relative h-[500px] flex items-center justify-center">
          {/* Orbit rings */}
          <motion.div
            className="absolute w-[300px] h-[300px] rounded-full border border-white/[0.05]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
          />
          <motion.div
            className="absolute w-[450px] h-[450px] rounded-full border border-white/[0.05]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          />

          {/* Connection lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <linearGradient id="connection-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0" />
                <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
              </linearGradient>
            </defs>
            {isVisible && [0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
              <motion.line
                key={angle}
                x1="50%"
                y1="50%"
                x2={`${50 + Math.cos((angle * Math.PI) / 180) * 35}%`}
                y2={`${50 + Math.sin((angle * Math.PI) / 180) * 35}%`}
                stroke="url(#connection-gradient)"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: i * 0.1 }}
              />
            ))}
          </svg>

          {/* Central AskLena hub */}
          <motion.div
            className="relative z-10"
            initial={{ opacity: 0, scale: 0 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, type: "spring" }}
          >
            {/* Pulsing rings */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute inset-0 rounded-full border border-sky-500/20"
                animate={{
                  scale: [1, 2],
                  opacity: [0.5, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  delay: i * 0.8,
                  ease: "easeOut",
                }}
              />
            ))}
            
            {/* Core */}
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center border border-sky-400/30">
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3) 0%, transparent 50%)",
                }}
              />
              <span className="text-2xl font-bold text-white">AL</span>
              <motion.div
                className="absolute -inset-4 rounded-full bg-sky-500/30 blur-xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
          </motion.div>

          {/* Inner orbit integrations */}
          {isVisible && integrations.slice(0, 5).map((integration, i) => (
            <IntegrationNode
              key={integration.name}
              integration={integration}
              angle={(360 / 5) * i - 90}
              radius={150}
              delay={i * 0.15}
              orbitDuration={60}
            />
          ))}

          {/* Outer orbit integrations */}
          {isVisible && integrations.slice(5).map((integration, i) => (
            <IntegrationNode
              key={integration.name}
              integration={integration}
              angle={(360 / 5) * i - 90 + 36}
              radius={225}
              delay={i * 0.15 + 0.5}
              orbitDuration={90}
            />
          ))}

          {/* Floating particles */}
          {isVisible && [...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-sky-400/60"
              style={{
                left: `${30 + Math.random() * 40}%`,
                top: `${30 + Math.random() * 40}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-6 mt-16 max-w-2xl mx-auto"
        >
          {[
            { value: "50+", label: "Integrations" },
            { value: "99.9%", label: "API Uptime" },
            { value: "<50ms", label: "Sync Speed" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-3xl font-bold text-sky-400 mb-1">{stat.value}</div>
              <div className="text-sm text-white/40">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default IntegrationsSection;
