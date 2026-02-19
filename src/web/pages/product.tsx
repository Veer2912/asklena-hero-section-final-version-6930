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
  AuroraText,
  MagneticHover,
} from "../components/system/SystemComponents";

const architectureLayers = [
  {
    icon: Mic,
    name: "Voice Input Layer",
    status: "active",
    metrics: { throughput: "10K/s", accuracy: "99.7%" },
    desc: "State-of-the-art speech recognition with noise cancellation",
    color: "cyan",
  },
  {
    icon: Cpu,
    name: "Neural Processing",
    status: "active",
    metrics: { models: "GPT-5", latency: "23ms" },
    desc: "Context-aware AI understanding with real-time processing",
    color: "violet",
  },
  {
    icon: Database,
    name: "Knowledge Base",
    status: "active",
    metrics: { vectors: "1B+", sync: "real-time" },
    desc: "Vector database with semantic search capabilities",
    color: "amber",
  },
  {
    icon: Globe,
    name: "Edge Network",
    status: "active",
    metrics: { nodes: "200+", uptime: "99.99%" },
    desc: "Global edge deployment for minimal latency",
    color: "emerald",
  },
];

const capabilities = [
  {
    icon: Mic,
    title: "Voice Recognition",
    description: "State-of-the-art ASR with 99.7% accuracy across 100+ languages.",
    code: "voice.recognize()",
    color: "cyan",
  },
  {
    icon: MessageSquare,
    title: "NLU Engine",
    description: "Context-aware AI that understands intent, sentiment, and nuance.",
    code: "nlp.understand()",
    color: "violet",
  },
  {
    icon: Phone,
    title: "Telephony",
    description: "Connect to any phone system with SIP, PSTN, and WebRTC support.",
    code: "telephony.connect()",
    color: "rose",
  },
  {
    icon: Code,
    title: "API First",
    description: "RESTful APIs and SDKs for seamless integration in any stack.",
    code: "api.request()",
    color: "amber",
  },
  {
    icon: Layers,
    title: "Multi-Agent",
    description: "Deploy and coordinate multiple AI agents across channels.",
    code: "agents.orchestrate()",
    color: "cyan",
  },
  {
    icon: Settings,
    title: "Custom Training",
    description: "Fine-tune models on your data for domain-specific accuracy.",
    code: "model.train()",
    color: "violet",
  },
];

const colorMap: Record<string, { bg: string; border: string; text: string }> = {
  cyan: { bg: "bg-cyan-500/10", border: "border-cyan-500/20", text: "text-cyan-400" },
  violet: { bg: "bg-violet-500/10", border: "border-violet-500/20", text: "text-violet-400" },
  amber: { bg: "bg-amber-500/10", border: "border-amber-500/20", text: "text-amber-400" },
  emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/20", text: "text-emerald-400" },
  rose: { bg: "bg-rose-500/10", border: "border-rose-500/20", text: "text-rose-400" },
};

function Product() {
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
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-white/50">system.architecture</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              <span className="text-white">The Complete</span>
              <br />
              <AuroraText className="text-5xl sm:text-6xl lg:text-7xl font-bold">Voice AI Platform</AuroraText>
            </h1>

            <p className="text-xl text-white/50 leading-relaxed mb-10 max-w-2xl">
              From speech recognition to conversation intelligence — everything you need 
              to build world-class voice experiences.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/signup">
                <MagneticHover strength={0.15}>
                  <SystemButton variant="primary" className="text-base px-7 py-3.5">
                    <span>Start Building</span>
                    <ArrowRight className="w-4 h-4" />
                  </SystemButton>
                </MagneticHover>
              </Link>
              <MagneticHover strength={0.15}>
                <SystemButton variant="default" className="text-base px-7 py-3.5">
                  <span>Documentation</span>
                </SystemButton>
              </MagneticHover>
            </div>
          </motion.div>
        </div>
      </section>

      {/* System Architecture */}
      <section className="relative py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="text-sm text-white/30 uppercase tracking-widest mb-4 block">
              System Architecture
            </span>
            <h2 className="text-4xl font-bold">
              <span className="text-white">Platform </span>
              <span className="text-glow-violet">Layers</span>
            </h2>
          </motion.div>

          <div className="space-y-5">
            {architectureLayers.map((layer, i) => {
              const colors = colorMap[layer.color];
              return (
                <motion.div
                  key={layer.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <SystemPanel className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center gap-6">
                      <div className="flex items-center gap-5 md:w-1/3">
                        <div className={`w-14 h-14 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center`}>
                          <layer.icon className={`w-6 h-6 ${colors.text}`} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">{layer.name}</h3>
                          <StatusIndicator status="online" label="Active" />
                        </div>
                      </div>
                      
                      <p className="text-sm text-white/50 md:w-1/3">{layer.desc}</p>
                      
                      <div className="flex gap-8 md:w-1/3 md:justify-end">
                        {Object.entries(layer.metrics).map(([key, val]) => (
                          <DataNode key={key} label={key} value={val} />
                        ))}
                      </div>
                    </div>
                  </SystemPanel>
                </motion.div>
              );
            })}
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
            <span className="text-sm text-white/30 uppercase tracking-widest mb-4 block">
              Core Modules
            </span>
            <h2 className="text-4xl font-bold">
              <span className="text-white">System </span>
              <span className="text-glow-cyan">Capabilities</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map((cap, i) => {
              const colors = colorMap[cap.color];
              return (
                <NeuralModule key={cap.title} delay={i * 0.1}>
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-14 h-14 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center`}>
                      <cap.icon className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <code className="text-xs text-cyan-400/60 bg-cyan-400/5 px-3 py-1.5 rounded-lg font-mono">
                      {cap.code}
                    </code>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{cap.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{cap.description}</p>
                </NeuralModule>
              );
            })}
          </div>
        </div>
      </section>

      {/* API Section */}
      <section className="relative py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm text-white/30 uppercase tracking-widest mb-4 block">
                Developer API
              </span>
              <h2 className="text-4xl font-bold mb-6">
                <span className="text-white">Developer </span>
                <span className="text-glow-cyan">First</span>
              </h2>
              <p className="text-lg text-white/50 mb-8 leading-relaxed">
                Build voice applications in minutes with our intuitive APIs.
                Comprehensive documentation, SDKs for every major language.
              </p>

              <ul className="space-y-4 mb-10">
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
                    className="flex items-center gap-4"
                  >
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/15 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <span className="text-white/70">{item}</span>
                  </motion.li>
                ))}
              </ul>

              <MagneticHover strength={0.15}>
                <SystemButton variant="primary">
                  <span>Explore API Docs</span>
                  <ArrowRight className="w-4 h-4" />
                </SystemButton>
              </MagneticHover>
            </motion.div>

            {/* Code Preview */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SystemPanel variant="terminal" className="overflow-hidden">
                <div className="px-5 py-4 border-b border-white/[0.06] flex items-center gap-3">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/60" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
                  </div>
                  <span className="text-xs text-white/30">voice-agent.ts</span>
                </div>
                <pre className="p-6 text-sm font-mono overflow-x-auto">
                  <code className="text-white/80">
                    <span className="text-violet-400">import</span>
                    {" { AskLena } "}
                    <span className="text-violet-400">from</span>
                    {" "}
                    <span className="text-emerald-400">'@asklena/sdk'</span>
                    {"\n\n"}
                    <span className="text-cyan-400">const</span>
                    {" agent = "}
                    <span className="text-violet-400">new</span>
                    {" AskLena({\n"}
                    {"  apiKey: process.env."}
                    <span className="text-amber-400">ASKLENA_KEY</span>
                    {",\n"}
                    {"  model: "}
                    <span className="text-emerald-400">'voice-ultra'</span>
                    {"\n})\n\n"}
                    <span className="text-white/30">{"// Start voice session"}</span>
                    {"\n"}
                    <span className="text-cyan-400">const</span>
                    {" session = "}
                    <span className="text-violet-400">await</span>
                    {" agent."}
                    <span className="text-amber-400">createSession</span>
                    {"({\n"}
                    {"  language: "}
                    <span className="text-emerald-400">'en-US'</span>
                    {",\n"}
                    {"  voice: "}
                    <span className="text-emerald-400">'nova'</span>
                    {"\n})"}
                  </code>
                </pre>
              </SystemPanel>
            </motion.div>
          </div>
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
                Start Building Today
              </h2>
              <p className="text-lg text-white/50 max-w-xl mx-auto mb-10 leading-relaxed">
                Get started with our free tier. No credit card required.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/signup">
                  <MagneticHover strength={0.15}>
                    <SystemButton variant="primary" className="text-base px-10 py-4">
                      <span>Get Started Free</span>
                      <ArrowRight className="w-4 h-4" />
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

export default Product;
