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
  Terminal,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

const architectureLayers = [
  {
    icon: Mic,
    name: "Voice Input Layer",
    metrics: { throughput: "10K/s", accuracy: "99.7%" },
    desc: "State-of-the-art speech recognition with noise cancellation",
  },
  {
    icon: Cpu,
    name: "Neural Processing",
    metrics: { models: "GPT-5", latency: "23ms" },
    desc: "Context-aware AI understanding with real-time processing",
  },
  {
    icon: Database,
    name: "Knowledge Base",
    metrics: { vectors: "1B+", sync: "real-time" },
    desc: "Vector database with semantic search capabilities",
  },
  {
    icon: Globe,
    name: "Edge Network",
    metrics: { nodes: "200+", uptime: "99.99%" },
    desc: "Global edge deployment for minimal latency",
  },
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

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function Product() {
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
              <Terminal className="w-4 h-4 text-indigo-400" />
              <span className="text-sm text-white/50">system.architecture</span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              <span className="text-white">The Complete</span>
              <br />
              <span className="text-indigo-400">Voice AI Platform</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-xl text-white/50 leading-relaxed mb-10 max-w-2xl">
              From speech recognition to conversation intelligence — everything you need 
              to build world-class voice experiences.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link href="/signup">
                <motion.button
                  className="system-button system-button-primary text-base px-8 py-4"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Start Building</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
              <motion.button
                className="system-button text-base px-8 py-4"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Documentation</span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* System Architecture */}
      <section className="relative py-24 border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="text-sm text-indigo-400/80 uppercase tracking-widest mb-4 block">
              System Architecture
            </span>
            <h2 className="text-4xl font-bold text-white">
              Platform Layers
            </h2>
          </motion.div>

          <div className="space-y-4">
            {architectureLayers.map((layer, i) => (
              <motion.div
                key={layer.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="system-panel p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  {/* Icon & Name */}
                  <div className="flex items-center gap-5 md:w-1/3">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                      <layer.icon className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-white truncate">{layer.name}</h3>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 6px rgba(52,211,153,0.5)" }} />
                        <span className="text-xs text-white/40">Active</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Description */}
                  <p className="text-sm text-white/50 md:w-1/3">{layer.desc}</p>
                  
                  {/* Metrics - FIXED LAYOUT */}
                  <div className="flex gap-8 md:w-1/3 md:justify-end">
                    {Object.entries(layer.metrics).map(([key, val]) => (
                      <div key={key} className="flex flex-col gap-1">
                        <span className="text-xs text-white/40 uppercase tracking-wider">{key}</span>
                        <span className="text-sm font-semibold text-indigo-400">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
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
            <span className="text-sm text-indigo-400/80 uppercase tracking-widest mb-4 block">
              Core Modules
            </span>
            <h2 className="text-4xl font-bold text-white">
              System Capabilities
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="neural-module"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <cap.icon className="w-5 h-5 text-indigo-400" />
                  </div>
                  <code className="text-xs text-indigo-400/60 bg-indigo-400/5 px-3 py-1.5 rounded-lg font-mono">
                    {cap.code}
                  </code>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{cap.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{cap.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* API Section */}
      <section className="relative py-24 border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm text-indigo-400/80 uppercase tracking-widest mb-4 block">
                Developer API
              </span>
              <h2 className="text-4xl font-bold mb-6 text-white">
                Developer First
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
                    <div className="w-5 h-5 rounded-lg bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-emerald-400" />
                    </div>
                    <span className="text-white/70">{item}</span>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                className="system-button system-button-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Explore API Docs</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>

            {/* Code Preview */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-xl bg-[#0a0a0a] border border-white/[0.08] overflow-hidden"
            >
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
                  <span className="text-indigo-400">import</span>
                  {" { AskLena } "}
                  <span className="text-indigo-400">from</span>
                  {" "}
                  <span className="text-emerald-400">'@asklena/sdk'</span>
                  {"\n\n"}
                  <span className="text-indigo-400">const</span>
                  {" agent = "}
                  <span className="text-indigo-400">new</span>
                  {" AskLena({\n"}
                  {"  apiKey: process.env."}
                  <span className="text-amber-400">ASKLENA_KEY</span>
                  {",\n"}
                  {"  model: "}
                  <span className="text-emerald-400">'voice-ultra'</span>
                  {"\n})\n\n"}
                  <span className="text-indigo-400">await</span>
                  {" agent."}
                  <span className="text-amber-400">listen</span>
                  {"()\n"}
                  <span className="text-indigo-400">await</span>
                  {" agent."}
                  <span className="text-amber-400">respond</span>
                  {"()"}
                </code>
              </pre>
            </motion.div>
          </div>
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
              Start Building Today
            </h2>
            <p className="text-lg text-white/50 max-w-xl mx-auto leading-relaxed mb-10">
              Get started with our free tier. No credit card required.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/signup">
                <motion.button
                  className="system-button system-button-primary text-base px-10 py-4"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Create Account</span>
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

export default Product;
