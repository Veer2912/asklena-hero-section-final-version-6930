import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState, MouseEvent } from "react";
import { Check } from "lucide-react";
import { Link } from "wouter";

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  popular: boolean;
}

interface Props {
  plans: PricingPlan[];
}

const PricingCard = ({ plan, index }: { plan: PricingPlan; index: number }) => {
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
    rotateY.set(deltaX * 10);
    rotateX.set(-deltaY * 10);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative perspective-1000"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
      }}
    >
      {/* Spotlight effect */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: `radial-gradient(400px circle at ${mouseX.get()}px ${mouseY.get()}px, rgba(14,165,233,0.15), transparent 40%)`,
          }}
        />
      )}

      {/* Popular card particles */}
      {plan.popular && isHovered && (
        <>
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-sky-400"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-20, -60],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.15,
              }}
            />
          ))}
        </>
      )}

      {/* Card */}
      <div
        className={`relative rounded-2xl border p-7 transition-all duration-300 ${
          plan.popular
            ? "bg-sky-500/[0.08] border-sky-500/40"
            : "bg-white/[0.02] border-white/10 hover:border-white/20"
        }`}
      >
        {/* Popular badge */}
        {plan.popular && (
          <>
            {/* Top glow line */}
            <motion.div
              className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500 to-transparent"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Badge */}
            <motion.div
              className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-sky-500 text-white text-xs font-semibold uppercase tracking-wider"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(14,165,233,0.4)",
                  "0 0 40px rgba(14,165,233,0.6)",
                  "0 0 20px rgba(14,165,233,0.4)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Most Popular
            </motion.div>
          </>
        )}

        {/* Header */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold text-white">{plan.price}</span>
            {plan.period && (
              <span className="text-sm text-white/40">{plan.period}</span>
            )}
          </div>
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-8">
          {plan.features.map((feature, i) => (
            <motion.li
              key={feature}
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + i * 0.05 }}
            >
              <div className="w-5 h-5 rounded-lg bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-emerald-400" />
              </div>
              <span className="text-sm text-white/60">{feature}</span>
            </motion.li>
          ))}
        </ul>

        {/* CTA */}
        <Link href={plan.price === "Custom" ? "/contact" : "/signup"}>
          <motion.button
            className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
              plan.popular
                ? "bg-sky-500 text-white hover:bg-sky-400"
                : "bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20"
            }`}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
};

export const Pricing3DCards = ({ plans }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  return (
    <div ref={containerRef} className="relative">
      {/* Background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-sky-500/5 blur-3xl" />
      </motion.div>

      {/* Cards grid */}
      <div className="relative grid md:grid-cols-3 gap-6 lg:gap-8">
        {plans.map((plan, i) => (
          <PricingCard key={plan.name} plan={plan} index={i} />
        ))}
      </div>
    </div>
  );
};

export default Pricing3DCards;
