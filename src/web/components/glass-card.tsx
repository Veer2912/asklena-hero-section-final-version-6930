import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: "blue" | "violet" | "cyan" | "none";
  delay?: number;
}

export const GlassCard = ({
  children,
  className = "",
  hover = true,
  glow = "none",
  delay = 0,
}: GlassCardProps) => {
  const glowClasses = {
    blue: "hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]",
    violet: "hover:shadow-[0_0_40px_rgba(139,92,246,0.15)]",
    cyan: "hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]",
    none: "",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      className={`
        relative rounded-2xl p-6
        bg-gradient-to-br from-white/[0.05] to-white/[0.02]
        backdrop-blur-xl
        border border-white/[0.08]
        shadow-[0_8px_32px_rgba(0,0,0,0.4)]
        transition-shadow duration-500
        ${glowClasses[glow]}
        ${className}
      `}
    >
      {/* Internal highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-t-2xl" />
      {children}
    </motion.div>
  );
};

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
  accentColor?: "blue" | "violet" | "cyan";
}

export const FeatureCard = ({
  icon: Icon,
  title,
  description,
  delay = 0,
  accentColor = "blue",
}: FeatureCardProps) => {
  const accentClasses = {
    blue: "from-blue-500/20 to-blue-600/10 group-hover:from-blue-500/30 group-hover:to-blue-600/20",
    violet: "from-violet-500/20 to-violet-600/10 group-hover:from-violet-500/30 group-hover:to-violet-600/20",
    cyan: "from-cyan-500/20 to-cyan-600/10 group-hover:from-cyan-500/30 group-hover:to-cyan-600/20",
  };

  const iconClasses = {
    blue: "text-blue-400 group-hover:text-blue-300",
    violet: "text-violet-400 group-hover:text-violet-300",
    cyan: "text-cyan-400 group-hover:text-cyan-300",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -6 }}
      className="group relative rounded-2xl p-8 glass-card cursor-pointer"
    >
      {/* Gradient background */}
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${accentClasses[accentColor]} transition-all duration-500 opacity-0 group-hover:opacity-100`}
      />
      
      {/* Icon container */}
      <div className="relative mb-5">
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${accentClasses[accentColor]} flex items-center justify-center`}>
          <Icon className={`w-7 h-7 ${iconClasses[accentColor]} transition-colors duration-300`} />
        </div>
      </div>

      {/* Content */}
      <div className="relative">
        <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-white transition-colors">
          {title}
        </h3>
        <p className="text-white/60 leading-relaxed group-hover:text-white/70 transition-colors">
          {description}
        </p>
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/[0.02] to-transparent rounded-tr-2xl pointer-events-none" />
    </motion.div>
  );
};

interface PricingCardProps {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  popular?: boolean;
  cta: string;
  delay?: number;
}

export const PricingCard = ({
  name,
  price,
  period = "/month",
  description,
  features,
  popular = false,
  cta,
  delay = 0,
}: PricingCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8 }}
      className={`
        relative rounded-2xl p-8
        ${popular ? "glass-strong" : "glass-card"}
        ${popular ? "border-blue-500/30" : ""}
      `}
    >
      {/* Popular badge */}
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <div className="px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-medium">
            Most Popular
          </div>
        </div>
      )}

      {/* Glow effect for popular */}
      {popular && (
        <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-blue-500/20 to-violet-500/20 blur-xl opacity-50 -z-10" />
      )}

      {/* Header */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-white mb-2">{name}</h3>
        <p className="text-white/50 text-sm">{description}</p>
      </div>

      {/* Price */}
      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          <span className="text-5xl font-bold text-white">{price}</span>
          {price !== "Custom" && (
            <span className="text-white/50 text-lg">{period}</span>
          )}
        </div>
      </div>

      {/* Features */}
      <ul className="space-y-4 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg
                className="w-3 h-3 text-blue-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span className="text-white/70 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`
          w-full py-3.5 rounded-xl font-semibold transition-all
          ${
            popular
              ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
              : "bg-white/[0.06] text-white border border-white/[0.1] hover:bg-white/[0.1] hover:border-white/[0.15]"
          }
        `}
      >
        {cta}
      </motion.button>
    </motion.div>
  );
};

export default GlassCard;
