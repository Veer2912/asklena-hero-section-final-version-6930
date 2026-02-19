import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState, useEffect, MouseEvent, ReactNode } from "react";

// ===== FLOATING PARTICLES BACKGROUND =====
export const FloatingParticles = ({ count = 20, color = "sky" }: { count?: number; color?: string }) => {
  const colorClass = color === "sky" ? "bg-sky-400" : `bg-${color}-400`;
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(count)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-1 h-1 rounded-full ${colorClass}`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: 0.3 + Math.random() * 0.4,
          }}
          animate={{
            y: [0, -30 - Math.random() * 20, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// ===== ANIMATED GRADIENT BLOBS =====
export const GradientBlobs = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(14,165,233,0.4) 0%, transparent 60%)",
          left: "-15%",
          top: "-20%",
        }}
        animate={{
          x: [0, 80, 0],
          y: [0, 60, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full opacity-15"
        style={{
          background: "radial-gradient(circle, rgba(14,165,233,0.3) 0%, transparent 60%)",
          right: "-10%",
          bottom: "10%",
        }}
        animate={{
          x: [0, -60, 0],
          y: [0, 80, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

// ===== 3D TILT CARD =====
interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export const Tilt3DCard = ({ children, className = "", glowColor = "sky" }: Tilt3DCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) / (rect.width / 2);
    const deltaY = (e.clientY - centerY) / (rect.height / 2);
    
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    rotateY.set(deltaX * 8);
    rotateX.set(-deltaY * 8);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`relative ${className}`}
      style={{
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Spotlight effect */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none z-10"
          style={{
            background: `radial-gradient(400px circle at ${mouseX.get()}px ${mouseY.get()}px, rgba(14,165,233,0.12), transparent 40%)`,
          }}
        />
      )}
      {children}
    </motion.div>
  );
};

// ===== ANIMATED DATA FLOW LINE =====
export const DataFlowLine = ({ 
  direction = "horizontal",
  className = ""
}: { 
  direction?: "horizontal" | "vertical";
  className?: string;
}) => {
  const isHorizontal = direction === "horizontal";
  
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className={`${isHorizontal ? "h-px w-full" : "w-px h-full"} bg-gradient-to-${isHorizontal ? "r" : "b"} from-transparent via-white/10 to-transparent`} />
      <motion.div
        className={`absolute ${isHorizontal ? "h-px w-32" : "w-px h-32"} bg-gradient-to-${isHorizontal ? "r" : "b"} from-transparent via-sky-500/80 to-transparent`}
        animate={isHorizontal ? { left: ["-128px", "100%"] } : { top: ["-128px", "100%"] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
};

// ===== PULSE RING INDICATOR =====
export const PulseRing = ({ 
  size = 60, 
  color = "sky",
  children 
}: { 
  size?: number; 
  color?: string;
  children?: ReactNode;
}) => {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className={`absolute inset-0 rounded-full border border-${color}-500/30`}
          animate={{
            scale: [1, 2, 2.5],
            opacity: [0.6, 0.3, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay: i * 0.8,
            ease: "easeOut",
          }}
        />
      ))}
      {children && (
        <div className="absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  );
};

// ===== ANIMATED COUNTER =====
export const AnimatedCounter = ({ 
  value, 
  suffix = "",
  duration = 2
}: { 
  value: number; 
  suffix?: string;
  duration?: number;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      let startTime: number | null = null;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
        setDisplayValue(Math.floor(progress * value));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, value, duration]);

  return (
    <span ref={ref}>
      {displayValue.toLocaleString()}{suffix}
    </span>
  );
};

// ===== STAGGERED REVEAL =====
export const StaggeredReveal = ({ 
  children, 
  delay = 0,
  staggerDelay = 0.1 
}: { 
  children: ReactNode[];
  delay?: number;
  staggerDelay?: number;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  return (
    <div ref={containerRef}>
      {children.map((child, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: delay + i * staggerDelay, duration: 0.5 }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
};

// ===== GLOWING BORDER CARD =====
export const GlowingCard = ({
  children,
  className = "",
  glowOnHover = true,
}: {
  children: ReactNode;
  className?: string;
  glowOnHover?: boolean;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className={`relative rounded-2xl ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={glowOnHover ? { scale: 1.02, y: -4 } : {}}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {/* Animated border glow */}
      {(glowOnHover && isHovered) && (
        <motion.div
          className="absolute -inset-px rounded-2xl"
          style={{
            background: "linear-gradient(90deg, rgba(14,165,233,0.5), rgba(14,165,233,0.2), rgba(14,165,233,0.5))",
            backgroundSize: "200% 100%",
          }}
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      )}
      <div className={`relative bg-black/90 rounded-2xl border ${isHovered ? "border-sky-500/50" : "border-white/10"} transition-colors duration-300`}>
        {children}
      </div>
    </motion.div>
  );
};

// ===== ORBITAL ANIMATION =====
export const OrbitalElement = ({
  children,
  radius = 100,
  duration = 20,
  delay = 0,
  reverse = false,
}: {
  children: ReactNode;
  radius?: number;
  duration?: number;
  delay?: number;
  reverse?: boolean;
}) => {
  return (
    <motion.div
      className="absolute"
      style={{
        left: "50%",
        top: "50%",
      }}
      animate={{
        rotate: reverse ? -360 : 360,
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "linear",
        delay,
      }}
    >
      <motion.div
        style={{
          x: "-50%",
          y: "-50%",
          position: "absolute",
          left: radius,
          top: 0,
        }}
        animate={{
          rotate: reverse ? 360 : -360,
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          delay,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

// ===== TYPING TEXT ANIMATION =====
export const TypingText = ({ 
  text, 
  speed = 50,
  delay = 0,
  className = ""
}: { 
  text: string; 
  speed?: number;
  delay?: number;
  className?: string;
}) => {
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayText(text.slice(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
          setTimeout(() => setShowCursor(false), 1000);
        }
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    
    return () => clearTimeout(timeout);
  }, [isInView, text, speed, delay]);

  return (
    <span ref={ref} className={className}>
      {displayText}
      {showCursor && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="text-sky-400"
        >
          |
        </motion.span>
      )}
    </span>
  );
};

// ===== ANIMATED GRID BACKGROUND =====
export const AnimatedGrid = ({ opacity = 0.4 }: { opacity?: number }) => {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: `
          linear-gradient(rgba(14, 165, 233, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(14, 165, 233, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
        opacity,
      }}
      animate={{
        backgroundPosition: ["0px 0px", "60px 60px"],
      }}
      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
    />
  );
};

// ===== SHIMMER BUTTON =====
export const ShimmerButton = ({
  children,
  className = "",
  primary = false,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  primary?: boolean;
  onClick?: () => void;
}) => {
  return (
    <motion.button
      className={`relative overflow-hidden ${className} ${
        primary
          ? "bg-sky-500 hover:bg-sky-400 text-white"
          : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
      } px-6 py-3 rounded-xl font-semibold transition-colors`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      <motion.div
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={{ x: ["-100%", "200%"] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
      />
      <span className="relative flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};
