import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Link } from "wouter";
import { useRef, useState, useEffect, MouseEvent } from "react";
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
  Zap,
  Activity,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { FloatingParticles, GradientBlobs, AnimatedGrid, DataFlowLine, Tilt3DCard, GlowingCard, ShimmerButton, AnimatedCounter } from "../components/animated-elements";

const architectureLayers = [
  {
    icon: Mic,
    name: "Voice Input Layer",
    metrics: { throughput: "10K/s", accuracy: "99.7%" },
    desc: "State-of-the-art speech recognition with noise cancellation",
    color: "#0EA5E9",
  },
  {
    icon: Cpu,
    name: "Neural Processing",
    metrics: { models: "GPT-5", latency: "23ms" },
    desc: "Context-aware AI understanding with real-time processing",
    color: "#8B5CF6",
  },
  {
    icon: Database,
    name: "Knowledge Base",
    metrics: { vectors: "1B+", sync: "real-time" },
    desc: "Vector database with semantic search capabilities",
    color: "#10B981",
  },
  {
    icon: Globe,
    name: "Edge Network",
    metrics: { nodes: "200+", uptime: "99.99%" },
    desc: "Global edge deployment for minimal latency",
    color: "#F59E0B",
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

// Animated Architecture Diagram Component
const ArchitectureDiagram = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const [activeLayer, setActiveLayer] = useState(0);
  const [dataFlowActive, setDataFlowActive] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    setDataFlowActive(true);
    const interval = setInterval(() => {
      setActiveLayer((prev) => (prev + 1) % architectureLayers.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <div ref={containerRef} className="relative py-12">
      {/* Background glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-sky-500/5 blur-3xl" />
      </motion.div>

      {/* Architecture layers */}
      <div className="relative space-y-4">
        {architectureLayers.map((layer, i) => {
          const isActive = activeLayer === i;
          const Icon = layer.icon;

          return (
            <motion.div
              key={layer.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              onClick={() => setActiveLayer(i)}
              className="cursor-pointer"
            >
              <Tilt3DCard className="w-full">
                <motion.div
                  className={`relative p-6 rounded-2xl border transition-all duration-500 ${
                    isActive
                      ? "bg-gradient-to-r from-sky-500/10 to-transparent border-sky-500/40"
                      : "bg-white/[0.02] border-white/10 hover:border-white/20"
                  }`}
                  animate={isActive ? {
                    boxShadow: [
                      `0 0 0px ${layer.color}00`,
                      `0 0 30px ${layer.color}40`,
                      `0 0 0px ${layer.color}00`,
                    ],
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {/* Active indicator line */}
                  {isActive && (
                    <motion.div
                      className="absolute -top-px left-0 right-0 h-px"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${layer.color}, transparent)`,
                      }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                  )}

                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    {/* Icon & Name */}
                    <div className="flex items-center gap-5 md:w-1/3">
                      <motion.div
                        className={`w-14 h-14 rounded-xl flex items-center justify-center relative ${
                          isActive ? "bg-sky-500/20" : "bg-sky-500/10"
                        } border border-sky-500/30`}
                        animate={isActive ? {
                          scale: [1, 1.1, 1],
                        } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Icon className="w-6 h-6 text-sky-400" />
                        
                        {/* Orbiting particles when active */}
                        {isActive && (
                          <motion.div
                            className="absolute inset-0"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                          >
                            {[0, 120, 240].map((angle) => (
                              <motion.div
                                key={angle}
                                className="absolute w-1.5 h-1.5 rounded-full bg-sky-400"
                                style={{
                                  top: "50%",
                                  left: "50%",
                                  transform: `rotate(${angle}deg) translateX(35px) translateY(-50%)`,
                                  boxShadow: "0 0 8px rgba(14,165,233,0.8)",
                                }}
                              />
                            ))}
                          </motion.div>
                        )}
                      </motion.div>
                      <div className="min-w-0">
                        <h3 className={`text-lg font-semibold transition-colors ${isActive ? "text-sky-400" : "text-white"}`}>
                          {layer.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <motion.div
                            className="w-2 h-2 rounded-full bg-emerald-400"
                            animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            style={{ boxShadow: "0 0 8px rgba(52,211,153,0.6)" }}
                          />
                          <span className="text-xs text-white/40">Active</span>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-white/50 md:w-1/3">{layer.desc}</p>

                    {/* Metrics with counting animation */}
                    <div className="flex gap-8 md:w-1/3 md:justify-end">
                      {Object.entries(layer.metrics).map(([key, val]) => (
                        <div key={key} className="flex flex-col gap-1">
                          <span className="text-xs text-white/40 uppercase tracking-wider">{key}</span>
                          <motion.span
                            className={`text-sm font-semibold ${isActive ? "text-sky-400" : "text-white/70"}`}
                            animate={isActive ? { scale: [1, 1.05, 1] } : {}}
                            transition={{ duration: 1, repeat: Infinity }}
                          >
                            {val}
                          </motion.span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Data flow animation between layers */}
                  {isActive && i < architectureLayers.length - 1 && (
                    <motion.div
                      className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      {[0, 1, 2].map((dot) => (
                        <motion.div
                          key={dot}
                          className="w-1.5 h-1.5 rounded-full bg-sky-400 mb-1"
                          animate={{
                            y: [0, 8],
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: 0.8,
                            repeat: Infinity,
                            delay: dot * 0.2,
                          }}
                        />
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              </Tilt3DCard>
            </motion.div>
          );
        })}
      </div>

      {/* Floating particles around diagram */}
      <FloatingParticles count={15} />
    </div>
  );
};

// Animated Code Preview Component
const AnimatedCodePreview = () => {
  const [currentLine, setCurrentLine] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });

  const codeLines = [
    { text: "import", highlight: "sky", rest: " { AskLena } ", from: "from", path: "'@asklena/sdk'" },
    { text: "", highlight: "", rest: "", from: "", path: "" },
    { text: "const", highlight: "sky", rest: " agent = ", new: "new", class: " AskLena({" },
    { text: "  apiKey:", highlight: "white", rest: " process.env.", env: "ASKLENA_KEY", comma: "," },
    { text: "  model:", highlight: "white", rest: " ", value: "'voice-ultra'" },
    { text: "})", highlight: "", rest: "", from: "", path: "" },
    { text: "", highlight: "", rest: "", from: "", path: "" },
    { text: "await", highlight: "sky", rest: " agent.", method: "listen", call: "()" },
    { text: "await", highlight: "sky", rest: " agent.", method: "respond", call: "()" },
  ];

  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setCurrentLine((prev) => (prev < codeLines.length - 1 ? prev + 1 : prev));
    }, 300);
    return () => clearInterval(interval);
  }, [isInView, codeLines.length]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      {/* Glow effect behind */}
      <motion.div
        className="absolute -inset-4 rounded-2xl bg-sky-500/10 blur-xl"
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="relative rounded-xl bg-[#0a0a0a] border border-white/[0.08] overflow-hidden">
        {/* Window controls */}
        <div className="px-5 py-4 border-b border-white/[0.06] flex items-center gap-3">
          <div className="flex gap-2">
            <motion.div
              className="w-3 h-3 rounded-full bg-rose-500/60"
              whileHover={{ scale: 1.2, backgroundColor: "rgb(244 63 94)" }}
            />
            <motion.div
              className="w-3 h-3 rounded-full bg-amber-500/60"
              whileHover={{ scale: 1.2, backgroundColor: "rgb(245 158 11)" }}
            />
            <motion.div
              className="w-3 h-3 rounded-full bg-emerald-500/60"
              whileHover={{ scale: 1.2, backgroundColor: "rgb(16 185 129)" }}
            />
          </div>
          <span className="text-xs text-white/30">voice-agent.ts</span>
          
          {/* Animated typing indicator */}
          <motion.div
            className="ml-auto flex items-center gap-1"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Activity className="w-3 h-3 text-emerald-400" />
            <span className="text-[10px] text-emerald-400/70">Live</span>
          </motion.div>
        </div>

        {/* Code content */}
        <pre className="p-6 text-sm font-mono overflow-x-auto min-h-[280px]">
          <code className="text-white/80">
            {codeLines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={i <= currentLine ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.3 }}
                className="flex items-center"
              >
                {/* Line number */}
                <span className="w-6 text-white/20 text-right mr-4 select-none">{i + 1}</span>
                
                {/* Code content */}
                <span>
                  {line.text && <span className="text-sky-400">{line.text}</span>}
                  {line.rest && <span className="text-white/80">{line.rest}</span>}
                  {line.from && <span className="text-sky-400"> {line.from} </span>}
                  {line.path && <span className="text-emerald-400">{line.path}</span>}
                  {line.new && <span className="text-sky-400">{line.new}</span>}
                  {line.class && <span className="text-white/80">{line.class}</span>}
                  {line.env && <span className="text-amber-400">{line.env}</span>}
                  {line.comma && <span className="text-white/80">{line.comma}</span>}
                  {line.value && <span className="text-emerald-400">{line.value}</span>}
                  {line.method && <span className="text-amber-400">{line.method}</span>}
                  {line.call && <span className="text-white/80">{line.call}</span>}
                </span>

                {/* Cursor on current line */}
                {i === currentLine && (
                  <motion.span
                    className="w-2 h-5 bg-sky-400 ml-0.5"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  />
                )}
              </motion.div>
            ))}
          </code>
        </pre>

        {/* Bottom status bar */}
        <div className="px-5 py-2 border-t border-white/[0.06] flex items-center justify-between">
          <span className="text-[10px] text-white/30">TypeScript • UTF-8</span>
          <motion.div
            className="flex items-center gap-2"
            animate={{ opacity: currentLine >= codeLines.length - 1 ? 1 : 0.3 }}
          >
            <Check className="w-3 h-3 text-emerald-400" />
            <span className="text-[10px] text-emerald-400/70">Ready to deploy</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

// Capability Card with 3D effect
const CapabilityCard = ({ cap, index }: { cap: typeof capabilities[0]; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    rotateY.set(((e.clientX - centerX) / (rect.width / 2)) * 8);
    rotateX.set(-((e.clientY - centerY) / (rect.height / 2)) * 8);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  const Icon = cap.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
      }}
      className="relative"
    >
      {/* Spotlight */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: `radial-gradient(300px circle at ${mouseX.get()}px ${mouseY.get()}px, rgba(14,165,233,0.15), transparent 40%)`,
          }}
        />
      )}

      <div className={`relative p-6 rounded-2xl border transition-all duration-300 ${
        isHovered
          ? "bg-sky-500/[0.08] border-sky-500/40"
          : "bg-white/[0.02] border-white/10"
      }`}>
        {/* Top glow line on hover */}
        {isHovered && (
          <motion.div
            className="absolute -top-px left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-sky-500 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}

        <div className="flex items-start justify-between mb-5">
          <motion.div
            className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              isHovered ? "bg-sky-500/20" : "bg-sky-500/10"
            } border border-sky-500/20`}
            animate={isHovered ? {
              boxShadow: ["0 0 0px rgba(14,165,233,0)", "0 0 20px rgba(14,165,233,0.4)", "0 0 0px rgba(14,165,233,0)"],
            } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Icon className="w-5 h-5 text-sky-400" />
          </motion.div>
          <motion.code
            className="text-xs text-sky-400/60 bg-sky-400/5 px-3 py-1.5 rounded-lg font-mono"
            animate={isHovered ? { 
              backgroundColor: "rgba(14,165,233,0.1)",
              color: "rgba(14,165,233,0.9)",
            } : {}}
          >
            {cap.code}
          </motion.code>
        </div>
        <h3 className={`text-lg font-semibold mb-2 transition-colors ${isHovered ? "text-sky-400" : "text-white"}`}>
          {cap.title}
        </h3>
        <p className="text-sm text-white/50 leading-relaxed">{cap.description}</p>
      </div>
    </motion.div>
  );
};

// Main Product Page
function Product() {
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
        <FloatingParticles count={25} />
        
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Terminal className="w-4 h-4 text-sky-400" />
              </motion.div>
              <span className="text-sm text-white/50">system.architecture</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8"
            >
              <span className="text-white">The Complete</span>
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
                Voice AI Platform
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/50 leading-relaxed mb-10 max-w-2xl"
            >
              From speech recognition to conversation intelligence — everything you need
              to build world-class voice experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/signup">
                <ShimmerButton primary className="text-base px-8 py-4">
                  <span>Start Building</span>
                  <ArrowRight className="w-4 h-4" />
                </ShimmerButton>
              </Link>
              <ShimmerButton className="text-base px-8 py-4">
                <span>Documentation</span>
              </ShimmerButton>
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
            <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
              System Architecture
            </span>
            <h2 className="text-4xl font-bold text-white">
              Platform Layers
            </h2>
          </motion.div>

          <ArchitectureDiagram />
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
            <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
              Core Modules
            </span>
            <h2 className="text-4xl font-bold text-white">
              System Capabilities
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, i) => (
              <CapabilityCard key={cap.title} cap={cap} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* API Section */}
      <section className="relative py-24 border-t border-white/[0.05]">
        <FloatingParticles count={15} />
        
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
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
                    <motion.div
                      className="w-5 h-5 rounded-lg bg-emerald-500/15 flex items-center justify-center flex-shrink-0"
                      whileHover={{ scale: 1.2, backgroundColor: "rgba(16,185,129,0.3)" }}
                    >
                      <Check className="w-3 h-3 text-emerald-400" />
                    </motion.div>
                    <span className="text-white/70">{item}</span>
                  </motion.li>
                ))}
              </ul>

              <ShimmerButton primary>
                <span>Explore API Docs</span>
                <ArrowRight className="w-4 h-4" />
              </ShimmerButton>
            </motion.div>

            {/* Animated Code Preview */}
            <AnimatedCodePreview />
          </div>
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
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 mb-8"
              animate={{ 
                boxShadow: [
                  "0 0 0px rgba(14,165,233,0)",
                  "0 0 30px rgba(14,165,233,0.3)",
                  "0 0 0px rgba(14,165,233,0)",
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Zap className="w-4 h-4 text-sky-400" />
              <span className="text-sm text-sky-400 font-medium">Ready to build?</span>
            </motion.div>

            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
              Start Building Today
            </h2>
            <p className="text-lg text-white/50 mb-10 max-w-xl mx-auto">
              Get started in minutes with our comprehensive SDK and documentation.
              No complex setup required.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/signup">
                <ShimmerButton primary className="text-base px-8 py-4">
                  <span>Get Started Free</span>
                  <ArrowRight className="w-4 h-4" />
                </ShimmerButton>
              </Link>
              <Link href="/contact">
                <ShimmerButton className="text-base px-8 py-4">
                  <span>Talk to Sales</span>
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

export default Product;
