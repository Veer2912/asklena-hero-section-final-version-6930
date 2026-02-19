import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Link } from "wouter";
import { useRef, useState, useEffect, MouseEvent } from "react";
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
import { FloatingParticles, GradientBlobs, AnimatedGrid, ShimmerButton } from "../components/animated-elements";

const featureCategories = [
  {
    title: "Voice Processing",
    icon: Mic,
    color: "#0EA5E9",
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
    color: "#8B5CF6",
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
    color: "#10B981",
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
    color: "#F59E0B",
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

// Neural Network Feature Visualization
const FeatureNetwork = ({ category, categoryIndex }: { category: typeof featureCategories[0]; categoryIndex: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const [activeFeature, setActiveFeature] = useState<number | null>(null);
  const [pulsingLine, setPulsingLine] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setPulsingLine((prev) => (prev + 1) % 3);
    }, 1500);
    return () => clearInterval(interval);
  }, [isInView]);

  const CategoryIcon = category.icon;

  return (
    <div ref={containerRef} className="relative">
      {/* Background glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] rounded-full blur-3xl"
          style={{ background: `radial-gradient(circle, ${category.color}10 0%, transparent 60%)` }}
        />
      </motion.div>

      {/* Category header with orbital animation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="mb-12"
      >
        <div className="flex items-center gap-4">
          <motion.div
            className="relative w-14 h-14 rounded-xl flex items-center justify-center border"
            style={{
              backgroundColor: `${category.color}15`,
              borderColor: `${category.color}30`,
            }}
            animate={{
              boxShadow: [
                `0 0 0px ${category.color}00`,
                `0 0 25px ${category.color}40`,
                `0 0 0px ${category.color}00`,
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <CategoryIcon className="w-6 h-6" style={{ color: category.color }} />
            
            {/* Orbiting dots */}
            <motion.div
              className="absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              {[0, 120, 240].map((angle) => (
                <motion.div
                  key={angle}
                  className="absolute w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: category.color,
                    top: "50%",
                    left: "50%",
                    transform: `rotate(${angle}deg) translateX(32px) translateY(-50%)`,
                    boxShadow: `0 0 8px ${category.color}`,
                  }}
                />
              ))}
            </motion.div>
          </motion.div>
          <span
            className="text-sm uppercase tracking-widest font-medium"
            style={{ color: `${category.color}CC` }}
          >
            {category.title}
          </span>
        </div>
      </motion.div>

      {/* Features grid with connection lines */}
      <div className="relative">
        {/* Connection lines SVG */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block">
          <defs>
            <linearGradient id={`gradient-${categoryIndex}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={category.color} stopOpacity="0" />
              <stop offset="50%" stopColor={category.color} stopOpacity="0.4" />
              <stop offset="100%" stopColor={category.color} stopOpacity="0" />
            </linearGradient>
          </defs>

          {isInView && [0, 1].map((lineIndex) => {
            const startX = 33.3 * (lineIndex + 0.5);
            const endX = 33.3 * (lineIndex + 1.5);

            return (
              <g key={lineIndex}>
                <motion.line
                  x1={`${startX}%`}
                  y1="50%"
                  x2={`${endX}%`}
                  y2="50%"
                  stroke={`url(#gradient-${categoryIndex})`}
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: lineIndex * 0.2 }}
                />

                {/* Traveling pulse */}
                {pulsingLine === lineIndex && (
                  <motion.circle
                    r="4"
                    fill={category.color}
                    filter="url(#glow)"
                    initial={{
                      cx: `${startX}%`,
                      cy: "50%",
                      opacity: 0,
                    }}
                    animate={{
                      cx: [`${startX}%`, `${endX}%`],
                      opacity: [0, 1, 1, 0],
                    }}
                    transition={{
                      duration: 1,
                      ease: "easeInOut",
                    }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {category.features.map((feature, i) => {
            const FeatureIcon = feature.icon;
            const isActive = activeFeature === i;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                onMouseEnter={() => setActiveFeature(i)}
                onMouseLeave={() => setActiveFeature(null)}
                className="relative"
              >
                <motion.div
                  className={`relative p-6 rounded-2xl border backdrop-blur-sm transition-all duration-300 ${
                    isActive
                      ? "bg-white/[0.05] border-white/20"
                      : "bg-white/[0.02] border-white/10"
                  }`}
                  whileHover={{ y: -4, scale: 1.02 }}
                  style={{
                    borderColor: isActive ? `${category.color}50` : undefined,
                  }}
                >
                  {/* Top accent line */}
                  {isActive && (
                    <motion.div
                      className="absolute -top-px left-1/4 right-1/4 h-px"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${category.color}, transparent)`,
                      }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}

                  {/* Icon with pulse rings on hover */}
                  <div className="relative mb-5">
                    <motion.div
                      className="w-12 h-12 rounded-xl flex items-center justify-center border"
                      style={{
                        backgroundColor: `${category.color}15`,
                        borderColor: `${category.color}30`,
                      }}
                      animate={isActive ? {
                        boxShadow: [
                          `0 0 0px ${category.color}00`,
                          `0 0 20px ${category.color}50`,
                          `0 0 0px ${category.color}00`,
                        ],
                      } : {}}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <FeatureIcon className="w-5 h-5" style={{ color: category.color }} />
                    </motion.div>

                    {/* Pulse rings */}
                    {isActive && [0, 1].map((ring) => (
                      <motion.div
                        key={ring}
                        className="absolute inset-0 rounded-xl border"
                        style={{ borderColor: `${category.color}30` }}
                        initial={{ scale: 1, opacity: 0.5 }}
                        animate={{ scale: 1.8, opacity: 0 }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: ring * 0.5 }}
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <h3
                    className="text-lg font-semibold mb-3 transition-colors"
                    style={{ color: isActive ? category.color : "#fff" }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed mb-5">{feature.description}</p>

                  {/* Stats with animation */}
                  <div className="flex gap-6 pt-5 border-t border-white/[0.05]">
                    {feature.stats.map((stat, statIndex) => (
                      <motion.div
                        key={stat.label}
                        className="flex flex-col gap-1"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: i * 0.15 + statIndex * 0.1 }}
                      >
                        <span className="text-[11px] text-white/30 uppercase tracking-wider">{stat.label}</span>
                        <motion.span
                          className="text-sm font-medium"
                          style={{ color: isActive ? category.color : "rgba(255,255,255,0.7)" }}
                          animate={isActive ? { scale: [1, 1.05, 1] } : {}}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          {stat.value}
                        </motion.span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Additional Features Grid with staggered animation
const AdditionalFeaturesGrid = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  return (
    <div ref={containerRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {additionalFeatures.map((feature, i) => (
        <motion.div
          key={feature}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ delay: i * 0.05, duration: 0.4 }}
          whileHover={{ scale: 1.05, y: -2 }}
          className="group"
        >
          <div className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] hover:border-sky-500/30 transition-all cursor-pointer">
            <motion.div
              className="w-5 h-5 rounded-lg bg-emerald-500/15 flex items-center justify-center flex-shrink-0"
              whileHover={{
                scale: 1.2,
                backgroundColor: "rgba(16,185,129,0.3)",
              }}
            >
              <Check className="w-3 h-3 text-emerald-400" />
            </motion.div>
            <span className="text-sm text-white/60 group-hover:text-white/80 transition-colors">{feature}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

// Comparison Table with animated rows
const ComparisonTable = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  const rows = [
    { metric: "Speech Accuracy", asklena: "99.7%", others: "~95%" },
    { metric: "Latency", asklena: "<100ms", others: "200-500ms" },
    { metric: "Languages", asklena: "127", others: "20-50" },
    { metric: "Custom Training", asklena: true, others: false },
    { metric: "Edge Deployment", asklena: true, others: false },
    { metric: "SOC 2 Certified", asklena: true, others: "Varies" },
  ];

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      className="relative rounded-2xl bg-white/[0.02] border border-white/[0.08] overflow-hidden"
    >
      {/* Animated top border */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500 to-transparent"
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.06]">
              <th className="text-left p-6 text-xs text-white/40 uppercase tracking-wider">Metric</th>
              <th className="text-center p-6 font-semibold text-sky-400">AskLena</th>
              <th className="text-center p-6 text-xs text-white/40">Industry Avg</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <motion.tr
                key={row.metric}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                onMouseEnter={() => setHoveredRow(i)}
                onMouseLeave={() => setHoveredRow(null)}
                className={`${i !== rows.length - 1 ? "border-b border-white/[0.04]" : ""} ${
                  hoveredRow === i ? "bg-sky-500/5" : ""
                } transition-colors`}
              >
                <td className="p-6 text-white/60 text-sm">{row.metric}</td>
                <td className="p-6 text-center">
                  {typeof row.asklena === "boolean" ? (
                    row.asklena ? (
                      <motion.div
                        className="w-6 h-6 rounded-lg bg-emerald-500/15 flex items-center justify-center mx-auto"
                        animate={hoveredRow === i ? {
                          scale: [1, 1.2, 1],
                          boxShadow: ["0 0 0px rgba(16,185,129,0)", "0 0 15px rgba(16,185,129,0.5)", "0 0 0px rgba(16,185,129,0)"],
                        } : {}}
                        transition={{ duration: 1, repeat: hoveredRow === i ? Infinity : 0 }}
                      >
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      </motion.div>
                    ) : (
                      <span className="text-white/30">—</span>
                    )
                  ) : (
                    <motion.span
                      className="font-medium text-sky-400"
                      animate={hoveredRow === i ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      {row.asklena}
                    </motion.span>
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
                    <span className="text-sm text-white/40">{row.others}</span>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

function Features() {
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
      <section className="relative pt-32 pb-24">
        <FloatingParticles count={30} />

        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-4xl"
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
                <Zap className="w-4 h-4 text-sky-400" />
              </motion.div>
              <span className="text-sm text-white/50">system.features</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8"
            >
              <span className="text-white">Complete</span>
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
                Feature Matrix
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/50 leading-relaxed max-w-2xl"
            >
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
            <FeatureNetwork category={category} categoryIndex={categoryIndex} />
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
            <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
              Extended Capabilities
            </span>
            <h2 className="text-3xl font-bold text-white">
              Plus Much More
            </h2>
          </motion.div>

          <AdditionalFeaturesGrid />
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
            <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
              Benchmark Analysis
            </span>
            <h2 className="text-3xl font-bold text-white">
              Why AskLena
            </h2>
          </motion.div>

          <ComparisonTable />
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
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-white/50 mb-10 max-w-xl mx-auto">
              Join thousands of companies already using AskLena to power their voice experiences.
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
                  <span>Contact Sales</span>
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

export default Features;
