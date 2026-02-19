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
  AuroraText,
  MagneticHover,
} from "../components/system/SystemComponents";

const featureCategories = [
  {
    id: "voice",
    title: "Voice Processing",
    icon: Mic,
    color: "cyan",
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
    color: "violet",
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
    color: "amber",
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
    color: "rose",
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

const colorMap: Record<string, { bg: string; border: string; text: string }> = {
  cyan: { bg: "bg-cyan-500/10", border: "border-cyan-500/20", text: "text-cyan-400" },
  violet: { bg: "bg-violet-500/10", border: "border-violet-500/20", text: "text-violet-400" },
  amber: { bg: "bg-amber-500/10", border: "border-amber-500/20", text: "text-amber-400" },
  rose: { bg: "bg-rose-500/10", border: "border-rose-500/20", text: "text-rose-400" },
};

function Features() {
  return (
    <div className="min-h-screen bg-[#09090B] text-white overflow-x-hidden">
      <div className="fixed inset-0 system-grid opacity-30 pointer-events-none" />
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
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] mb-8">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-white/50">system.features</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              <span className="text-white">Complete</span>
              <br />
              <AuroraText className="text-5xl sm:text-6xl lg:text-7xl font-bold">Feature Matrix</AuroraText>
            </h1>

            <p className="text-xl text-white/50 leading-relaxed max-w-2xl">
              Every capability you need to build, deploy, and scale intelligent 
              voice experiences at enterprise level.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature Categories */}
      {featureCategories.map((category, categoryIndex) => {
        const categoryColors = colorMap[category.color];
        return (
          <section key={category.id} className="relative py-20">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <div className="flex items-center gap-4 mb-2">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl ${categoryColors.bg} border ${categoryColors.border} flex items-center justify-center`}>
                      <category.icon className={`w-4 h-4 ${categoryColors.text}`} />
                    </div>
                    <span className="text-sm text-white/40 uppercase tracking-widest">
                      {category.title}
                    </span>
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
                </div>
              </motion.div>

              <div className="grid md:grid-cols-3 gap-5">
                {category.features.map((feature, i) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <NeuralModule className="h-full">
                      <div className="flex items-start justify-between mb-5">
                        <div className={`w-14 h-14 rounded-xl ${categoryColors.bg} border ${categoryColors.border} flex items-center justify-center`}>
                          <feature.icon className={`w-6 h-6 ${categoryColors.text}`} />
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
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Additional Features Grid */}
      <section className="relative py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-sm text-white/30 uppercase tracking-widest mb-4 block">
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
                className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all"
              >
                <div className="w-6 h-6 rounded-lg bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <span className="text-sm text-white/60">{feature}</span>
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
            className="text-center mb-14"
          >
            <span className="text-sm text-white/30 uppercase tracking-widest mb-4 block">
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
          >
            <SystemPanel className="overflow-hidden p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      <th className="text-left p-6 text-xs text-white/40 uppercase tracking-wider">Metric</th>
                      <th className="text-center p-6 font-semibold text-cyan-400">AskLena</th>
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
                              <div className="w-7 h-7 rounded-lg bg-emerald-500/15 flex items-center justify-center mx-auto">
                                <Check className="w-4 h-4 text-emerald-400" />
                              </div>
                            ) : (
                              <span className="text-white/30">—</span>
                            )
                          ) : (
                            <span className="text-white font-semibold">{row.asklena}</span>
                          )}
                        </td>
                        <td className="p-6 text-center text-white/40 text-sm">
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

      {/* CTA Section */}
      <section className="relative py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <SystemPanel className="p-12 md:p-20" glow>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
                Ready to Experience the Difference?
              </h2>
              <p className="text-lg text-white/50 max-w-xl mx-auto mb-10 leading-relaxed">
                Start your free trial today and see why teams choose AskLena.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/signup">
                  <MagneticHover strength={0.15}>
                    <SystemButton variant="primary" className="text-base px-10 py-4">
                      <span>Start Free Trial</span>
                      <ArrowRight className="w-4 h-4" />
                    </SystemButton>
                  </MagneticHover>
                </Link>
                <Link href="/pricing">
                  <MagneticHover strength={0.15}>
                    <SystemButton variant="default" className="text-base px-10 py-4">
                      View Pricing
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

export default Features;
