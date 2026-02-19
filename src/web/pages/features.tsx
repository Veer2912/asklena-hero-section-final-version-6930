import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Mic,
  Brain,
  Zap,
  Shield,
  Globe,
  BarChart3,
  Phone,
  MessageSquare,
  Settings,
  Users,
  Clock,
  Sparkles,
  ArrowRight,
  Check,
  Headphones,
  FileText,
  Bot,
  Terminal,
  Activity,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import {
  SystemPanel,
  NeuralModule,
  SystemButton,
  StatusIndicator,
  DataNode,
} from "../components/system/SystemComponents";

const featureCategories = [
  {
    id: "voice",
    title: "Voice Processing",
    icon: Mic,
    features: [
      {
        icon: Mic,
        title: "Speech Recognition",
        description: "99.7% accuracy across 100+ languages with real-time processing.",
        status: "active",
        metrics: { accuracy: "99.7%", languages: "127" },
      },
      {
        icon: Headphones,
        title: "Voice Synthesis",
        description: "50+ ultra-realistic voices with customizable tone and emotion.",
        status: "active",
        metrics: { voices: "50+", quality: "HD" },
      },
      {
        icon: Clock,
        title: "Real-time Processing",
        description: "Sub-100ms latency for natural, flowing conversations.",
        status: "active",
        metrics: { latency: "<100ms", edge: "global" },
      },
    ],
  },
  {
    id: "ai",
    title: "AI Intelligence",
    icon: Brain,
    features: [
      {
        icon: Brain,
        title: "Neural Understanding",
        description: "Advanced NLU that comprehends context, intent, and sentiment.",
        status: "active",
        metrics: { model: "GPT-5", accuracy: "98.2%" },
      },
      {
        icon: Bot,
        title: "Intelligent Agents",
        description: "AI agents that learn and improve from every interaction.",
        status: "active",
        metrics: { training: "custom", evolution: "auto" },
      },
      {
        icon: FileText,
        title: "Knowledge Integration",
        description: "Connect knowledge bases for accurate, informed responses.",
        status: "active",
        metrics: { vectors: "1B+", sync: "real-time" },
      },
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise",
    icon: Shield,
    features: [
      {
        icon: Shield,
        title: "Security",
        description: "SOC 2 Type II certified, GDPR compliant, end-to-end encryption.",
        status: "active",
        metrics: { cert: "SOC 2", encryption: "AES-256" },
      },
      {
        icon: Globe,
        title: "Global Infrastructure",
        description: "200+ edge locations worldwide. 99.99% uptime SLA.",
        status: "active",
        metrics: { nodes: "200+", uptime: "99.99%" },
      },
      {
        icon: Users,
        title: "Team Collaboration",
        description: "Role-based access control and team workspaces.",
        status: "active",
        metrics: { rbac: "full", audit: "complete" },
      },
    ],
  },
  {
    id: "analytics",
    title: "Analytics",
    icon: BarChart3,
    features: [
      {
        icon: BarChart3,
        title: "Real-time Analytics",
        description: "Live dashboards showing call volumes, resolution rates.",
        status: "active",
        metrics: { refresh: "1s", history: "90d" },
      },
      {
        icon: Sparkles,
        title: "Conversation Intelligence",
        description: "AI-powered insights into customer behavior and patterns.",
        status: "active",
        metrics: { insights: "auto", export: "csv/api" },
      },
      {
        icon: MessageSquare,
        title: "Transcription",
        description: "Automatic transcription with speaker diarization.",
        status: "active",
        metrics: { speakers: "unlimited", search: "full-text" },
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

function Features() {
  return (
    <div className="min-h-screen bg-[#030305] text-white overflow-x-hidden">
      <div className="fixed inset-0 system-grid opacity-40 pointer-events-none" />
      <div className="fixed inset-0 bg-radial-top pointer-events-none" />
      <div className="fixed inset-0 bg-vignette pointer-events-none" />
      <div className="noise-overlay" />

      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.02] border border-white/[0.06] mb-8">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="font-mono text-sm text-white/50">system.features</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              <span className="text-white">Complete</span>
              <br />
              <span className="text-glow-blue">Feature Matrix</span>
            </h1>

            <p className="text-xl text-white/50 leading-relaxed max-w-2xl">
              Every capability you need to build, deploy, and scale intelligent 
              voice experiences at enterprise level.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature Categories */}
      {featureCategories.map((category, categoryIndex) => (
        <section key={category.id} className="relative py-20">
          <div className="max-w-6xl mx-auto px-6">
            {/* Category header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center gap-4 mb-2">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <category.icon className="w-4 h-4 text-blue-400" />
                  </div>
                  <span className="font-mono text-xs text-white/40 uppercase tracking-widest">
                    // {category.title}
                  </span>
                </div>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
              </div>
            </motion.div>

            {/* Feature modules */}
            <div className="grid md:grid-cols-3 gap-4">
              {category.features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <NeuralModule className="h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                        <feature.icon className="w-5 h-5 text-blue-400" />
                      </div>
                      <StatusIndicator status="online" showPulse={false} />
                    </div>
                    
                    <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-sm text-white/50 leading-relaxed mb-4">{feature.description}</p>
                    
                    <div className="flex gap-4 pt-4 border-t border-white/[0.04]">
                      {Object.entries(feature.metrics).map(([key, val]) => (
                        <div key={key} className="font-mono">
                          <div className="text-[10px] text-white/30 uppercase">{key}</div>
                          <div className="text-sm text-cyan-400/80">{val}</div>
                        </div>
                      ))}
                    </div>
                  </NeuralModule>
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
            className="text-center mb-12"
          >
            <span className="font-mono text-xs text-white/30 uppercase tracking-widest mb-4 block">
              // Extended Capabilities
            </span>
            <h2 className="text-3xl font-bold text-white">
              Plus Much More
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {additionalFeatures.map((feature, i) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center gap-3 p-4 rounded-lg bg-white/[0.02] border border-white/[0.05]"
              >
                <div className="w-5 h-5 rounded bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-emerald-400" />
                </div>
                <span className="text-sm text-white/60 font-mono">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="relative py-24">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="font-mono text-xs text-white/30 uppercase tracking-widest mb-4 block">
              // Benchmark Analysis
            </span>
            <h2 className="text-3xl font-bold text-white">
              Why AskLena
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <SystemPanel className="overflow-hidden p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      <th className="text-left p-6 font-mono text-xs text-white/40 uppercase">Metric</th>
                      <th className="text-center p-6 font-semibold text-cyan-400">AskLena</th>
                      <th className="text-center p-6 font-mono text-xs text-white/40">Industry Avg</th>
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
                        <td className="p-6 text-white/60 font-mono text-sm">{row.metric}</td>
                        <td className="p-6 text-center">
                          {typeof row.asklena === "boolean" ? (
                            row.asklena ? (
                              <div className="w-6 h-6 rounded bg-emerald-500/20 flex items-center justify-center mx-auto">
                                <Check className="w-4 h-4 text-emerald-400" />
                              </div>
                            ) : (
                              <span className="text-white/30">—</span>
                            )
                          ) : (
                            <span className="text-white font-semibold">{row.asklena}</span>
                          )}
                        </td>
                        <td className="p-6 text-center text-white/40 font-mono text-sm">
                          {typeof row.others === "boolean" ? (
                            row.others ? (
                              <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                            ) : (
                              <span className="text-white/20">—</span>
                            )
                          ) : (
                            row.others
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SystemPanel>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <SystemPanel className="p-12" glow>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-4">
                Experience the Platform
              </h2>
              <p className="text-lg text-white/50 max-w-xl mx-auto mb-8">
                Start building with every feature included. No restrictions.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/signup">
                  <SystemButton variant="primary">
                    <span>Start Free Trial</span>
                    <ArrowRight className="w-4 h-4" />
                  </SystemButton>
                </Link>
                <Link href="/contact">
                  <SystemButton variant="default">
                    Schedule Demo
                  </SystemButton>
                </Link>
              </div>
            </motion.div>
          </SystemPanel>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Features;
