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
  Terminal,
  Zap,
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

const architectureLayers = [
  {
    icon: Mic,
    name: "Voice Input Layer",
    status: "active",
    metrics: { throughput: "10K/s", accuracy: "99.7%" },
    desc: "State-of-the-art speech recognition with noise cancellation"
  },
  {
    icon: Cpu,
    name: "Neural Processing",
    status: "active",
    metrics: { models: "GPT-5", latency: "23ms" },
    desc: "Context-aware AI understanding with real-time processing"
  },
  {
    icon: Database,
    name: "Knowledge Base",
    status: "active",
    metrics: { vectors: "1B+", sync: "real-time" },
    desc: "Vector database with semantic search capabilities"
  },
  {
    icon: Globe,
    name: "Edge Network",
    status: "active",
    metrics: { nodes: "200+", uptime: "99.99%" },
    desc: "Global edge deployment for minimal latency"
  },
];

const integrations = [
  { name: "Salesforce", category: "CRM" },
  { name: "HubSpot", category: "CRM" },
  { name: "Zendesk", category: "Support" },
  { name: "Intercom", category: "Support" },
  { name: "Slack", category: "Comm" },
  { name: "Teams", category: "Comm" },
  { name: "Twilio", category: "Telephony" },
  { name: "AWS", category: "Cloud" },
];

const capabilities = [
  {
    icon: Mic,
    title: "Voice Recognition",
    description: "State-of-the-art ASR with 99.7% accuracy across 100+ languages.",
    code: "voice.recognize()",
  },
  {
    icon: MessageSquare,
    title: "NLU Engine",
    description: "Context-aware AI that understands intent, sentiment, and nuance.",
    code: "nlp.understand()",
  },
  {
    icon: Phone,
    title: "Telephony",
    description: "Connect to any phone system with SIP, PSTN, and WebRTC support.",
    code: "telephony.connect()",
  },
  {
    icon: Code,
    title: "API First",
    description: "RESTful APIs and SDKs for seamless integration in any stack.",
    code: "api.request()",
  },
  {
    icon: Layers,
    title: "Multi-Agent",
    description: "Deploy and coordinate multiple AI agents across channels.",
    code: "agents.orchestrate()",
  },
  {
    icon: Settings,
    title: "Custom Training",
    description: "Fine-tune models on your data for domain-specific accuracy.",
    code: "model.train()",
  },
];

function Product() {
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
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span className="font-mono text-sm text-white/50">system.architecture</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              <span className="text-white">The Complete</span>
              <br />
              <span className="text-glow-blue">Voice AI Platform</span>
            </h1>

            <p className="text-xl text-white/50 leading-relaxed mb-10 max-w-2xl">
              From speech recognition to conversation intelligence — everything you need 
              to build world-class voice experiences.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/signup">
                <SystemButton variant="primary" className="text-base px-6 py-3">
                  <span>Start Building</span>
                  <ArrowRight className="w-4 h-4" />
                </SystemButton>
              </Link>
              <SystemButton variant="default" className="text-base px-6 py-3">
                <span>Documentation</span>
              </SystemButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* System Architecture Diagram */}
      <section className="relative py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="font-mono text-xs text-white/30 uppercase tracking-widest mb-4 block">
              // System Architecture
            </span>
            <h2 className="text-4xl font-bold">
              <span className="text-white">Platform</span>{" "}
              <span className="text-glow-violet">Layers</span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Architecture visualization */}
            <div className="space-y-4">
              {architectureLayers.map((layer, i) => (
                <motion.div
                  key={layer.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <SystemPanel className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center gap-6">
                      {/* Icon and name */}
                      <div className="flex items-center gap-4 md:w-1/3">
                        <div className="w-14 h-14 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                          <layer.icon className="w-6 h-6 text-blue-400" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">{layer.name}</h3>
                          <StatusIndicator status="online" label="Active" />
                        </div>
                      </div>
                      
                      {/* Description */}
                      <p className="text-sm text-white/50 md:w-1/3">{layer.desc}</p>
                      
                      {/* Metrics */}
                      <div className="flex gap-6 md:w-1/3 md:justify-end">
                        {Object.entries(layer.metrics).map(([key, val]) => (
                          <DataNode key={key} label={key} value={val} />
                        ))}
                      </div>
                    </div>
                    
                    {/* Connection line to next layer */}
                    {i < architectureLayers.length - 1 && (
                      <div className="absolute -bottom-4 left-1/2 w-px h-8 bg-gradient-to-b from-blue-500/30 to-transparent" />
                    )}
                  </SystemPanel>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="relative py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="font-mono text-xs text-white/30 uppercase tracking-widest mb-4 block">
              // Core Modules
            </span>
            <h2 className="text-4xl font-bold">
              <span className="text-white">System</span>{" "}
              <span className="text-glow-blue">Capabilities</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilities.map((cap, i) => (
              <NeuralModule key={cap.title} delay={i * 0.1}>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                    <cap.icon className="w-5 h-5 text-violet-400" />
                  </div>
                  <code className="font-mono text-xs text-cyan-400/60 bg-cyan-400/5 px-2 py-1 rounded">
                    {cap.code}
                  </code>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{cap.title}</h3>
                <p className="text-sm text-white/50">{cap.description}</p>
              </NeuralModule>
            ))}
          </div>
        </div>
      </section>

      {/* API Section */}
      <section className="relative py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="font-mono text-xs text-white/30 uppercase tracking-widest mb-4 block">
                // Developer API
              </span>
              <h2 className="text-4xl font-bold mb-6">
                <span className="text-white">Developer</span>{" "}
                <span className="text-glow-blue">First</span>
              </h2>
              <p className="text-lg text-white/50 mb-8 leading-relaxed">
                Build voice applications in minutes with our intuitive APIs.
                Comprehensive documentation, SDKs for every major language.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  "RESTful API with WebSocket support",
                  "SDKs for Python, Node.js, Go, Java",
                  "Real-time streaming support",
                  "Comprehensive webhook system",
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 rounded bg-emerald-500/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-emerald-400" />
                    </div>
                    <span className="text-white/70">{item}</span>
                  </motion.li>
                ))}
              </ul>

              <SystemButton variant="primary">
                <span>Explore API Docs</span>
                <ArrowRight className="w-4 h-4" />
              </SystemButton>
            </motion.div>

            {/* Code Preview */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SystemPanel variant="terminal" className="overflow-hidden">
                <div className="px-4 py-3 border-b border-white/[0.06] flex items-center gap-3">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  </div>
                  <span className="text-xs font-mono text-white/30">voice-agent.ts</span>
                </div>
                <pre className="p-6 text-sm font-mono overflow-x-auto">
                  <code className="text-white/80">
                    <span className="text-violet-400">import</span>
                    {" { AskLena } "}
                    <span className="text-violet-400">from</span>
                    {" "}
                    <span className="text-emerald-400">'@asklena/sdk'</span>
                    {"\n\n"}
                    <span className="text-blue-400">const</span>
                    {" agent = "}
                    <span className="text-violet-400">new</span>
                    {" AskLena({\n"}
                    {"  apiKey: process.env."}
                    <span className="text-cyan-400">ASKLENA_KEY</span>
                    {",\n"}
                    {"  model: "}
                    <span className="text-emerald-400">'voice-ultra'</span>
                    {"\n})\n\n"}
                    <span className="text-white/30">{"// Start voice session"}</span>
                    {"\n"}
                    <span className="text-blue-400">const</span>
                    {" session = "}
                    <span className="text-violet-400">await</span>
                    {" agent."}
                    <span className="text-yellow-400">createSession</span>
                    {"({\n"}
                    {"  language: "}
                    <span className="text-emerald-400">'en-US'</span>
                    {",\n"}
                    {"  voiceId: "}
                    <span className="text-emerald-400">'nova'</span>
                    {"\n})\n\n"}
                    {"session."}
                    <span className="text-yellow-400">start</span>
                    {"()"}
                  </code>
                </pre>
              </SystemPanel>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="relative py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="font-mono text-xs text-white/30 uppercase tracking-widest mb-4 block">
              // Integration Network
            </span>
            <h2 className="text-4xl font-bold">
              <span className="text-white">Connects to Your</span>{" "}
              <span className="text-glow-violet">Stack</span>
            </h2>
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
                className="neural-module p-6 cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-white/80 font-medium">{integration.name}</span>
                  <span className="font-mono text-xs text-white/30">{integration.category}</span>
                </div>
              </motion.div>
            ))}
          </div>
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
                Ready to Build?
              </h2>
              <p className="text-lg text-white/50 max-w-xl mx-auto mb-8">
                Get started with AskLena in minutes. Full API access included.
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
                    Contact Sales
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

export default Product;
