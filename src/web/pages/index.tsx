import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Link } from "wouter";
import { useRef } from "react";
import {
  Mic,
  Brain,
  Zap,
  Shield,
  Globe,
  BarChart3,
  ChevronRight,
  ArrowRight,
  Check,
  Sparkles,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { HeroOrb } from "../components/hero-orb";
import { IntegrationsSection } from "../components/integrations-section";

const systemMetrics = [
  { label: "Accuracy", value: "99.7%" },
  { label: "Latency", value: "<23ms" },
  { label: "Uptime", value: "99.99%" },
];

const features = [
  {
    icon: Mic,
    title: "Voice Recognition",
    description: "Industry-leading ASR with 99.7% accuracy across 100+ languages and dialects.",
    stats: [
      { label: "Accuracy", value: "99.7%" },
      { label: "Languages", value: "127" },
    ],
  },
  {
    icon: Brain,
    title: "Neural Processing",
    description: "Advanced AI that understands context, intent, and nuance in real-time.",
    stats: [
      { label: "Model", value: "GPT-5" },
      { label: "Speed", value: "23ms" },
    ],
  },
  {
    icon: Zap,
    title: "Edge Computing",
    description: "Sub-100ms latency with global edge deployment for instant response.",
    stats: [
      { label: "Nodes", value: "200+" },
      { label: "Latency", value: "<100ms" },
    ],
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 Type II certified with end-to-end encryption for all data.",
    stats: [
      { label: "Cert", value: "SOC 2" },
      { label: "Encryption", value: "AES-256" },
    ],
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "200+ edge locations worldwide for consistent, reliable performance.",
    stats: [
      { label: "Regions", value: "200+" },
      { label: "Uptime", value: "99.99%" },
    ],
  },
  {
    icon: BarChart3,
    title: "Analytics Engine",
    description: "Deep insights into conversation patterns and user behavior analytics.",
    stats: [
      { label: "Real-time", value: "Yes" },
      { label: "Retention", value: "90d" },
    ],
  },
];

const trustedLogos = ["Stripe", "Notion", "Linear", "Vercel", "Supabase", "Railway"];

const pricingPlans = [
  {
    name: "Starter",
    price: "$49",
    period: "/month",
    features: ["1,000 minutes/mo", "5 agents", "Basic analytics", "Email support"],
    popular: false,
  },
  {
    name: "Pro",
    price: "$199",
    period: "/month",
    features: ["10,000 minutes/mo", "Unlimited agents", "Advanced analytics", "Priority support", "Custom training"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: ["Unlimited minutes", "Dedicated infra", "Custom AI models", "24/7 support", "On-premise option"],
    popular: false,
  },
];

const processSteps = [
  { num: "01", title: "Connect", desc: "Link your systems via our REST API or pre-built connectors" },
  { num: "02", title: "Configure", desc: "Train your voice agents on your specific domain and use cases" },
  { num: "03", title: "Deploy", desc: "Launch across all channels with a single command" },
  { num: "04", title: "Optimize", desc: "Continuous learning and improvement from real interactions" },
];

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

function Index() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Animated grid */}
        <motion.div 
          className="absolute inset-0 system-grid opacity-40"
          animate={{
            backgroundPosition: ["0px 0px", "80px 80px"],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Floating gradient blobs */}
        <motion.div
          className="absolute w-[800px] h-[800px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(14,165,233,0.3) 0%, transparent 60%)",
            left: "-20%",
            top: "-20%",
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, rgba(14,165,233,0.4) 0%, transparent 60%)",
            right: "-10%",
            bottom: "20%",
          }}
          animate={{
            x: [0, -80, 0],
            y: [0, 80, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <div className="absolute inset-0 bg-radial-top" />
        <div className="absolute inset-0 bg-vignette" />
      </div>
      <div className="noise-overlay" />

      <Navbar />

      {/* ============ HERO SECTION ============ */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="relative z-10"
            >
              {/* Status badge */}
              <motion.div variants={fadeInUp} className="mb-8">
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.08]">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm text-white/50">System Online</span>
                  <ChevronRight className="w-3 h-3 text-white/30" />
                  <span className="text-sm text-sky-400">Ready</span>
                </div>
              </motion.div>

              {/* Main headline */}
              <motion.h1
                variants={fadeInUp}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8"
              >
                <span className="text-white">The Operating</span>
                <br />
                <span className="text-white">System for</span>
                <br />
                <span className="text-sky-400">Voice Intelligence</span>
              </motion.h1>

              {/* Description */}
              <motion.p
                variants={fadeInUp}
                className="text-lg text-white/50 leading-relaxed mb-10 max-w-lg"
              >
                Deploy intelligent voice agents that understand, respond, and learn. 
                Enterprise-grade AI at the speed of thought.
              </motion.p>

              {/* CTAs */}
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 mb-14">
                <Link href="/signup">
                  <motion.button
                    className="system-button system-button-primary text-base px-8 py-4"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
                <Link href="/product">
                  <motion.button
                    className="system-button text-base px-8 py-4"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>View Documentation</span>
                  </motion.button>
                </Link>
              </motion.div>

              {/* Stats row - FIXED LAYOUT */}
              <motion.div
                variants={fadeInUp}
                className="grid grid-cols-3 gap-4 max-w-md"
              >
                {systemMetrics.map((metric) => (
                  <div key={metric.label} className="stat-card">
                    <span className="stat-value">{metric.value}</span>
                    <span className="stat-label">{metric.label}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: Orb Visualization */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative lg:h-[600px] flex items-center justify-center"
            >
              <HeroOrb />
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-white/30 tracking-wider uppercase">scroll</span>
            <div className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-1.5">
              <motion.div
                animate={{ y: [0, 14, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-2.5 rounded-full bg-sky-400"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ============ TRUSTED BY ============ */}
      <section className="relative py-24 border-t border-white/[0.05] overflow-hidden">
        {/* Animated background line */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(14,165,233,0.5), transparent)",
          }}
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm text-white/30 uppercase tracking-widest">
              Trusted by leading teams
            </span>
          </motion.div>

          {/* Infinite scroll container */}
          <div className="relative overflow-hidden">
            <motion.div
              className="flex gap-x-16 items-center"
              animate={{
                x: [0, -800],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[...trustedLogos, ...trustedLogos, ...trustedLogos].map((logo, i) => (
                <motion.div
                  key={`${logo}-${i}`}
                  className="group cursor-default flex-shrink-0"
                  whileHover={{ scale: 1.1 }}
                >
                  <span className="text-2xl font-semibold text-white/20 group-hover:text-sky-400/60 transition-all duration-300">
                    {logo}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section className="relative py-32" id="features">
        {/* Animated background particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-sky-400/30"
              style={{
                left: `${10 + i * 12}%`,
                top: `${20 + (i % 3) * 30}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </div>

        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
              Capabilities
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold">
              <span className="text-white">Built for </span>
              <span className="text-sky-400">Enterprise</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="neural-module group"
              >
                {/* Icon with glow animation */}
                <motion.div 
                  className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-5 relative"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <feature.icon className="w-5 h-5 text-sky-400" />
                  <motion.div
                    className="absolute inset-0 rounded-xl bg-sky-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </motion.div>
                
                {/* Content */}
                <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed mb-5">{feature.description}</p>
                
                {/* Stats - FIXED LAYOUT */}
                <div className="flex gap-6 pt-5 border-t border-white/[0.05]">
                  {feature.stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col gap-1">
                      <span className="text-[11px] text-white/30 uppercase tracking-wider">{stat.label}</span>
                      <span className="text-sm font-medium text-sky-400">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="relative py-32 border-t border-white/[0.05] overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute w-[500px] h-[500px] rounded-full opacity-10"
            style={{
              background: "radial-gradient(circle, rgba(14,165,233,0.5) 0%, transparent 60%)",
              left: "-10%",
              top: "20%",
            }}
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
              How It Works
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white">
              Four Steps to Deploy
            </h2>
          </motion.div>

          <div className="relative">
            {/* Animated vertical line */}
            <motion.div 
              className="absolute left-6 top-0 bottom-0 w-px hidden md:block overflow-hidden"
              style={{ background: "linear-gradient(to bottom, rgba(14,165,233,0.5), rgba(14,165,233,0.1), transparent)" }}
            >
              <motion.div
                className="absolute w-full h-20 bg-gradient-to-b from-transparent via-sky-400 to-transparent"
                animate={{ y: ["-100%", "500%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
            
            <div className="space-y-12">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-8 md:pl-4 group"
                >
                  {/* Number badge with animation */}
                  <motion.div 
                    className="flex-shrink-0 w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center relative"
                    whileHover={{ scale: 1.1 }}
                  >
                    <span className="text-lg font-bold text-sky-400">{step.num}</span>
                    <motion.div
                      className="absolute inset-0 rounded-xl bg-sky-500/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </motion.div>
                  
                  {/* Content */}
                  <div className="pt-2">
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-sky-400 transition-colors">{step.title}</h3>
                    <p className="text-white/50 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ PRICING ============ */}
      <section className="relative py-32 overflow-hidden">
        {/* Animated background glow */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(14,165,233,0.3) 0%, transparent 60%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
              Pricing
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white">
              Choose Your Plan
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`relative neural-module group ${
                  plan.popular ? "border-sky-500/40 bg-sky-500/[0.03]" : ""
                }`}
              >
                {plan.popular && (
                  <>
                    <motion.div 
                      className="absolute -top-px left-0 right-0 h-px"
                      style={{ background: "linear-gradient(90deg, transparent, #0EA5E9, transparent)" }}
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <motion.div
                      className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: "linear-gradient(135deg, rgba(14,165,233,0.1) 0%, transparent 50%, rgba(14,165,233,0.1) 100%)",
                      }}
                    />
                  </>
                )}
                
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  {plan.popular && (
                    <motion.span 
                      className="px-3 py-1 rounded-lg bg-sky-500/15 text-xs text-sky-400 font-medium uppercase tracking-wider"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      Popular
                    </motion.span>
                  )}
                </div>
                
                {/* Price */}
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  {plan.period && (
                    <span className="text-sm text-white/40">{plan.period}</span>
                  )}
                </div>
                
                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <motion.li 
                      key={feature} 
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + featureIndex * 0.05 }}
                    >
                      <div className="w-5 h-5 rounded-lg bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      <span className="text-sm text-white/60">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
                
                {/* CTA */}
                <Link href={plan.price === "Custom" ? "/contact" : "/signup"}>
                  <motion.button
                    className={`w-full ${plan.popular ? "system-button system-button-primary" : "system-button"} justify-center`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
                  </motion.button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ INTEGRATIONS SECTION ============ */}
      <IntegrationsSection />

      {/* ============ CTA SECTION ============ */}
      <section className="relative py-32">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="system-panel p-12 md:p-16"
          >
            {/* Icon */}
            <div className="w-16 h-16 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mx-auto mb-8">
              <Sparkles className="w-7 h-7 text-sky-400" />
            </div>
            
            {/* Content */}
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-white/50 max-w-xl mx-auto leading-relaxed mb-10">
              Join thousands of companies building the future of voice AI with AskLena.
            </p>
            
            {/* CTAs */}
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/signup">
                <motion.button
                  className="system-button system-button-primary text-base px-10 py-4"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button
                  className="system-button text-base px-10 py-4"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Talk to Sales
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Index;
