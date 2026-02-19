import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { useRef } from "react";
import {
  Mic,
  Brain,
  Zap,
  Shield,
  Globe,
  BarChart3,
  Terminal,
  ChevronRight,
  ArrowRight,
  Check,
  Activity,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { SystemCore } from "../components/system/SystemCore";
import {
  SystemPanel,
  NeuralModule,
  SystemButton,
  StatusIndicator,
  DataNode,
  HolographicText,
  MagneticHover,
  AuroraText,
} from "../components/system/SystemComponents";

const systemMetrics = [
  { label: "Accuracy", value: "99.7%", trend: "up" as const },
  { label: "Latency", value: "<23ms", trend: "up" as const },
  { label: "Uptime", value: "99.99%", trend: "neutral" as const },
];

const features = [
  {
    icon: Mic,
    title: "Voice Recognition",
    description: "Industry-leading ASR with 99.7% accuracy across 100+ languages and dialects.",
    metrics: { accuracy: "99.7%", languages: "127" },
    color: "cyan",
  },
  {
    icon: Brain,
    title: "Neural Processing",
    description: "Advanced AI that understands context, intent, and nuance in real-time.",
    metrics: { models: "GPT-5", speed: "23ms" },
    color: "violet",
  },
  {
    icon: Zap,
    title: "Edge Computing",
    description: "Sub-100ms latency with global edge deployment for instant response.",
    metrics: { nodes: "200+", latency: "<100ms" },
    color: "amber",
  },
  {
    icon: Shield,
    title: "Zero-Trust Security",
    description: "SOC 2 Type II certified with end-to-end encryption.",
    metrics: { cert: "SOC 2", encryption: "AES-256" },
    color: "emerald",
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "200+ edge locations worldwide for consistent performance.",
    metrics: { regions: "200+", uptime: "99.99%" },
    color: "cyan",
  },
  {
    icon: BarChart3,
    title: "Analytics Engine",
    description: "Deep insights into conversation patterns and behavior.",
    metrics: { realtime: "Yes", retention: "90d" },
    color: "rose",
  },
];

const trustedLogos = [
  "Stripe", "Notion", "Linear", "Vercel", "Supabase", "Railway"
];

const pricingPlans = [
  {
    name: "Starter",
    tier: "TIER-01",
    price: "$49",
    features: ["1,000 minutes/mo", "5 agents", "Basic analytics", "Email support"],
    popular: false,
  },
  {
    name: "Pro",
    tier: "TIER-02",
    price: "$199",
    features: ["10,000 minutes/mo", "Unlimited agents", "Advanced analytics", "Priority support", "Custom training"],
    popular: true,
  },
  {
    name: "Enterprise",
    tier: "TIER-03",
    price: "Custom",
    features: ["Unlimited minutes", "Dedicated infra", "Custom AI models", "24/7 support", "On-premise option"],
    popular: false,
  },
];

const processSteps = [
  { num: "01", title: "Connect", desc: "Link your systems via API or pre-built connectors" },
  { num: "02", title: "Configure", desc: "Train your voice agents on your domain" },
  { num: "03", title: "Deploy", desc: "Launch across all channels with one command" },
  { num: "04", title: "Optimize", desc: "Continuous learning from real interactions" },
];

const featureColors: Record<string, { bg: string; border: string; text: string }> = {
  cyan: { bg: "bg-cyan-500/10", border: "border-cyan-500/20", text: "text-cyan-400" },
  violet: { bg: "bg-violet-500/10", border: "border-violet-500/20", text: "text-violet-400" },
  amber: { bg: "bg-amber-500/10", border: "border-amber-500/20", text: "text-amber-400" },
  emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/20", text: "text-emerald-400" },
  rose: { bg: "bg-rose-500/10", border: "border-rose-500/20", text: "text-rose-400" },
};

function Index() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#09090B] text-white overflow-x-hidden">
      {/* Background layers - Refined */}
      <div className="fixed inset-0 system-grid opacity-30 pointer-events-none" />
      <div className="fixed inset-0 bg-radial-top pointer-events-none" />
      <div className="fixed inset-0 bg-vignette pointer-events-none" />
      <div className="noise-overlay" />

      <Navbar />

      {/* ============ HERO SECTION - IMMERSIVE AI INTERFACE ============ */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        {/* Floating system panels - positioned asymmetrically */}
        
        {/* Top-left status panel */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute top-32 left-8 lg:left-16 z-20 hidden lg:block"
        >
          <SystemPanel className="p-5 w-64">
            <div className="flex items-center gap-3 mb-4">
              <StatusIndicator status="online" />
              <span className="text-xs text-white/40 uppercase tracking-wider font-medium">System Status</span>
            </div>
            <div className="space-y-3">
              {systemMetrics.map((metric, i) => (
                <motion.div 
                  key={metric.label}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-white/50">{metric.label}</span>
                  <span className="text-sm font-semibold text-cyan-400">{metric.value}</span>
                </motion.div>
              ))}
            </div>
          </SystemPanel>
        </motion.div>

        {/* Top-right activity panel */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute top-40 right-8 lg:right-16 z-20 hidden lg:block"
        >
          <SystemPanel className="p-5 w-56">
            <div className="flex items-center gap-2.5 mb-4">
              <Activity className="w-4 h-4 text-violet-400" />
              <span className="text-xs text-white/40 uppercase tracking-wider font-medium">Live Activity</span>
            </div>
            <div className="h-16 flex items-end gap-1">
              {[40, 65, 45, 80, 55, 70, 45, 60, 75, 50, 85, 60].map((h, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{
                    background: `linear-gradient(to top, rgba(0, 229, 255, 0.4), rgba(167, 139, 250, 0.3))`,
                  }}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.6, delay: 0.8 + i * 0.05 }}
                />
              ))}
            </div>
            <div className="mt-3 text-sm text-white/30">10.2M calls today</div>
          </SystemPanel>
        </motion.div>

        {/* Bottom-left node info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="absolute bottom-32 left-8 lg:left-24 z-20 hidden lg:block"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
              <Cpu className="w-6 h-6 text-violet-400" />
            </div>
            <div>
              <div className="text-xs text-white/40 mb-1">Neural Engine</div>
              <div className="text-xl font-semibold text-white">GPT-5 Turbo</div>
            </div>
          </div>
        </motion.div>

        {/* Bottom-right connection count */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="absolute bottom-40 right-8 lg:right-24 z-20 hidden lg:block"
        >
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-xs text-white/40 mb-1">Active Connections</div>
              <div className="text-2xl font-bold text-glow-cyan">24,847</div>
            </div>
            <div className="w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
              <Layers className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
        </motion.div>

        {/* ============ CENTRAL CONTENT ============ */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-2 gap-8 items-center min-h-[80vh]">
            
            {/* Left: Title integrated into interface */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Terminal-style header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm text-white/50">asklena.os</span>
                  <ChevronRight className="w-3 h-3 text-white/30" />
                  <span className="text-sm text-cyan-400">initialize</span>
                </div>
              </motion.div>

              {/* Main headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8"
              >
                <span className="text-white">The Operating</span>
                <br />
                <span className="text-white">System for</span>
                <br />
                <HolographicText as="span" className="text-5xl sm:text-6xl lg:text-7xl font-bold">
                  Voice Intelligence
                </HolographicText>
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-lg text-white/50 leading-relaxed mb-10 max-w-lg"
              >
                Deploy intelligent voice agents that understand, respond, and learn. 
                Enterprise-grade AI at the speed of thought.
              </motion.p>

              {/* System-style CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                <Link href="/signup">
                  <MagneticHover strength={0.15}>
                    <SystemButton variant="primary" className="text-base px-7 py-3.5">
                      <span>Initialize System</span>
                      <ArrowRight className="w-4 h-4" />
                    </SystemButton>
                  </MagneticHover>
                </Link>
                <MagneticHover strength={0.15}>
                  <SystemButton variant="default" className="text-base px-7 py-3.5">
                    <span>View Documentation</span>
                  </SystemButton>
                </MagneticHover>
              </motion.div>

              {/* Quick stats row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-14 flex items-center gap-8"
              >
                <DataNode label="Accuracy" value="99.7%" trend="up" />
                <div className="w-px h-10 bg-white/10" />
                <DataNode label="Latency" value="<23ms" trend="up" />
                <div className="w-px h-10 bg-white/10 hidden sm:block" />
                <DataNode label="Daily Calls" value="10M+" trend="neutral" className="hidden sm:block" />
              </motion.div>
            </motion.div>

            {/* Right: AI Core Visualization */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative"
            >
              <SystemCore />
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
            <span className="text-xs text-white/30 tracking-wider">scroll</span>
            <div className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-1.5">
              <motion.div
                animate={{ y: [0, 14, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-2.5 rounded-full bg-gradient-to-b from-cyan-400 to-violet-400"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ============ TRUSTED BY - NETWORK NODES ============ */}
      <section className="relative py-28 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-sm text-white/30 uppercase tracking-widest">
              Trusted by leading teams
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center items-center gap-x-16 gap-y-8"
          >
            {trustedLogos.map((logo, i) => (
              <motion.div
                key={logo}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group"
              >
                <span className="text-2xl font-semibold text-white/15 group-hover:text-white/30 transition-all duration-300 cursor-default">
                  {logo}
                </span>
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ FEATURES - NEURAL MODULES NETWORK ============ */}
      <section className="relative py-32" id="features">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <span className="text-sm text-white/30 uppercase tracking-widest">
                System Capabilities
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-center">
              <span className="text-white">Neural </span>
              <AuroraText className="text-4xl sm:text-5xl font-bold">Architecture</AuroraText>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => {
              const colors = featureColors[feature.color];
              return (
                <NeuralModule key={feature.title} delay={i * 0.1}>
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-14 h-14 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center`}>
                      <feature.icon className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <StatusIndicator status="online" showPulse={false} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed mb-5">{feature.description}</p>
                  <div className="flex gap-5 pt-5 border-t border-white/[0.05]">
                    {Object.entries(feature.metrics).map(([key, val]) => (
                      <div key={key}>
                        <div className="text-[11px] text-white/30 uppercase tracking-wider mb-1">{key}</div>
                        <div className="text-sm font-medium text-cyan-400/90">{val}</div>
                      </div>
                    ))}
                  </div>
                </NeuralModule>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS - SYSTEM FLOW ============ */}
      <section className="relative py-32">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-sm text-white/30 uppercase tracking-widest mb-6 block">
              Initialization Protocol
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold">
              <span className="text-white">System </span>
              <span className="text-glow-violet">Deployment</span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Connection line */}
            <div className="absolute left-[2.75rem] top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-violet-500/30 to-transparent hidden md:block" />
            
            <div className="space-y-10">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex items-start gap-8"
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-22 h-22 rounded-2xl bg-gradient-to-br from-cyan-500/15 via-violet-500/10 to-rose-500/5 border border-white/[0.08] flex items-center justify-center">
                      <span className="text-2xl font-bold text-white/80">{step.num}</span>
                    </div>
                  </div>
                  <div className="pt-5">
                    <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                    <p className="text-white/50 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ PRICING - SYSTEM TIERS ============ */}
      <section className="relative py-32">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-sm text-white/30 uppercase tracking-widest mb-6 block">
              Access Tiers
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold">
              <span className="text-white">System </span>
              <span className="text-glow-cyan">Access</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative neural-module p-8 ${
                  plan.popular ? "border-cyan-500/30 bg-cyan-500/[0.02]" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
                )}
                
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs text-white/30 tracking-wider">{plan.tier}</span>
                  {plan.popular && (
                    <span className="px-3 py-1 rounded-lg bg-cyan-500/15 text-xs text-cyan-400 font-medium">
                      RECOMMENDED
                    </span>
                  )}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  {plan.price !== "Custom" && (
                    <span className="text-sm text-white/40">/month</span>
                  )}
                </div>
                
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-lg bg-emerald-500/15 flex items-center justify-center">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      <span className="text-sm text-white/60">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link href={plan.price === "Custom" ? "/contact" : "/signup"}>
                  <SystemButton 
                    variant={plan.popular ? "primary" : "default"} 
                    className="w-full justify-center"
                  >
                    {plan.price === "Custom" ? "Contact Sales" : "Initialize"}
                  </SystemButton>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA SECTION ============ */}
      <section className="relative py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <SystemPanel className="p-12 md:p-20" glow>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-10"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/15 via-violet-500/10 to-rose-500/5 border border-white/[0.08] flex items-center justify-center mx-auto mb-8">
                  <Sparkles className="w-9 h-9 text-cyan-400" />
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
                  Ready to Initialize?
                </h2>
                <p className="text-lg text-white/50 max-w-xl mx-auto leading-relaxed">
                  Join thousands of companies already building the future with AskLena.
                  Start your journey in seconds.
                </p>
              </motion.div>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/signup">
                  <MagneticHover strength={0.15}>
                    <SystemButton variant="primary" className="text-base px-10 py-4">
                      <span>Get Started Free</span>
                      <ArrowRight className="w-4 h-4" />
                    </SystemButton>
                  </MagneticHover>
                </Link>
                <Link href="/contact">
                  <MagneticHover strength={0.15}>
                    <SystemButton variant="default" className="text-base px-10 py-4">
                      Talk to Sales
                    </SystemButton>
                  </MagneticHover>
                </Link>
              </div>
            </SystemPanel>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Index;
