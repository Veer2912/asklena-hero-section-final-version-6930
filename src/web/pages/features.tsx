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
  Layers,
  Headphones,
  FileText,
  Bot,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { GlassCard, FeatureCard } from "../components/glass-card";

const featureCategories = [
  {
    title: "Voice Processing",
    description: "Industry-leading speech recognition and synthesis",
    features: [
      {
        icon: Mic,
        title: "Advanced Speech Recognition",
        description: "99.7% accuracy across 100+ languages with real-time processing. Handles accents, dialects, and background noise with ease.",
        accent: "blue" as const,
      },
      {
        icon: Headphones,
        title: "Natural Voice Synthesis",
        description: "50+ ultra-realistic voices with customizable tone, pace, and emotion. Create voices that match your brand identity.",
        accent: "violet" as const,
      },
      {
        icon: Clock,
        title: "Real-time Processing",
        description: "Sub-100ms latency for natural, flowing conversations. Edge-optimized for consistent global performance.",
        accent: "cyan" as const,
      },
    ],
  },
  {
    title: "AI Intelligence",
    description: "Context-aware understanding and response generation",
    features: [
      {
        icon: Brain,
        title: "Neural Understanding",
        description: "Advanced NLU that comprehends context, intent, sentiment, and nuance in every conversation.",
        accent: "violet" as const,
      },
      {
        icon: Bot,
        title: "Intelligent Agents",
        description: "Deploy AI agents that learn and improve from every interaction. Custom training on your domain.",
        accent: "blue" as const,
      },
      {
        icon: FileText,
        title: "Knowledge Integration",
        description: "Connect your knowledge bases, documents, and FAQs for accurate, informed responses.",
        accent: "cyan" as const,
      },
    ],
  },
  {
    title: "Enterprise Features",
    description: "Built for scale, security, and compliance",
    features: [
      {
        icon: Shield,
        title: "Enterprise Security",
        description: "SOC 2 Type II certified, GDPR compliant, with end-to-end encryption and audit logging.",
        accent: "blue" as const,
      },
      {
        icon: Globe,
        title: "Global Infrastructure",
        description: "200+ edge locations worldwide. 99.99% uptime SLA with automatic failover.",
        accent: "violet" as const,
      },
      {
        icon: Users,
        title: "Team Collaboration",
        description: "Role-based access control, team workspaces, and collaborative agent management.",
        accent: "cyan" as const,
      },
    ],
  },
  {
    title: "Analytics & Insights",
    description: "Deep visibility into every conversation",
    features: [
      {
        icon: BarChart3,
        title: "Real-time Analytics",
        description: "Live dashboards showing call volumes, resolution rates, sentiment, and key metrics.",
        accent: "cyan" as const,
      },
      {
        icon: Sparkles,
        title: "Conversation Intelligence",
        description: "AI-powered insights into customer behavior, common issues, and improvement opportunities.",
        accent: "violet" as const,
      },
      {
        icon: MessageSquare,
        title: "Call Transcription",
        description: "Automatic transcription with speaker diarization, searchable archives, and exports.",
        accent: "blue" as const,
      },
    ],
  },
];

const additionalFeatures = [
  "Multi-channel deployment",
  "Custom wake words",
  "Voice biometrics",
  "Sentiment analysis",
  "Intent detection",
  "Entity extraction",
  "Call recording",
  "Webhook integration",
  "A/B testing",
  "Version control",
  "Custom models",
  "API rate controls",
];

function Features() {
  return (
    <div className="min-h-screen bg-[#020203] text-white overflow-x-hidden">
      <div className="fixed inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="fixed inset-0 bg-radial pointer-events-none" />

      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 mb-8"
            >
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-white/70">Features</span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              Everything for
              <br />
              <span className="text-gradient-blue">voice excellence</span>
            </h1>

            <p className="text-xl text-white/60 leading-relaxed mb-12 max-w-2xl mx-auto">
              A comprehensive platform with every feature you need to build,
              deploy, and scale intelligent voice experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature Categories */}
      {featureCategories.map((category, categoryIndex) => (
        <section key={category.title} className="relative py-24">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <span className="text-sm uppercase tracking-widest text-white/40">
                  {category.title}
                </span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              </div>
              <p className="text-center text-white/50">{category.description}</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {category.features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="group relative rounded-2xl p-8 glass-card"
                >
                  {/* Icon */}
                  <div className="mb-6">
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                        feature.accent === "blue"
                          ? "bg-blue-500/20"
                          : feature.accent === "violet"
                          ? "bg-violet-500/20"
                          : "bg-cyan-500/20"
                      }`}
                    >
                      <feature.icon
                        className={`w-7 h-7 ${
                          feature.accent === "blue"
                            ? "text-blue-400"
                            : feature.accent === "violet"
                            ? "text-violet-400"
                            : "text-cyan-400"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Additional Features Grid */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">
              And so much <span className="text-gradient-violet">more</span>
            </h2>
            <p className="text-lg text-white/50 max-w-2xl mx-auto">
              Every feature you need to build exceptional voice experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {additionalFeatures.map((feature, i) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]"
              >
                <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-blue-400" />
                </div>
                <span className="text-white/70 text-sm">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="relative py-24">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">
              Why teams choose{" "}
              <span className="text-gradient-blue">AskLena</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard className="overflow-hidden p-0" hover={false}>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      <th className="text-left p-6 text-white/50 font-medium">
                        Feature
                      </th>
                      <th className="text-center p-6 text-white font-semibold">
                        AskLena
                      </th>
                      <th className="text-center p-6 text-white/50 font-medium">
                        Others
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { feature: "Speech Accuracy", asklena: "99.7%", others: "~95%" },
                      { feature: "Latency", asklena: "<100ms", others: "200-500ms" },
                      { feature: "Languages", asklena: "100+", others: "20-50" },
                      { feature: "Custom Training", asklena: true, others: false },
                      { feature: "Edge Deployment", asklena: true, others: false },
                      { feature: "SOC 2 Type II", asklena: true, others: "Varies" },
                    ].map((row, i) => (
                      <tr
                        key={row.feature}
                        className={
                          i !== 5 ? "border-b border-white/[0.06]" : ""
                        }
                      >
                        <td className="p-6 text-white/70">{row.feature}</td>
                        <td className="p-6 text-center">
                          {typeof row.asklena === "boolean" ? (
                            row.asklena ? (
                              <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
                                <Check className="w-4 h-4 text-green-400" />
                              </div>
                            ) : (
                              <span className="text-white/30">—</span>
                            )
                          ) : (
                            <span className="text-white font-semibold">
                              {row.asklena}
                            </span>
                          )}
                        </td>
                        <td className="p-6 text-center text-white/40">
                          {typeof row.others === "boolean" ? (
                            row.others ? (
                              <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
                                <Check className="w-4 h-4 text-green-400" />
                              </div>
                            ) : (
                              <span className="text-white/30">—</span>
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
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-violet-500/20 rounded-3xl blur-2xl opacity-50" />
            <GlassCard className="p-12 text-center" hover={false}>
              <h2 className="text-4xl font-bold mb-6">
                Experience the difference
              </h2>
              <p className="text-lg text-white/50 mb-8 max-w-xl mx-auto">
                See why leading companies trust AskLena for their voice AI
                needs.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/signup">
                  <motion.button
                    className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold flex items-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Start Free Trial
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
                <Link href="/contact">
                  <motion.button
                    className="px-8 py-4 rounded-xl glass border border-white/10 text-white font-semibold hover:bg-white/[0.06] transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Request Demo
                  </motion.button>
                </Link>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Features;
