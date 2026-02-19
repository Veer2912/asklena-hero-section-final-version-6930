// Re-export from new system components for backward compatibility
export { 
  SystemPanel as GlassCard,
  NeuralModule as FeatureCard,
} from "./system/SystemComponents";

// Pricing card component
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SystemButton } from "./system/SystemComponents";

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
      className={`relative neural-module p-8 ${
        popular ? "border-blue-500/30 bg-blue-500/[0.02]" : ""
      }`}
    >
      {popular && (
        <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
      )}

      <div className="flex items-center justify-between mb-6">
        <span className="font-mono text-xs text-white/30">TIER</span>
        {popular && (
          <span className="px-2 py-1 rounded bg-blue-500/20 font-mono text-xs text-blue-400">
            RECOMMENDED
          </span>
        )}
      </div>

      <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
      <p className="text-sm text-white/50 mb-6">{description}</p>

      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold text-white">{price}</span>
          {price !== "Custom" && (
            <span className="font-mono text-sm text-white/40">{period}</span>
          )}
        </div>
      </div>

      <ul className="space-y-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <div className="w-4 h-4 rounded bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check className="w-2.5 h-2.5 text-cyan-400" />
            </div>
            <span className="text-sm text-white/60">{feature}</span>
          </li>
        ))}
      </ul>

      <SystemButton
        variant={popular ? "primary" : "default"}
        className="w-full justify-center"
      >
        {cta}
      </SystemButton>
    </motion.div>
  );
};

export default { GlassCard: undefined, FeatureCard: undefined, PricingCard };
