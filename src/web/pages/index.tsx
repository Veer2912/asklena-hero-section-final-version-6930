import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import { useRef } from "react";
import {
  Mic,
  Brain,
  Zap,
  Shield,
  Globe,
  BarChart3,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { VoiceAIVisualizer } from "../components/voice-ai-visualizer";
import { IntegrationsSection } from "../components/integrations-section";
import { NeuralConstellation } from "../components/neural-constellation";
import { AnimatedPipeline } from "../components/animated-pipeline";
import { Pricing3DCards } from "../components/pricing-3d-cards";
import { FloatingLogoCloud } from "../components/floating-logo-cloud";
import { AutoCyclingCards } from "../components/auto-cycling-cards";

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
              {/* Main headline with animated gradient */}
              <motion.h1
                variants={fadeInUp}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8"
              >
                <motion.span 
                  className="text-white inline-block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  The Operating
                </motion.span>
                <br />
                <motion.span 
                  className="text-white inline-block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  System for
                </motion.span>
                <br />
                <motion.span 
                  className="text-sky-400 inline-block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  style={{
                    textShadow: "0 0 40px rgba(14,165,233,0.5)",
                  }}
                >
                  Voice Intelligence
                </motion.span>
              </motion.h1>

              {/* Description with letter animation */}
              <motion.p
                variants={fadeInUp}
                className="text-lg text-white/50 leading-relaxed mb-10 max-w-lg"
              >
                Deploy intelligent voice agents that understand, respond, and learn. 
                Enterprise-grade AI at the speed of thought.
              </motion.p>

              {/* CTAs with enhanced hover effects */}
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 mb-14">
                <Link href="/signup">
                  <motion.button
                    className="system-button system-button-primary text-base px-8 py-4 relative overflow-hidden group"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Shine effect */}
                    <motion.div
                      className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    />
                    <span className="relative">Get Started</span>
                    <ArrowRight className="w-4 h-4 relative" />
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

              {/* Stats row with counting animation */}
              <motion.div
                variants={fadeInUp}
                className="grid grid-cols-3 gap-4 max-w-md"
              >
                {systemMetrics.map((metric, i) => (
                  <motion.div 
                    key={metric.label} 
                    className="stat-card group"
                    whileHover={{ 
                      scale: 1.05, 
                      borderColor: "rgba(14,165,233,0.5)",
                    }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <motion.span 
                      className="stat-value"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                    >
                      {metric.value}
                    </motion.span>
                    <span className="stat-label">{metric.label}</span>
                    
                    {/* Hover glow */}
                    <motion.div
                      className="absolute inset-0 rounded-xl bg-sky-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: Voice AI Visualization */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative lg:h-[600px] flex items-center justify-center"
            >
              <VoiceAIVisualizer />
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

      {/* ============ TRUSTED BY - Enhanced with FloatingLogoCloud ============ */}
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

          <FloatingLogoCloud logos={trustedLogos} />
        </div>
      </section>

      {/* ============ AUTO CYCLING CARDS - New section ============ */}
      <section className="relative py-24 border-t border-white/[0.05]">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
              Powering Innovation
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white">
              Real-Time Impact
            </h2>
          </motion.div>

          <AutoCyclingCards />
        </div>
      </section>

      {/* ============ FEATURES - Neural Constellation Layout ============ */}
      <section className="relative py-32 border-t border-white/[0.05]" id="features">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
              Capabilities
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="text-white">Built for </span>
              <span className="text-sky-400">Enterprise</span>
            </h2>
            <p className="text-white/40 max-w-xl mx-auto">
              A living neural network of features working together to power your voice AI infrastructure
            </p>
          </motion.div>

          <NeuralConstellation features={features} />
        </div>
      </section>

      {/* ============ HOW IT WORKS - Animated Pipeline ============ */}
      <section className="relative py-32 border-t border-white/[0.05] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
              How It Works
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Four Steps to Deploy
            </h2>
            <p className="text-white/40 max-w-xl mx-auto">
              Watch your voice AI come alive as data flows through each stage of the pipeline
            </p>
          </motion.div>

          <AnimatedPipeline steps={processSteps} />
        </div>
      </section>

      {/* ============ PRICING - 3D Cards ============ */}
      <section className="relative py-32 border-t border-white/[0.05] overflow-hidden">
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
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Choose Your Plan
            </h2>
            <p className="text-white/40 max-w-xl mx-auto">
              Scale your voice AI from prototype to production with transparent pricing
            </p>
          </motion.div>

          <Pricing3DCards plans={pricingPlans} />
        </div>
      </section>

      {/* ============ INTEGRATIONS SECTION ============ */}
      <IntegrationsSection />

      {/* ============ CTA SECTION - Enhanced ============ */}
      <section className="relative py-32">
        {/* Background particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-sky-400/30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -50, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 5 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>

        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative system-panel p-12 md:p-16 overflow-hidden"
          >
            {/* Animated border glow */}
            <motion.div
              className="absolute inset-0 rounded-2xl"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(14,165,233,0.3), transparent)",
                backgroundSize: "200% 100%",
              }}
              animate={{
                backgroundPosition: ["200% 0", "-200% 0"],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />

            {/* Icon with pulse */}
            <motion.div 
              className="w-16 h-16 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mx-auto mb-8 relative"
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(14,165,233,0.4)",
                  "0 0 0 20px rgba(14,165,233,0)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="w-7 h-7 text-sky-400" />
            </motion.div>
            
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
                  className="system-button system-button-primary text-base px-10 py-4 relative overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                  />
                  <span className="relative">Start Free Trial</span>
                  <ArrowRight className="w-4 h-4 relative" />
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
