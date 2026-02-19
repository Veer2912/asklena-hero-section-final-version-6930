import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ReactNode, useRef, useState } from "react";

interface SystemPanelProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "floating" | "terminal";
  glow?: boolean;
  delay?: number;
}

export const SystemPanel = ({
  children,
  className = "",
  variant = "default",
  glow = false,
  delay = 0,
}: SystemPanelProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const variants = {
    default: "system-panel",
    floating: "system-panel",
    terminal: "bg-[#0C0C0E]/95 backdrop-blur-2xl border border-white/[0.08] rounded-xl",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative ${variants[variant]} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Aurora glow effect */}
      {glow && (
        <motion.div 
          className="absolute -inset-px rounded-[inherit] bg-gradient-to-b from-cyan-500/20 via-violet-500/10 to-rose-500/5 blur-xl -z-10"
          animate={{
            opacity: isHovered ? 0.7 : 0.4,
          }}
          transition={{ duration: 0.4 }}
        />
      )}
      {children}
    </motion.div>
  );
};

interface NeuralModuleProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  interactive?: boolean;
}

export const NeuralModule = ({
  children,
  className = "",
  delay = 0,
  interactive = true,
}: NeuralModuleProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={interactive ? { y: -6, scale: 1.01 } : undefined}
      className={`neural-module p-6 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </motion.div>
  );
};

interface SystemButtonProps {
  children: ReactNode;
  variant?: "default" | "primary" | "ghost";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

export const SystemButton = ({
  children,
  variant = "default",
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: SystemButtonProps) => {
  const baseClasses = "relative inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    default: "system-button",
    primary: "system-button system-button-primary",
    ghost: "px-4 py-2 text-white/60 hover:text-white hover:bg-white/[0.05] rounded-lg",
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      whileHover={disabled ? undefined : { scale: 1.03 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
};

interface StatusIndicatorProps {
  status: "online" | "processing" | "offline" | "warning";
  label?: string;
  showPulse?: boolean;
}

export const StatusIndicator = ({
  status,
  label,
  showPulse = true,
}: StatusIndicatorProps) => {
  const colors = {
    online: "bg-emerald-400",
    processing: "bg-cyan-400",
    offline: "bg-zinc-500",
    warning: "bg-amber-400",
  };

  const glowColors = {
    online: "rgba(52, 211, 153, 0.5)",
    processing: "rgba(0, 229, 255, 0.5)",
    offline: "rgba(113, 113, 122, 0.3)",
    warning: "rgba(251, 191, 36, 0.5)",
  };

  return (
    <div className="flex items-center gap-2.5">
      <div className="relative">
        <motion.div 
          className={`w-2 h-2 rounded-full ${colors[status]}`}
          animate={showPulse ? {
            boxShadow: [
              `0 0 0 0 ${glowColors[status]}`,
              `0 0 0 8px transparent`,
            ],
          } : undefined}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            boxShadow: `0 0 8px ${glowColors[status]}`,
          }}
        />
      </div>
      {label && (
        <span className="text-xs text-white/50 tracking-wide">
          {label}
        </span>
      )}
    </div>
  );
};

interface DataNodeProps {
  label: string;
  value: string;
  trend?: "up" | "down" | "neutral";
  className?: string;
}

export const DataNode = ({ label, value, trend, className = "" }: DataNodeProps) => {
  const trendColors = {
    up: "text-emerald-400",
    down: "text-rose-400",
    neutral: "text-white/60",
  };

  return (
    <div className={`${className}`}>
      <div className="text-xs text-white/40 uppercase tracking-wider mb-1 font-medium">{label}</div>
      <div className={`text-lg font-semibold ${trend ? trendColors[trend] : "text-white"}`}>
        {value}
      </div>
    </div>
  );
};

interface HolographicTextProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "span" | "p";
  className?: string;
  animated?: boolean;
}

export const HolographicText = ({
  children,
  as: Component = "span",
  className = "",
  animated = true,
}: HolographicTextProps) => {
  return (
    <Component className={`${animated ? "holo-text" : "text-glow-cyan"} ${className}`}>
      {children}
    </Component>
  );
};

// Floating data crystal component
interface FloatingCrystalProps {
  color?: "cyan" | "violet" | "rose" | "amber";
  size?: "sm" | "md" | "lg";
  delay?: number;
}

export const FloatingCrystal = ({
  color = "cyan",
  size = "md",
  delay = 0,
}: FloatingCrystalProps) => {
  const colors = {
    cyan: "#00E5FF",
    violet: "#A78BFA",
    rose: "#F472B6",
    amber: "#FBBF24",
  };

  const sizes = {
    sm: { w: 10, h: 16 },
    md: { w: 14, h: 22 },
    lg: { w: 18, h: 28 },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0.4, 0.9, 0.4],
        y: [0, -10, 0],
        rotateY: [0, 360],
      }}
      transition={{
        opacity: { duration: 4, repeat: Infinity, delay },
        y: { duration: 5, repeat: Infinity, delay },
        rotateY: { duration: 15, repeat: Infinity, ease: "linear", delay },
      }}
      style={{
        width: sizes[size].w,
        height: sizes[size].h,
      }}
    >
      <div
        className="w-full h-full"
        style={{
          background: `linear-gradient(135deg, ${colors[color]}80, ${colors[color]}30)`,
          clipPath: "polygon(50% 0%, 100% 30%, 100% 70%, 50% 100%, 0% 70%, 0% 30%)",
          boxShadow: `0 0 15px ${colors[color]}50`,
        }}
      />
    </motion.div>
  );
};

// Pulse ring indicator
interface PulseRingProps {
  color?: "cyan" | "violet" | "rose" | "emerald";
  size?: number;
}

export const PulseRing = ({ color = "cyan", size = 80 }: PulseRingProps) => {
  const colors = {
    cyan: "rgba(0, 229, 255, 0.3)",
    violet: "rgba(167, 139, 250, 0.3)",
    rose: "rgba(244, 114, 182, 0.3)",
    emerald: "rgba(52, 211, 153, 0.3)",
  };

  return (
    <div className="relative" style={{ width: size, height: size }}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-full"
          style={{
            border: `1px solid ${colors[color]}`,
          }}
          animate={{
            scale: [1, 2],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.6,
            ease: "easeOut",
          }}
        />
      ))}
      <div
        className="absolute inset-0 rounded-full"
        style={{ background: colors[color].replace("0.3", "0.15") }}
      />
    </div>
  );
};

// Connection line between modules
export const ConnectionLine = ({
  from,
  to,
  animated = true,
}: {
  from: { x: string; y: string };
  to: { x: string; y: string };
  animated?: boolean;
}) => {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
      <defs>
        <linearGradient id="aurora-line" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00E5FF" stopOpacity="0" />
          <stop offset="30%" stopColor="#00E5FF" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#A78BFA" stopOpacity="0.5" />
          <stop offset="70%" stopColor="#F472B6" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#F472B6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.line
        x1={from.x}
        y1={from.y}
        x2={to.x}
        y2={to.y}
        stroke="url(#aurora-line)"
        strokeWidth="1.5"
        strokeDasharray={animated ? "6 4" : "none"}
        animate={animated ? {
          strokeDashoffset: [0, -20],
        } : undefined}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  );
};

// Magnetic hover wrapper
interface MagneticHoverProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export const MagneticHover = ({
  children,
  className = "",
  strength = 0.3,
}: MagneticHoverProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
};

// Aurora gradient text
export const AuroraText = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <span
      className={`bg-gradient-to-r from-cyan-400 via-violet-400 to-rose-400 bg-clip-text text-transparent ${className}`}
      style={{
        backgroundSize: "200% auto",
        animation: "aurora-flow 8s ease infinite",
      }}
    >
      {children}
    </span>
  );
};

export default { 
  SystemPanel, 
  NeuralModule, 
  SystemButton, 
  StatusIndicator, 
  DataNode, 
  HolographicText,
  FloatingCrystal,
  PulseRing,
  ConnectionLine,
  MagneticHover,
  AuroraText,
};
