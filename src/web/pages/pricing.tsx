import { useState, useRef, useEffect, MouseEvent } from "react";
import { motion, useInView, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Check, ArrowRight, ChevronDown, Zap, Sparkles, Star, Crown } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { FloatingParticles, GradientBlobs, AnimatedGrid, ShimmerButton } from "../components/animated-elements";

const pricingPlans = [
  {
    name: "Starter",
    price: "$49",
    yearlyPrice: "$39",
    description: "Perfect for teams exploring voice AI capabilities.",
    icon: Zap,
    color: "#0EA5E9",
    features: [
      "1,000 voice minutes/month",
      "5 voice agents",
      "Basic analytics dashboard",
      "Email support",
      "Standard integrations",
      "Community access",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$199",
    yearlyPrice: "$159",
    description: "For growing businesses requiring advanced features.",
    icon: Star,
    color: "#8B5CF6",
    features: [
      "10,000 voice minutes/month",
      "Unlimited voice agents",
      "Advanced analytics & insights",
      "Priority support (24hr response)",
      "Custom integrations",
      "Team collaboration tools",
      "White-label options",
      "API access",
      "Custom voice training",
    ],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    yearlyPrice: "Custom",
    description: "Custom solutions for large-scale deployments.",
    icon: Crown,
    color: "#F59E0B",
    features: [
      "Unlimited voice minutes",
      "Dedicated infrastructure",
      "Custom AI model training",
      "24/7 support + dedicated CSM",
      "On-premise deployment option",
      "Advanced security & compliance",
      "Custom SLA agreements",
      "Professional services",
      "Volume discounts",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const faqs = [
  {
    question: "What happens when I exceed my voice minutes?",
    answer: "We'll notify you when you reach 80% of your monthly limit. You can either upgrade your plan or purchase additional minutes at $0.05/minute. We never cut off service unexpectedly.",
  },
  {
    question: "Can I switch plans at any time?",
    answer: "Yes! You can upgrade or downgrade your plan at any time. Upgrades take effect immediately, while downgrades apply at the start of your next billing cycle.",
  },
  {
    question: "What's included in the free trial?",
    answer: "Our 14-day free trial includes full access to all Pro features. No credit card required to start. You can test all capabilities before committing.",
  },
  {
    question: "Do you offer discounts for startups?",
    answer: "Yes! We offer special pricing for qualified startups, nonprofits, and educational institutions. Contact our sales team to learn more.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, ACH transfers, and wire transfers for Enterprise plans. All payments are processed securely through Stripe.",
  },
  {
    question: "Is there a long-term contract required?",
    answer: "No. All plans are billed monthly or annually with no long-term commitment. Enterprise plans may include custom contract terms.",
  },
];

// 3D Pricing Card Component
const PricingCard = ({
  plan,
  index,
  isYearly,
}: {
  plan: typeof pricingPlans[0];
  index: number;
  isYearly: boolean;
}) => {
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
    rotateY.set(deltaX * 12);
    rotateX.set(-deltaY * 12);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  const PlanIcon = plan.icon;

  return (
    <motion.div
      ref={cardRef}
      className="relative"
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
            background: `radial-gradient(400px circle at ${mouseX.get()}px ${mouseY.get()}px, ${plan.color}20, transparent 40%)`,
          }}
        />
      )}

      {/* Popular card particles */}
      {plan.popular && isHovered && (
        <>
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full"
              style={{
                backgroundColor: plan.color,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-20, -60],
                opacity: [0, 1, 0],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </>
      )}

      {/* Card */}
      <div
        className={`relative rounded-2xl border p-7 transition-all duration-300 ${
          plan.popular
            ? "bg-gradient-to-b from-violet-500/[0.08] to-transparent border-violet-500/40"
            : "bg-white/[0.02] border-white/10 hover:border-white/20"
        }`}
      >
        {/* Popular badge and effects */}
        {plan.popular && (
          <>
            {/* Animated top glow line */}
            <motion.div
              className="absolute -top-px left-0 right-0 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${plan.color}, transparent)`,
              }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Badge */}
            <motion.div
              className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-white text-xs font-semibold uppercase tracking-wider"
              style={{ backgroundColor: plan.color }}
              animate={{
                boxShadow: [
                  `0 0 20px ${plan.color}40`,
                  `0 0 40px ${plan.color}60`,
                  `0 0 20px ${plan.color}40`,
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
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <motion.div
                className="w-10 h-10 rounded-xl flex items-center justify-center border"
                style={{
                  backgroundColor: `${plan.color}15`,
                  borderColor: `${plan.color}30`,
                }}
                animate={isHovered ? {
                  scale: [1, 1.1, 1],
                  boxShadow: [`0 0 0px ${plan.color}00`, `0 0 20px ${plan.color}40`, `0 0 0px ${plan.color}00`],
                } : {}}
                transition={{ duration: 1.5, repeat: isHovered ? Infinity : 0 }}
              >
                <PlanIcon className="w-5 h-5" style={{ color: plan.color }} />
              </motion.div>
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
            </div>
          </div>
          <p className="text-sm text-white/50">{plan.description}</p>
        </div>

        {/* Price */}
        <div className="mb-8">
          <div className="flex items-baseline gap-1">
            <motion.span
              className="text-4xl font-bold text-white"
              key={isYearly ? plan.yearlyPrice : plan.price}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {plan.price === "Custom" ? "Custom" : isYearly ? plan.yearlyPrice : plan.price}
            </motion.span>
            {plan.price !== "Custom" && (
              <span className="text-sm text-white/40">/month</span>
            )}
          </div>
          {plan.price !== "Custom" && isYearly && (
            <motion.p
              className="text-xs text-white/30 mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Billed annually • Save 20%
            </motion.p>
          )}
        </div>

        {/* Features */}
        <ul className="space-y-4 mb-8">
          {plan.features.map((feature, j) => (
            <motion.li
              key={feature}
              className="flex items-start gap-3"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + j * 0.05 }}
            >
              <motion.div
                className="w-5 h-5 rounded-lg bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5"
                whileHover={{ scale: 1.2, backgroundColor: "rgba(16,185,129,0.4)" }}
              >
                <Check className="w-3 h-3 text-emerald-400" />
              </motion.div>
              <span className="text-sm text-white/60">{feature}</span>
            </motion.li>
          ))}
        </ul>

        {/* CTA */}
        <Link href={plan.name === "Enterprise" ? "/contact" : "/signup"}>
          <motion.button
            className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 relative overflow-hidden ${
              plan.popular
                ? "text-white"
                : "bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20"
            }`}
            style={plan.popular ? { backgroundColor: plan.color } : {}}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Shine effect */}
            <motion.div
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            />
            <span className="relative">{plan.cta}</span>
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
};

// Animated FAQ Accordion
const FAQAccordion = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {faqs.map((faq, i) => {
        const isOpen = openFaq === i;

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative"
          >
            <motion.button
              onClick={() => setOpenFaq(isOpen ? null : i)}
              className={`w-full text-left p-6 rounded-xl border transition-all duration-300 ${
                isOpen
                  ? "bg-sky-500/[0.08] border-sky-500/40"
                  : "bg-white/[0.02] border-white/10 hover:border-white/20"
              }`}
              whileHover={{ scale: 1.01 }}
            >
              {/* Top glow line when open */}
              {isOpen && (
                <motion.div
                  className="absolute -top-px left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-sky-500 to-transparent"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}

              <div className="flex items-center justify-between">
                <span className={`font-semibold transition-colors ${isOpen ? "text-sky-400" : "text-white"}`}>
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`transition-colors ${isOpen ? "text-sky-400" : "text-white/40"}`}
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>
              </div>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pt-4 text-white/50 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>
        );
      })}
    </div>
  );
};

// Feature Comparison Table
const FeatureComparisonTable = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  const features = [
    { feature: "Voice Minutes", starter: "1,000", pro: "10,000", enterprise: "Unlimited" },
    { feature: "Voice Agents", starter: "5", pro: "Unlimited", enterprise: "Unlimited" },
    { feature: "Analytics", starter: "Basic", pro: "Advanced", enterprise: "Custom" },
    { feature: "Support", starter: "Email", pro: "Priority", enterprise: "24/7 + CSM" },
    { feature: "API Access", starter: false, pro: true, enterprise: true },
    { feature: "Custom Training", starter: false, pro: true, enterprise: true },
    { feature: "White Label", starter: false, pro: true, enterprise: true },
    { feature: "On-Premise", starter: false, pro: false, enterprise: true },
  ];

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      className="relative rounded-2xl bg-white/[0.02] border border-white/[0.08] overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.06]">
              <th className="text-left p-6 text-xs text-white/40 uppercase tracking-wider">Feature</th>
              <th className="text-center p-6 text-sm text-white/50">Starter</th>
              <th className="text-center p-6 font-semibold text-violet-400 bg-violet-500/5">Pro</th>
              <th className="text-center p-6 text-sm text-white/50">Enterprise</th>
            </tr>
          </thead>
          <tbody>
            {features.map((row, i) => (
              <motion.tr
                key={row.feature}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.05 }}
                onMouseEnter={() => setHoveredRow(i)}
                onMouseLeave={() => setHoveredRow(null)}
                className={`${i !== features.length - 1 ? "border-b border-white/[0.04]" : ""} ${
                  hoveredRow === i ? "bg-white/[0.02]" : ""
                } transition-colors`}
              >
                <td className="p-6 text-white/60 text-sm">{row.feature}</td>
                {(["starter", "pro", "enterprise"] as const).map((tier) => (
                  <td key={tier} className={`p-6 text-center ${tier === "pro" ? "bg-violet-500/5" : ""}`}>
                    {typeof row[tier] === "boolean" ? (
                      row[tier] ? (
                        <motion.div
                          className="w-6 h-6 rounded-lg bg-emerald-500/15 flex items-center justify-center mx-auto"
                          animate={hoveredRow === i ? { scale: [1, 1.2, 1] } : {}}
                          transition={{ duration: 0.5 }}
                        >
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        </motion.div>
                      ) : (
                        <span className="text-white/20">—</span>
                      )
                    ) : (
                      <span className={`text-sm ${tier === "pro" ? "text-white font-medium" : "text-white/50"}`}>
                        {row[tier]}
                      </span>
                    )}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated backgrounds */}
      <div className="fixed inset-0 pointer-events-none">
        <AnimatedGrid opacity={0.4} />
        <GradientBlobs />
        <div className="absolute inset-0 bg-radial-top" />
        <div className="absolute inset-0 bg-vignette" />
      </div>
      <div className="noise-overlay" />

      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16">
        <FloatingParticles count={25} />

        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-4 h-4 text-sky-400" />
              </motion.div>
              <span className="text-sm text-white/50">pricing</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8"
            >
              <span className="text-white">Simple,</span>
              <br />
              <motion.span
                className="text-sky-400 inline-block"
                animate={{
                  textShadow: [
                    "0 0 20px rgba(14,165,233,0.3)",
                    "0 0 40px rgba(14,165,233,0.5)",
                    "0 0 20px rgba(14,165,233,0.3)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Transparent Pricing
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/50 leading-relaxed mb-14 max-w-2xl mx-auto"
            >
              Start free and scale as you grow. No hidden fees. Cancel anytime.
            </motion.p>

            {/* Billing Toggle with animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center justify-center gap-4 mb-6"
            >
              <span className={`text-sm font-medium transition-colors ${!isYearly ? "text-white" : "text-white/40"}`}>
                Monthly
              </span>
              <motion.button
                onClick={() => setIsYearly(!isYearly)}
                className="relative w-16 h-8 rounded-full bg-white/[0.06] border border-white/[0.1] transition-colors hover:border-sky-500/30"
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute top-1 w-6 h-6 rounded-full bg-sky-500"
                  animate={{ left: isYearly ? "calc(100% - 28px)" : "4px" }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  style={{ boxShadow: "0 0 10px rgba(14,165,233,0.5)" }}
                />
              </motion.button>
              <span className={`text-sm font-medium transition-colors ${isYearly ? "text-white" : "text-white/40"}`}>
                Yearly
              </span>
              <AnimatePresence>
                {isYearly && (
                  <motion.span
                    initial={{ opacity: 0, x: -10, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -10, scale: 0.9 }}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500/15 text-xs text-emerald-400 font-medium"
                  >
                    Save 20%
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="relative py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
            {pricingPlans.map((plan, i) => (
              <PricingCard key={plan.name} plan={plan} index={i} isYearly={isYearly} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-14"
          >
            <p className="text-sm text-white/30">
              14-day free trial • No credit card required • Cancel anytime
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="relative py-24 border-t border-white/[0.05]">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
              Feature Matrix
            </span>
            <h2 className="text-3xl font-bold text-white">Compare Plans</h2>
          </motion.div>

          <FeatureComparisonTable />
        </div>
      </section>

      {/* FAQs */}
      <section className="relative py-24">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
              FAQ
            </span>
            <h2 className="text-3xl font-bold text-white">Questions & Answers</h2>
          </motion.div>

          <FAQAccordion />
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32">
        <GradientBlobs />

        <div className="max-w-3xl mx-auto px-6 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 mb-8"
              animate={{
                boxShadow: [
                  "0 0 0px rgba(14,165,233,0)",
                  "0 0 30px rgba(14,165,233,0.3)",
                  "0 0 0px rgba(14,165,233,0)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Zap className="w-4 h-4 text-sky-400" />
              <span className="text-sm text-sky-400 font-medium">Start today</span>
            </motion.div>

            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
              Ready to Transform Your Voice Experience?
            </h2>
            <p className="text-lg text-white/50 mb-10 max-w-xl mx-auto">
              Join thousands of companies already using AskLena. Start your free trial today.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/signup">
                <ShimmerButton primary className="text-base px-8 py-4">
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-4 h-4" />
                </ShimmerButton>
              </Link>
              <Link href="/contact">
                <ShimmerButton className="text-base px-8 py-4">
                  <span>Talk to Sales</span>
                </ShimmerButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Pricing;
