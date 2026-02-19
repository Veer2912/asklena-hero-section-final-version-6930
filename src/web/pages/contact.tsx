import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Send,
  Check,
  Sparkles,
  Zap,
  ArrowRight,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { FloatingParticles, GradientBlobs, AnimatedGrid, ShimmerButton } from "../components/animated-elements";

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    description: "Send us a message anytime",
    value: "hello@asklena.ai",
    action: "mailto:hello@asklena.ai",
    color: "#0EA5E9",
  },
  {
    icon: Phone,
    title: "Phone",
    description: "Mon-Fri from 8am to 5pm",
    value: "+1 (555) 123-4567",
    action: "tel:+15551234567",
    color: "#8B5CF6",
  },
  {
    icon: MapPin,
    title: "Office",
    description: "Come say hello",
    value: "San Francisco, CA",
    action: "#",
    color: "#10B981",
  },
];

const topics = [
  "Sales Inquiry",
  "Technical Support",
  "Partnership",
  "Press & Media",
  "Careers",
  "Other",
];

// Animated Connection Visualization
const ConnectionVisualization = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  return (
    <div ref={containerRef} className="relative h-64 hidden lg:flex items-center justify-center">
      {/* Central hub */}
      <motion.div
        className="relative"
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.6, type: "spring" }}
      >
        {/* Pulsing rings */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-full border border-sky-500/30"
            animate={{
              scale: [1, 2.5],
              opacity: [0.5, 0],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeOut",
            }}
          />
        ))}

        {/* Core */}
        <motion.div
          className="relative w-20 h-20 rounded-full bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center border border-sky-400/30"
          animate={{
            boxShadow: [
              "0 0 30px rgba(14,165,233,0.3)",
              "0 0 60px rgba(14,165,233,0.5)",
              "0 0 30px rgba(14,165,233,0.3)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <MessageSquare className="w-8 h-8 text-white" />
        </motion.div>
      </motion.div>

      {/* Connection lines and nodes */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="connection-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0" />
            <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
          </linearGradient>
        </defs>

        {isInView && [
          { angle: -30, length: 120 },
          { angle: 30, length: 100 },
          { angle: 150, length: 110 },
          { angle: 210, length: 130 },
        ].map((line, i) => {
          const centerX = 50;
          const centerY = 50;
          const endX = centerX + Math.cos((line.angle * Math.PI) / 180) * (line.length / 4);
          const endY = centerY + Math.sin((line.angle * Math.PI) / 180) * (line.length / 4);

          return (
            <g key={i}>
              <motion.line
                x1={`${centerX}%`}
                y1={`${centerY}%`}
                x2={`${endX}%`}
                y2={`${endY}%`}
                stroke="url(#connection-line)"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 + i * 0.15 }}
              />

              {/* Traveling dot */}
              <motion.circle
                r="3"
                fill="#0EA5E9"
                initial={{
                  cx: `${centerX}%`,
                  cy: `${centerY}%`,
                  opacity: 0,
                }}
                animate={{
                  cx: [`${centerX}%`, `${endX}%`, `${centerX}%`],
                  cy: [`${centerY}%`, `${endY}%`, `${centerY}%`],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeInOut",
                }}
                style={{ filter: "drop-shadow(0 0 6px rgba(14,165,233,0.8))" }}
              />

              {/* End node */}
              <motion.circle
                cx={`${endX}%`}
                cy={`${endY}%`}
                r="6"
                fill="#0a0a0a"
                stroke="#0EA5E9"
                strokeWidth="1"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.15 }}
              />
            </g>
          );
        })}
      </svg>

      {/* Floating particles */}
      {isInView && [...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-sky-400/60"
          style={{
            left: `${30 + Math.random() * 40}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

// Contact Method Card
const ContactMethodCard = ({
  method,
  index,
}: {
  method: typeof contactMethods[0];
  index: number;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = method.icon;

  return (
    <motion.a
      href={method.action}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="block relative group"
    >
      <motion.div
        className={`relative p-6 rounded-2xl border transition-all duration-300 ${
          isHovered
            ? "bg-white/[0.05] border-white/20"
            : "bg-white/[0.02] border-white/10"
        }`}
        style={{
          borderColor: isHovered ? `${method.color}50` : undefined,
        }}
        whileHover={{ scale: 1.02, y: -4 }}
      >
        {/* Top accent */}
        {isHovered && (
          <motion.div
            className="absolute -top-px left-1/4 right-1/4 h-px"
            style={{
              background: `linear-gradient(90deg, transparent, ${method.color}, transparent)`,
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}

        {/* Icon */}
        <motion.div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 border"
          style={{
            backgroundColor: `${method.color}15`,
            borderColor: `${method.color}30`,
          }}
          animate={isHovered ? {
            boxShadow: [`0 0 0px ${method.color}00`, `0 0 25px ${method.color}50`, `0 0 0px ${method.color}00`],
          } : {}}
          transition={{ duration: 1.5, repeat: isHovered ? Infinity : 0 }}
        >
          <Icon className="w-5 h-5" style={{ color: method.color }} />
        </motion.div>

        <h3 className="text-lg font-semibold mb-2" style={{ color: isHovered ? method.color : "#fff" }}>
          {method.title}
        </h3>
        <p className="text-sm text-white/40 mb-3">{method.description}</p>
        <p className="text-sm font-medium" style={{ color: method.color }}>
          {method.value}
        </p>
      </motion.div>
    </motion.a>
  );
};

// Animated Contact Form
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    topic: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative rounded-2xl bg-white/[0.02] border border-white/10 p-8 md:p-12 overflow-hidden"
    >
      {/* Animated border glow */}
      <motion.div
        className="absolute -top-px left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(14,165,233,0.5), transparent)",
          backgroundSize: "200% 100%",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="text-center py-12"
          >
            {/* Success animation */}
            <motion.div
              className="relative w-20 h-20 mx-auto mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.6 }}
            >
              {/* Pulsing rings */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full border border-emerald-500/30"
                  animate={{
                    scale: [1, 2],
                    opacity: [0.5, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.4,
                  }}
                />
              ))}

              <div className="w-full h-full rounded-full bg-emerald-500/20 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                >
                  <Check className="w-10 h-10 text-emerald-400" />
                </motion.div>
              </div>
            </motion.div>

            <motion.h3
              className="text-2xl font-bold text-white mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Message Sent!
            </motion.h3>
            <motion.p
              className="text-white/50 mb-8"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Thanks for reaching out. We'll get back to you within 24 hours.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <ShimmerButton
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: "", email: "", company: "", topic: "", message: "" });
                }}
              >
                Send Another Message
              </ShimmerButton>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="text-center mb-10">
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 mb-6"
                animate={{
                  boxShadow: [
                    "0 0 0px rgba(14,165,233,0)",
                    "0 0 20px rgba(14,165,233,0.3)",
                    "0 0 0px rgba(14,165,233,0)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Send className="w-4 h-4 text-sky-400" />
                <span className="text-sm text-sky-400 font-medium">Send Message</span>
              </motion.div>
              <h2 className="text-2xl font-bold text-white mb-3">Send us a Message</h2>
              <p className="text-white/50">Fill out the form below and we'll respond within 24 hours.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { name: "name", label: "Full Name", placeholder: "John Smith", type: "text", required: true },
                  { name: "email", label: "Email Address", placeholder: "john@company.com", type: "email", required: true },
                ].map((field) => (
                  <motion.div
                    key={field.name}
                    animate={focusedField === field.name ? { scale: 1.02 } : { scale: 1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <label className="block text-sm text-white/50 mb-2">{field.label}</label>
                    <motion.div
                      className="relative"
                      animate={focusedField === field.name ? {
                        boxShadow: "0 0 20px rgba(14,165,233,0.2)",
                      } : {}}
                    >
                      <input
                        type={field.type}
                        required={field.required}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                        onFocus={() => setFocusedField(field.name)}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border transition-all duration-300 text-white placeholder-white/30 outline-none ${
                          focusedField === field.name
                            ? "border-sky-500/50 bg-sky-500/5"
                            : "border-white/10 hover:border-white/20"
                        }`}
                        placeholder={field.placeholder}
                      />
                      {focusedField === field.name && (
                        <motion.div
                          className="absolute -top-px left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-sky-500 to-transparent"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                  animate={focusedField === "company" ? { scale: 1.02 } : { scale: 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <label className="block text-sm text-white/50 mb-2">Company</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    onFocus={() => setFocusedField("company")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border transition-all duration-300 text-white placeholder-white/30 outline-none ${
                      focusedField === "company"
                        ? "border-sky-500/50 bg-sky-500/5"
                        : "border-white/10 hover:border-white/20"
                    }`}
                    placeholder="Acme Inc."
                  />
                </motion.div>

                <motion.div
                  animate={focusedField === "topic" ? { scale: 1.02 } : { scale: 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <label className="block text-sm text-white/50 mb-2">Topic</label>
                  <select
                    required
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    onFocus={() => setFocusedField("topic")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border transition-all duration-300 text-white outline-none cursor-pointer ${
                      focusedField === "topic"
                        ? "border-sky-500/50 bg-sky-500/5"
                        : "border-white/10 hover:border-white/20"
                    }`}
                  >
                    <option value="" className="bg-black">Select a topic</option>
                    {topics.map((topic) => (
                      <option key={topic} value={topic} className="bg-black">{topic}</option>
                    ))}
                  </select>
                </motion.div>
              </div>

              <motion.div
                animate={focusedField === "message" ? { scale: 1.01 } : { scale: 1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <label className="block text-sm text-white/50 mb-2">Message</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border transition-all duration-300 text-white placeholder-white/30 outline-none resize-none ${
                    focusedField === "message"
                      ? "border-sky-500/50 bg-sky-500/5"
                      : "border-white/10 hover:border-white/20"
                  }`}
                  placeholder="How can we help you?"
                />
              </motion.div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl font-semibold text-white bg-sky-500 hover:bg-sky-400 transition-all relative overflow-hidden disabled:opacity-70"
                whileHover={!isSubmitting ? { scale: 1.02 } : undefined}
                whileTap={!isSubmitting ? { scale: 0.98 } : undefined}
              >
                {/* Shine effect */}
                <motion.div
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                />

                <span className="relative flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <motion.div
                        className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </span>
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

function Contact() {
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
      <section className="relative pt-32 pb-16">
        <FloatingParticles count={20} />

        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center max-w-4xl mx-auto"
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
                <MessageSquare className="w-4 h-4 text-sky-400" />
              </motion.div>
              <span className="text-sm text-white/50">contact</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl sm:text-6xl font-bold tracking-tight leading-[1.05] mb-8"
            >
              <span className="text-white">Get in </span>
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
                Touch
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/50 leading-relaxed max-w-2xl mx-auto"
            >
              Have questions about AskLena? Our team is here to help.
            </motion.p>
          </motion.div>

          {/* Connection visualization */}
          <ConnectionVisualization />
        </div>
      </section>

      {/* Contact Methods */}
      <section className="relative py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {contactMethods.map((method, i) => (
              <ContactMethodCard key={method.title} method={method} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="relative py-24">
        <div className="max-w-3xl mx-auto px-6">
          <ContactForm />
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24">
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
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span className="text-sm text-sky-400 font-medium">Quick start</span>
            </motion.div>

            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
              Prefer to get started directly?
            </h2>
            <p className="text-lg text-white/50 mb-10 max-w-xl mx-auto">
              Sign up for a free account and start building with AskLena in minutes.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <ShimmerButton primary className="text-base px-8 py-4">
                <span>Start Free Trial</span>
                <ArrowRight className="w-4 h-4" />
              </ShimmerButton>
              <ShimmerButton className="text-base px-8 py-4">
                <span>View Documentation</span>
              </ShimmerButton>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Contact;
