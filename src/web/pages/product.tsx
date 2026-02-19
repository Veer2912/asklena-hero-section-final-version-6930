import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Mic,
  MessageSquare,
  Phone,
  Settings,
  Code,
  Layers,
  ArrowRight,
  Check,
  Cpu,
  Globe,
  Database,
  Lock,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { GlassCard, FeatureCard } from "../components/glass-card";

const capabilities = [
  {
    icon: Mic,
    title: "Voice Recognition",
    description: "State-of-the-art ASR with 99.7% accuracy across 100+ languages.",
  },
  {
    icon: MessageSquare,
    title: "Natural Language Understanding",
    description: "Context-aware AI that understands intent, sentiment, and nuance.",
  },
  {
    icon: Phone,
    title: "Telephony Integration",
    description: "Connect to any phone system with SIP, PSTN, and WebRTC support.",
  },
  {
    icon: Code,
    title: "Developer-First APIs",
    description: "RESTful APIs and SDKs for seamless integration in any stack.",
  },
  {
    icon: Layers,
    title: "Multi-Agent Orchestration",
    description: "Deploy and coordinate multiple AI agents across channels.",
  },
  {
    icon: Settings,
    title: "Custom Training",
    description: "Fine-tune models on your data for domain-specific accuracy.",
  },
];

const integrations = [
  { name: "Salesforce", category: "CRM" },
  { name: "HubSpot", category: "CRM" },
  { name: "Zendesk", category: "Support" },
  { name: "Intercom", category: "Support" },
  { name: "Slack", category: "Communication" },
  { name: "Microsoft Teams", category: "Communication" },
  { name: "Twilio", category: "Telephony" },
  { name: "AWS Connect", category: "Cloud" },
];

const architectureFeatures = [
  {
    icon: Cpu,
    title: "Edge Computing",
    description: "Process voice data at the edge for minimal latency and maximum privacy.",
  },
  {
    icon: Globe,
    title: "Global Infrastructure",
    description: "200+ edge locations worldwide ensure consistent performance everywhere.",
  },
  {
    icon: Database,
    title: "Real-time Sync",
    description: "Instant synchronization across all channels and devices.",
  },
  {
    icon: Lock,
    title: "Zero-Trust Security",
    description: "End-to-end encryption with SOC 2 Type II compliance.",
  },
];

function Product() {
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
              <Layers className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-white/70">Product Overview</span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              The complete
              <br />
              <span className="text-gradient-blue">voice AI platform</span>
            </h1>

            <p className="text-xl text-white/60 leading-relaxed mb-12 max-w-2xl mx-auto">
              From speech recognition to conversation intelligence, AskLena
              provides everything you need to build world-class voice
              experiences.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/signup">
                <motion.button
                  className="group px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold flex items-center gap-3"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Start Building
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </Link>
              <motion.button
                className="px-8 py-4 rounded-xl glass border border-white/10 text-white font-semibold hover:bg-white/[0.06] transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Documentation
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Platform Architecture */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">
              Built for <span className="text-gradient-violet">scale</span>
            </h2>
            <p className="text-lg text-white/50 max-w-2xl mx-auto">
              Enterprise-grade architecture designed for reliability,
              performance, and security.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {architectureFeatures.map((feature, i) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={i * 0.1}
                accentColor={i % 3 === 0 ? "blue" : i % 3 === 1 ? "violet" : "cyan"}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">
              Core <span className="text-gradient-blue">Capabilities</span>
            </h2>
            <p className="text-lg text-white/50 max-w-2xl mx-auto">
              A comprehensive suite of voice AI technologies working in harmony.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((capability, i) => (
              <FeatureCard
                key={capability.title}
                icon={capability.icon}
                title={capability.title}
                description={capability.description}
                delay={i * 0.1}
                accentColor={i % 3 === 0 ? "blue" : i % 3 === 1 ? "violet" : "cyan"}
              />
            ))}
          </div>
        </div>
      </section>

      {/* API Section */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">
                Developer-first <span className="text-gradient-blue">APIs</span>
              </h2>
              <p className="text-lg text-white/50 mb-8 leading-relaxed">
                Build voice applications in minutes with our intuitive APIs.
                Comprehensive documentation, SDKs for every major language, and
                a supportive developer community.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  "RESTful API with WebSocket support",
                  "SDKs for Python, Node.js, Go, Java",
                  "Comprehensive webhook system",
                  "Real-time streaming support",
                  "Detailed error handling",
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <Check className="w-4 h-4 text-blue-400" />
                    </div>
                    <span className="text-white/70">{item}</span>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore API Docs
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>

            {/* Code Preview */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-0 overflow-hidden" hover={false}>
                <div className="px-4 py-3 border-b border-white/[0.06] flex items-center gap-3">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-sm text-white/40 font-mono">
                    voice-agent.ts
                  </span>
                </div>
                <pre className="p-6 text-sm font-mono overflow-x-auto">
                  <code className="text-white/80">
                    <span className="text-violet-400">import</span>
                    {" { AskLena } "}
                    <span className="text-violet-400">from</span>
                    {" "}
                    <span className="text-green-400">'@asklena/sdk'</span>
                    {"\n\n"}
                    <span className="text-blue-400">const</span>
                    {" agent = "}
                    <span className="text-violet-400">new</span>
                    {" AskLena({\n"}
                    {"  apiKey: process.env."}
                    <span className="text-cyan-400">ASKLENA_KEY</span>
                    {",\n"}
                    {"  model: "}
                    <span className="text-green-400">'voice-ultra'</span>
                    {"\n})\n\n"}
                    <span className="text-white/40">
                      {"// Start voice conversation"}
                    </span>
                    {"\n"}
                    <span className="text-blue-400">const</span>
                    {" session = "}
                    <span className="text-violet-400">await</span>
                    {" agent."}
                    <span className="text-yellow-400">createSession</span>
                    {"({\n"}
                    {"  language: "}
                    <span className="text-green-400">'en-US'</span>
                    {",\n"}
                    {"  voiceId: "}
                    <span className="text-green-400">'nova'</span>
                    {",\n"}
                    {"  onMessage: (msg) => {\n"}
                    {"    console.log(msg.transcript)\n"}
                    {"  }\n})\n\n"}
                    {"session."}
                    <span className="text-yellow-400">start</span>
                    {"()"}
                  </code>
                </pre>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">
              Connects with your{" "}
              <span className="text-gradient-violet">entire stack</span>
            </h2>
            <p className="text-lg text-white/50 max-w-2xl mx-auto">
              Pre-built integrations with the tools you already use.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {integrations.map((integration, i) => (
              <motion.div
                key={integration.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="glass-card p-6 text-center cursor-pointer"
              >
                <div className="text-lg font-semibold text-white mb-1">
                  {integration.name}
                </div>
                <div className="text-sm text-white/40">{integration.category}</div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-8 text-white/40"
          >
            + 50 more integrations available
          </motion.p>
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
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-blue-500/20 rounded-3xl blur-2xl opacity-50" />
            <GlassCard className="p-12 text-center" hover={false}>
              <h2 className="text-4xl font-bold mb-6">
                Ready to get started?
              </h2>
              <p className="text-lg text-white/50 mb-8 max-w-xl mx-auto">
                Build your first voice agent in minutes. No credit card
                required.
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
                    Contact Sales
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

export default Product;
