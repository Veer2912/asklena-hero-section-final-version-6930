import { motion, useMotionValue, useSpring } from "framer-motion";
import { ReactNode, useRef, useState } from "react";

interface SystemPanelProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  delay?: number;
}

export const SystemPanel = ({
  children,
  className = "",
  glow = false,
  delay = 0,
}: SystemPanelProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative system-panel ${className}`}
    >
      {glow && (
        <div className="absolute -inset-px rounded-[inherit] bg-gradient-to-b from-indigo-500/20 via-indigo-500/5 to-transparent blur-xl -z-10 opacity-50" />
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
      whileHover={interactive ? { y: -4 } : undefined}
      className={`neural-module ${className}`}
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
    online: "bg-emerald-400",
    processing: "bg-indigo-400",
    offline: "bg-zinc-500",
    warning: "bg-amber-400",
  };

  const glowColors = {
    online: "rgba(52, 211, 153, 0.5)",
    processing: "rgba(99, 102, 241, 0.5)",
    offline: "rgba(113, 113, 122, 0.3)",
    warning: "rgba(251, 191, 36, 0.5)",
  };

  return (
    <div className="flex items-center gap-2.5">
      <div className="relative flex-shrink-0">
        <motion.div 
          className={`w-2 h-2 rounded-full ${colors[status]}`}
          animate={showPulse ? {
            boxShadow: [
              `0 0 0 0 ${glowColors[status]}`,
              `0 0 0 6px transparent`,
            ],
          } : undefined}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            boxShadow: `0 0 6px ${glowColors[status]}`,
          }}
        />
      </div>
      {label && (
        <span className="text-xs text-white/50 tracking-wide truncate">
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
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <span className="text-xs text-white/40 uppercase tracking-wider font-medium">{label}</span>
      <span className={`text-lg font-semibold ${trend === "up" ? "text-emerald-400" : trend === "down" ? "text-rose-400" : "text-indigo-400"}`}>
        {value}
      </span>
    </div>
  );
};

interface HolographicTextProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "span" | "p";
  className?: string;
}

export const HolographicText = ({
  children,
  as: Component = "span",
  className = "",
}: HolographicTextProps) => {
  return (
    <Component className={`text-indigo-400 ${className}`}>
      {children}
    </Component>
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
    <span className={`text-indigo-400 ${className}`}>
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
  MagneticHover,
  AuroraText,
};
