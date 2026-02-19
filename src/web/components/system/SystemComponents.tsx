import { motion } from "framer-motion";
import { ReactNode } from "react";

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
  const variants = {
    default: "system-panel",
    floating: "system-panel",
    terminal: "bg-[#030308]/90 backdrop-blur-xl border border-white/[0.06] rounded-lg",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative ${variants[variant]} ${className}`}
    >
      {glow && (
        <div className="absolute -inset-px rounded-[inherit] bg-gradient-to-b from-blue-500/20 to-transparent blur-xl opacity-50 -z-10" />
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
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={interactive ? { y: -4, scale: 1.01 } : undefined}
      className={`neural-module p-6 ${className}`}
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
  const baseClasses = "relative inline-flex items-center justify-center gap-2 font-mono text-sm font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    default: "system-button",
    primary: "system-button system-button-primary",
    ghost: "px-4 py-2 text-white/60 hover:text-white hover:bg-white/[0.04] rounded-lg",
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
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
    online: "bg-emerald-500",
    processing: "bg-blue-500",
    offline: "bg-zinc-500",
    warning: "bg-amber-500",
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`relative w-2 h-2 rounded-full ${colors[status]} ${showPulse ? "status-pulse" : ""}`}>
        <span className={`absolute inset-0 rounded-full ${colors[status]} animate-ping opacity-40`} />
      </div>
      {label && (
        <span className="font-mono text-xs text-white/50 uppercase tracking-wider">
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
    down: "text-red-400",
    neutral: "text-white/50",
  };

  return (
    <div className={`font-mono ${className}`}>
      <div className="text-xs text-white/40 uppercase tracking-wider mb-1">{label}</div>
      <div className={`text-lg font-medium ${trend ? trendColors[trend] : "text-white"}`}>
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
    <Component className={`${animated ? "holo-text" : "text-glow-blue"} ${className}`}>
      {children}
    </Component>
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
        <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0066FF" stopOpacity="0" />
          <stop offset="50%" stopColor="#00D4FF" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.line
        x1={from.x}
        y1={from.y}
        x2={to.x}
        y2={to.y}
        stroke="url(#line-grad)"
        strokeWidth="1"
        strokeDasharray={animated ? "6 4" : "none"}
        className={animated ? "connection-line" : ""}
      />
    </svg>
  );
};

export default { SystemPanel, NeuralModule, SystemButton, StatusIndicator, DataNode, HolographicText };
