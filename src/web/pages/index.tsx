import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Mic,
  Brain,
  Zap,
  Shield,
  Globe,
  BarChart3,
  Sparkles,
  ArrowRight,
  Play,
  Check,
  ChevronRight,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { NeuralOrb } from "../components/neural-orb";
import { FeatureCard, PricingCard, GlassCard } from "../components/glass-card";

const trustedLogos = [
  "Stripe",
  "Notion",
  "Linear",
  "Vercel",
  "Supabase",
  "Railway",
];

const features = [
  {
    icon: Mic,
    title: "Natural Voice Processing",
    description:
      "Industry-leading speech recognition with 99.7% accuracy across 100+ languages and dialects.",
    accent: "blue" as const,
  },
  {
    icon: Brain,
    title: "Neural Understanding",
    description:
      "Advanced AI that understands context, intent, and nuance in every conversation.",
    accent: "violet" as const,
  },
  {
    icon: Zap,
    title: "Real-time Response",
    description:
      "Sub-100ms latency for natural, flowing conversations that feel truly human.",
    accent: "cyan" as const,
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified with end-to-end encryption and GDPR compliance.",
    accent: "blue" as const,
  },
  {
    icon: Globe,
    title: "Global Scale",
    description:
      "Deployed on 200+ edge locations worldwide for consistent performance everywhere.",
    accent: "violet" as const,
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description:
      "Deep insights into conversation patterns, sentiment, and customer behavior.",
    accent: "cyan" as const,
  },
];

const steps = [
  {
    number: "01",
    title: "Connect Your Systems",
    description:
      "Integrate AskLena with your existing tools via our simple API or pre-built connectors.",
  },
  {
    number: "02",
    title: "Train Your Voice Agent",
    description:
      "Customize responses, tone, and knowledge base to match your brand perfectly.",
  },
  {
    number: "03",
    title: "Deploy & Scale",
    description:
      "Launch your voice AI across all channels with one click. Scale automatically.",
  },
  {
    number: "04",
    title: "Optimize & Iterate",
    description:
      "Use real-time analytics to continuously improve your voice experience.",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$49",
    description: "Perfect for small teams getting started with voice AI.",
    features: [
      "1,000 voice minutes/month",
      "5 voice agents",
      "Basic analytics",
      "Email support",
      "Standard integrations",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Pro",
    price: "$199",
    description: "For growing businesses that need more power and flexibility.",
    features: [
      "10,000 voice minutes/month",
      "Unlimited voice agents",
      "Advanced analytics",
      "Priority support",
      "Custom integrations",
      "Team collaboration",
      "White-label options",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Custom solutions for large-scale deployments.",
    features: [
      "Unlimited voice minutes",
      "Dedicated infrastructure",
      "Custom AI training",
      "24/7 support + SLA",
      "On-premise deployment",
      "Advanced security",
      "Custom contracts",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function Index() {
  return (
    <div className="min-h-screen bg-[#020203] text-white overflow-x-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="fixed inset-0 bg-radial pointer-events-none" />

      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24">
        <div className="max-w-7xl mx-auto px-6 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="relative z-10"
            >
              {/* Badge */}
              <motion.div variants={itemVariants} className="mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-white/70">
                    Now with GPT-5 Integration
                  </span>
                  <ChevronRight className="w-4 h-4 text-white/40" />
                </div>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={itemVariants}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6"
              >
                The Operating
                <br />
                System for
                <br />
                <span className="text-gradient-blue">Voice Intelligence</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                variants={itemVariants}
                className="text-xl text-white/60 leading-relaxed mb-10 max-w-lg"
              >
                AskLena transforms how businesses communicate. Deploy
                intelligent voice agents that understand, respond, and learn —
                at enterprise scale.
              </motion.p>

              {/* CTAs */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap gap-4"
              >
                <Link href="/signup">
                  <motion.button
                    className="group px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold flex items-center gap-3 relative overflow-hidden"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="relative z-10">Get Started Free</span>
                    <ArrowRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1" />
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                </Link>
                <motion.button
                  className="px-8 py-4 rounded-xl glass border border-white/10 text-white font-semibold flex items-center gap-3 hover:bg-white/[0.06] hover:border-white/15 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Play className="w-5 h-5 text-blue-400" />
                  Watch Demo
                </motion.button>
              </motion.div>

              {/* Stats */}
              <motion.div
                variants={itemVariants}
                className="mt-16 grid grid-cols-3 gap-8"
              >
                {[
                  { value: "99.7%", label: "Accuracy" },
                  { value: "<100ms", label: "Latency" },
                  { value: "10M+", label: "Daily Calls" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-3xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-white/50">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: Neural Orb */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative lg:pl-12"
            >
              <NeuralOrb />
            </motion.div>
          </div>
        </div>

        {/* Hero gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#020203] to-transparent pointer-events-none" />
      </section>

      {/* Trusted By Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-sm uppercase tracking-widest text-white/40 font-medium">
              Trusted by innovative companies worldwide
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-wrap justify-center items-center gap-x-16 gap-y-8"
          >
            {trustedLogos.map((logo, i) => (
              <motion.div
                key={logo}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-2xl font-semibold text-white/20 hover:text-white/40 transition-colors cursor-default"
              >
                {logo}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-32" id="features">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 mb-6">
              <Zap className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-white/70">Powerful Features</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Everything you need for
              <br />
              <span className="text-gradient-blue">voice intelligence</span>
            </h2>
            <p className="text-xl text-white/50 max-w-2xl mx-auto">
              Build, deploy, and scale voice AI agents with our comprehensive
              platform designed for modern enterprises.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                accentColor={feature.accent}
                delay={i * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Product Visualization Section */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              A dashboard built for
              <br />
              <span className="text-gradient-violet">the future</span>
            </h2>
            <p className="text-xl text-white/50 max-w-2xl mx-auto">
              Monitor, analyze, and optimize your voice AI in real-time with our
              intuitive command center.
            </p>
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-cyan-500/20 rounded-3xl blur-2xl opacity-40" />
            <div className="relative glass-card rounded-2xl p-2 overflow-hidden">
              <div className="bg-[#0A0A0F] rounded-xl overflow-hidden">
                {/* Mock Dashboard */}
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-red-500/80" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-48 h-8 rounded-lg bg-white/[0.04]" />
                      <div className="w-8 h-8 rounded-lg bg-white/[0.04]" />
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-4 gap-4 mb-8">
                    {[
                      { label: "Active Calls", value: "1,247", change: "+12%" },
                      { label: "Avg. Duration", value: "3:42", change: "+5%" },
                      { label: "Resolution Rate", value: "94.2%", change: "+3%" },
                      { label: "CSAT Score", value: "4.8", change: "+0.2" },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]"
                      >
                        <div className="text-sm text-white/50 mb-1">
                          {stat.label}
                        </div>
                        <div className="flex items-end justify-between">
                          <span className="text-2xl font-semibold text-white">
                            {stat.value}
                          </span>
                          <span className="text-sm text-green-400">
                            {stat.change}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Chart Area */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2 h-48 rounded-xl bg-white/[0.02] border border-white/[0.06] p-4">
                      <div className="text-sm text-white/50 mb-4">
                        Call Volume
                      </div>
                      <div className="flex items-end justify-between h-32 gap-2">
                        {[40, 65, 45, 80, 55, 70, 85, 60, 75, 90, 70, 85].map(
                          (h, i) => (
                            <motion.div
                              key={i}
                              className="flex-1 bg-gradient-to-t from-blue-500/40 to-violet-500/40 rounded-sm"
                              initial={{ height: 0 }}
                              whileInView={{ height: `${h}%` }}
                              viewport={{ once: true }}
                              transition={{ delay: i * 0.05, duration: 0.5 }}
                            />
                          )
                        )}
                      </div>
                    </div>
                    <div className="h-48 rounded-xl bg-white/[0.02] border border-white/[0.06] p-4">
                      <div className="text-sm text-white/50 mb-4">
                        Top Intents
                      </div>
                      <div className="space-y-3">
                        {[
                          { label: "Support", pct: 42 },
                          { label: "Sales", pct: 28 },
                          { label: "Billing", pct: 18 },
                          { label: "Other", pct: 12 },
                        ].map((item) => (
                          <div key={item.label}>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-white/60">{item.label}</span>
                              <span className="text-white/40">{item.pct}%</span>
                            </div>
                            <div className="h-1.5 rounded-full bg-white/[0.06]">
                              <motion.div
                                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                                initial={{ width: 0 }}
                                whileInView={{ width: `${item.pct}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 mb-6">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span className="text-sm text-white/70">Simple Process</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Get started in
              <br />
              <span className="text-gradient-violet">four simple steps</span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Connection line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2" />

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, i) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="relative"
                >
                  <GlassCard className="h-full" hover={false}>
                    <div className="text-5xl font-bold text-gradient-blue mb-4">
                      {step.number}
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-white/50 leading-relaxed">
                      {step.description}
                    </p>
                  </GlassCard>

                  {/* Node */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10">
                      <motion.div
                        className="w-8 h-8 rounded-full bg-[#0A0A0F] border border-white/10 flex items-center justify-center"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15 + 0.3 }}
                      >
                        <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
                      </motion.div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative py-32" id="pricing">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 mb-6">
              <BarChart3 className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-white/70">Transparent Pricing</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Plans that scale
              <br />
              <span className="text-gradient-blue">with your growth</span>
            </h2>
            <p className="text-xl text-white/50 max-w-2xl mx-auto">
              Start free and upgrade as you grow. No hidden fees, no surprises.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 items-start">
            {pricingPlans.map((plan, i) => (
              <PricingCard
                key={plan.name}
                {...plan}
                delay={i * 0.15}
              />
            ))}
          </div>

          {/* Enterprise note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <p className="text-white/40">
              All plans include 14-day free trial • No credit card required •
              Cancel anytime
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-blue-500/20 rounded-3xl blur-2xl opacity-50" />

            <div className="relative glass-card rounded-2xl p-12 text-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                  Ready to transform your
                  <br />
                  <span className="text-gradient-blue">voice experience?</span>
                </h2>
                <p className="text-xl text-white/50 mb-10 max-w-xl mx-auto">
                  Join thousands of companies already using AskLena to deliver
                  exceptional voice AI experiences.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/signup">
                    <motion.button
                      className="group px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold flex items-center gap-3"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Start Building Today
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </motion.button>
                  </Link>
                  <Link href="/contact">
                    <motion.button
                      className="px-8 py-4 rounded-xl glass border border-white/10 text-white font-semibold hover:bg-white/[0.06] hover:border-white/15 transition-all"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Talk to Sales
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Index;
