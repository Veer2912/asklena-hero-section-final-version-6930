import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Send,
  Check,
  Terminal,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import {
  SystemPanel,
  NeuralModule,
  SystemButton,
  StatusIndicator,
} from "../components/system/SystemComponents";

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    description: "Send us a message anytime",
    value: "hello@asklena.ai",
    action: "mailto:hello@asklena.ai",
  },
  {
    icon: Phone,
    title: "Phone",
    description: "Mon-Fri from 8am to 5pm",
    value: "+1 (555) 123-4567",
    action: "tel:+15551234567",
  },
  {
    icon: MapPin,
    title: "Office",
    description: "Come say hello",
    value: "San Francisco, CA",
    action: "#",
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

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    topic: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#030305] text-white overflow-x-hidden">
      <div className="fixed inset-0 system-grid opacity-40 pointer-events-none" />
      <div className="fixed inset-0 bg-radial-top pointer-events-none" />
      <div className="fixed inset-0 bg-vignette pointer-events-none" />
      <div className="noise-overlay" />

      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.02] border border-white/[0.06] mb-8">
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              <span className="font-mono text-sm text-white/50">system.contact</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              <span className="text-white">Open</span>
              <br />
              <span className="text-glow-blue">Communication</span>
            </h1>

            <p className="text-xl text-white/50 leading-relaxed max-w-2xl mx-auto">
              Have questions about AskLena? We'd love to hear from you. 
              Send us a message and we'll respond shortly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="relative py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-4">
            {contactMethods.map((method, i) => (
              <motion.a
                key={method.title}
                href={method.action}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <NeuralModule className="h-full cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                      <method.icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{method.title}</h3>
                      <p className="font-mono text-xs text-white/40 mb-2">{method.description}</p>
                      <p className="text-cyan-400/80">{method.value}</p>
                    </div>
                  </div>
                </NeuralModule>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form - Terminal Style */}
      <section className="relative py-24">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <SystemPanel className="overflow-hidden" glow>
              {/* Terminal header */}
              <div className="px-6 py-4 border-b border-white/[0.06] flex items-center gap-3">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="font-mono text-xs text-white/30">message.send</span>
                <div className="flex-1" />
                <StatusIndicator status="online" label="Connected" />
              </div>

              <div className="p-8 md:p-12">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 rounded-xl bg-emerald-500/20 flex items-center justify-center mx-auto mb-6 border border-emerald-500/30">
                      <Check className="w-10 h-10 text-emerald-400" />
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-4">
                      Message Transmitted
                    </h3>
                    <p className="text-white/50 font-mono text-sm mb-8">
                      Response ETA: &lt; 24 hours
                    </p>
                    <SystemButton
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: "", email: "", company: "", topic: "", message: "" });
                      }}
                      variant="default"
                    >
                      Send Another Message
                    </SystemButton>
                  </motion.div>
                ) : (
                  <>
                    <div className="text-center mb-10">
                      <h2 className="text-2xl font-bold text-white mb-2">
                        Initiate Contact
                      </h2>
                      <p className="font-mono text-sm text-white/40">
                        Fill out the form below to establish communication
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Name */}
                        <div>
                          <label htmlFor="name" className="block font-mono text-xs text-white/50 mb-2 uppercase tracking-wider">
                            Name <span className="text-red-400">*</span>
                          </label>
                          <input
                            type="text"
                            id="name"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="system-input w-full"
                            placeholder="John Doe"
                          />
                        </div>

                        {/* Email */}
                        <div>
                          <label htmlFor="email" className="block font-mono text-xs text-white/50 mb-2 uppercase tracking-wider">
                            Email <span className="text-red-400">*</span>
                          </label>
                          <input
                            type="email"
                            id="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="system-input w-full"
                            placeholder="john@company.com"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Company */}
                        <div>
                          <label htmlFor="company" className="block font-mono text-xs text-white/50 mb-2 uppercase tracking-wider">
                            Company
                          </label>
                          <input
                            type="text"
                            id="company"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="system-input w-full"
                            placeholder="Acme Inc."
                          />
                        </div>

                        {/* Topic */}
                        <div>
                          <label htmlFor="topic" className="block font-mono text-xs text-white/50 mb-2 uppercase tracking-wider">
                            Topic <span className="text-red-400">*</span>
                          </label>
                          <select
                            id="topic"
                            required
                            value={formData.topic}
                            onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                            className="system-input w-full cursor-pointer appearance-none"
                          >
                            <option value="" disabled className="bg-[#0A0A12]">Select topic...</option>
                            {topics.map((topic) => (
                              <option key={topic} value={topic} className="bg-[#0A0A12]">{topic}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label htmlFor="message" className="block font-mono text-xs text-white/50 mb-2 uppercase tracking-wider">
                          Message <span className="text-red-400">*</span>
                        </label>
                        <textarea
                          id="message"
                          required
                          rows={6}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="system-input w-full resize-none"
                          placeholder="Tell us about your project or question..."
                        />
                      </div>

                      {/* Submit */}
                      <SystemButton
                        type="submit"
                        variant="primary"
                        disabled={isSubmitting}
                        className="w-full justify-center py-4"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Transmitting...
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </SystemButton>

                      <p className="text-center font-mono text-xs text-white/30">
                        By submitting, you agree to our Privacy Policy
                      </p>
                    </form>
                  </>
                )}
              </div>
            </SystemPanel>
          </motion.div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="relative py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <NeuralModule>
                <h3 className="text-lg font-semibold text-white mb-2">Sales Inquiries</h3>
                <p className="text-sm text-white/50 mb-4">
                  Looking to implement AskLena at scale? Our sales team can help you 
                  find the right solution for your needs.
                </p>
                <Link href="/pricing">
                  <SystemButton variant="default" className="text-sm">
                    View Pricing
                  </SystemButton>
                </Link>
              </NeuralModule>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <NeuralModule>
                <h3 className="text-lg font-semibold text-white mb-2">Technical Support</h3>
                <p className="text-sm text-white/50 mb-4">
                  Need help with your integration? Check our documentation or reach 
                  out to our support team.
                </p>
                <SystemButton variant="default" className="text-sm">
                  View Documentation
                </SystemButton>
              </NeuralModule>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Contact;
