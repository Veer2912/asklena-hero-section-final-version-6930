import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Mic,
  Brain,
  Zap,
  Shield,
  Globe,
  BarChart3,
  Users,
  Clock,
  Sparkles,
  ArrowRight,
  Check,
  Headphones,
  FileText,
  Bot,
  MessageSquare,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

const featureCategories = [
  {
    title: "Voice Processing",
    icon: Mic,
    features: [
      {
        icon: Mic,
        title: "Speech Recognition",
        description: "99.7% accuracy across 100+ languages with real-time processing.",
        stats: [
          { label: "Accuracy", value: "99.7%" },
          { label: "Languages", value: "127" },
        ],
      },
      {
        icon: Headphones,
        title: "Voice Synthesis",
        description: "50+ ultra-realistic voices with customizable tone and emotion.",
        stats: [
          { label: "Voices", value: "50+" },
          { label: "Quality", value: "HD" },
        ],
      },
      {
        icon: Clock,
        title: "Real-time Processing",
        description: "Sub-100ms latency for natural, flowing conversations.",
        stats: [
          { label: "Latency", value: "<100ms" },
          { label: "Edge", value: "Global" },
        ],
      },
    ],
  },
  {
    title: "AI Intelligence",
    icon: Brain,
    features: [
      {
        icon: Brain,
        title: "Neural Understanding",
        description: "Advanced NLU that comprehends context, intent, and sentiment.",
        stats: [
          { label: "Model", value: "GPT-5" },
          { label: "Accuracy", value: "98.2%" },
        ],
      },
      {
        icon: Bot,
        title: "Intelligent Agents",
        description: "AI agents that learn and improve from every interaction.",
        stats: [
          { label: "Training", value: "Custom" },
          { label: "Evolution", value: "Auto" },
        ],
      },
      {
        icon: FileText,
        title: "Knowledge Integration",
        description: "Connect knowledge bases for accurate, informed responses.",
        stats: [
          { label: "Vectors", value: "1B+" },
          { label: "Sync", value: "Real-time" },
        ],
      },
    ],
  },
  {
    title: "Enterprise",
    icon: Shield,
    features: [
      {
        icon: Shield,
        title: "Security",
        description: "SOC 2 Type II certified, GDPR compliant, end-to-end encryption.",
        stats: [
          { label: "Cert", value: "SOC 2" },
          { label: "Encryption", value: "AES-256" },
        ],
      },
      {
        icon: Globe,
        title: "Global Infrastructure",
        description: "200+ edge locations worldwide. 99.99% uptime SLA.",
        stats: [
          { label: "Nodes", value: "200+" },
          { label: "Uptime", value: "99.99%" },
        ],
      },
      {
        icon: Users,
        title: "Team Collaboration",
        description: "Role-based access control and team workspaces.",
        stats: [
          { label: "RBAC", value: "Full" },
          { label: "Audit", value: "Complete" },
        ],
      },
    ],
  },
  {
    title: "Analytics",
    icon: BarChart3,
    features: [
      {
        icon: BarChart3,
        title: "Real-time Analytics",
        description: "Live dashboards showing call volumes, resolution rates.",
        stats: [
          { label: "Refresh", value: "1s" },
          { label: "History", value: "90d" },
        ],
      },
      {
        icon: Sparkles,
        title: "Conversation Intelligence",
        description: "AI-powered insights into customer behavior and patterns.",
        stats: [
          { label: "Insights", value: "Auto" },
          { label: "Export", value: "CSV/API" },
        ],
      },
      {
        icon: MessageSquare,
        title: "Transcription",
        description: "Automatic transcription with speaker diarization.",
        stats: [
          { label: "Speakers", value: "∞" },
          { label: "Search", value: "Full-text" },
        ],
      },
    ],
  },
];

const additionalFeatures = [
  "Multi-channel deployment", "Custom wake words", "Voice biometrics",
  "Sentiment analysis", "Intent detection", "Entity extraction",
  "Call recording", "Webhook integration", "A/B testing",
  "Version control", "Custom models", "API rate controls",
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function Features() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <div className="fixed inset-0 system-grid opacity-40 pointer-events-none" />
      <div className="fixed inset-0 bg-radial-top pointer-events-none" />
      <div className="fixed inset-0 bg-vignette pointer-events-none" />
      <div className="noise-overlay" />

      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="max-w-4xl"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8">
              <Zap className="w-4 h-4 text-indigo-400" />
              <span className="text-sm text-white/50">system.features</span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              <span className="text-white">Complete</span>
              <br />
              <span className="text-indigo-400">Feature Matrix</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-xl text-white/50 leading-relaxed max-w-2xl">
              Every capability you need to build, deploy, and scale intelligent 
              voice experiences at enterprise level.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Feature Categories */}
      {featureCategories.map((category, categoryIndex) => (
        <section key={category.title} className="relative py-20 border-t border-white/[0.05]">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <category.icon className="w-5 h-5 text-indigo-400" />
                </div>
                <span className="text-sm text-white/40 uppercase tracking-widest">
                  {category.title}
                </span>
              </div>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {category.features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="neural-module"
                >
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-5">
                    <feature.icon className="w-5 h-5 text-indigo-400" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed mb-5">{feature.description}</p>
                  
                  {/* Stats - FIXED LAYOUT */}
                  <div className="flex gap-6 pt-5 border-t border-white/[0.05]">
                    {feature.stats.map((stat) => (
                      <div key={stat.label} className="flex flex-col gap-1">
                        <span className="text-[11px] text-white/30 uppercase tracking-wider">{stat.label}</span>
                        <span className="text-sm font-medium text-indigo-400">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Additional Features Grid */}
      <section className="relative py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-sm text-indigo-400/80 uppercase tracking-widest mb-4 block">
              Extended Capabilities
            </span>
            <h2 className="text-3xl font-bold text-white">
              Plus Much More
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {additionalFeatures.map((feature, i) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] hover:border-indigo-500/30 transition-all"
              >
                <div className="w-5 h-5 rounded-lg bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-emerald-400" />
                </div>
                <span className="text-sm text-white/60">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="relative py-24 border-t border-white/[0.05]">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-sm text-indigo-400/80 uppercase tracking-widest mb-4 block">
              Benchmark Analysis
            </span>
            <h2 className="text-3xl font-bold text-white">
              Why AskLena
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="system-panel overflow-hidden p-0"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="text-left p-6 text-xs text-white/40 uppercase tracking-wider">Metric</th>
                    <th className="text-center p-6 font-semibold text-indigo-400">AskLena</th>
                    <th className="text-center p-6 text-xs text-white/40">Industry Avg</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { metric: "Speech Accuracy", asklena: "99.7%", others: "~95%" },
                    { metric: "Latency", asklena: "<100ms", others: "200-500ms" },
                    { metric: "Languages", asklena: "127", others: "20-50" },
                    { metric: "Custom Training", asklena: true, others: false },
                    { metric: "Edge Deployment", asklena: true, others: false },
                    { metric: "SOC 2 Certified", asklena: true, others: "Varies" },
                  ].map((row, i) => (
                    <tr key={row.metric} className={i !== 5 ? "border-b border-white/[0.04]" : ""}>
                      <td className="p-6 text-white/60 text-sm">{row.metric}</td>
                      <td className="p-6 text-center">
                        {typeof row.asklena === "boolean" ? (
                          row.asklena ? (
                            <div className="w-6 h-6 rounded-lg bg-emerald-500/15 flex items-center justify-center mx-auto">
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            </div>
                          ) : (
                            <span className="text-white/30">—</span>
                          )
                        ) : (
                          <span className="font-medium text-indigo-400">{row.asklena}</span>
                        )}
                      </td>
                      <td className="p-6 text-center">
                        {typeof row.others === "boolean" ? (
                          row.others ? (
                            <div className="w-6 h-6 rounded-lg bg-emerald-500/15 flex items-center justify-center mx-auto">
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            </div>
                          ) : (
                            <span className="text-white/30">—</span>
                          )
                        ) : (
                          <span className="text-white/40">{row.others}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="system-panel p-12 md:p-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-white/50 max-w-xl mx-auto leading-relaxed mb-10">
              Experience all features with our free trial. No credit card required.
            </p>
            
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
                  Contact Sales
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

export default Features;
