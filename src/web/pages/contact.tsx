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
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import {
  SystemPanel,
  NeuralModule,
  SystemButton,
  StatusIndicator,
  AuroraText,
} from "../components/system/SystemComponents";

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    description: "Send us a message anytime",
    value: "hello@asklena.ai",
    action: "mailto:hello@asklena.ai",
    color: "cyan",
  },
  {
    icon: Phone,
    title: "Phone",
    description: "Mon-Fri from 8am to 5pm",
    value: "+1 (555) 123-4567",
    action: "tel:+15551234567",
    color: "violet",
  },
  {
    icon: MapPin,
    title: "Office",
    description: "Come say hello",
    value: "San Francisco, CA",
    action: "#",
    color: "amber",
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

const colorMap: Record<string, { bg: string; border: string; text: string }> = {
  cyan: { bg: "bg-cyan-500/10", border: "border-cyan-500/20", text: "text-cyan-400" },
  violet: { bg: "bg-violet-500/10", border: "border-violet-500/20", text: "text-violet-400" },
  amber: { bg: "bg-amber-500/10", border: "border-amber-500/20", text: "text-amber-400" },
};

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
    <div className="min-h-screen bg-[#09090B] text-white overflow-x-hidden">
      <div className="fixed inset-0 system-grid opacity-30 pointer-events-none" />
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
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] mb-8">
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-white/50">system.contact</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              <span className="text-white">Open</span>
              <br />
              <AuroraText className="text-5xl sm:text-6xl lg:text-7xl font-bold">Communication</AuroraText>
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
          <div className="grid md:grid-cols-3 gap-5">
            {contactMethods.map((method, i) => {
              const colors = colorMap[method.color];
              return (
                <motion.a
                  key={method.title}
                  href={method.action}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <NeuralModule className="h-full cursor-pointer">
                    <div className="flex items-start gap-5">
                      <div className={`w-14 h-14 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center flex-shrink-0`}>
                        <method.icon className={`w-6 h-6 ${colors.text}`} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-1">{method.title}</h3>
                        <p className="text-sm text-white/40 mb-2">{method.description}</p>
                        <p className="text-cyan-400/90 font-medium">{method.value}</p>
                      </div>
                    </div>
                  </NeuralModule>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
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
                  <div className="w-3 h-3 rounded-full bg-rose-500/60" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
                </div>
                <span className="text-xs text-white/30">message.send</span>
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
                    <div className="w-20 h-20 rounded-2xl bg-emerald-500/15 flex items-center justify-center mx-auto mb-8 border border-emerald-500/30">
                      <Check className="w-10 h-10 text-emerald-400" />
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-4">
                      Message Transmitted
                    </h3>
                    <p className="text-white/50 text-sm mb-10">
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
                    <div className="text-center mb-12">
                      <h2 className="text-2xl font-bold text-white mb-3">
                        Initiate Contact
                      </h2>
                      <p className="text-sm text-white/40">
                        Fill out the form below to establish communication
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-xs text-white/50 mb-2 uppercase tracking-wider">
                            Name <span className="text-rose-400">*</span>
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

                        <div>
                          <label htmlFor="email" className="block text-xs text-white/50 mb-2 uppercase tracking-wider">
                            Email <span className="text-rose-400">*</span>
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
                        <div>
                          <label htmlFor="company" className="block text-xs text-white/50 mb-2 uppercase tracking-wider">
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

                        <div>
                          <label htmlFor="topic" className="block text-xs text-white/50 mb-2 uppercase tracking-wider">
                            Topic <span className="text-rose-400">*</span>
                          </label>
                          <select
                            id="topic"
                            required
                            value={formData.topic}
                            onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                            className="system-input w-full cursor-pointer appearance-none"
                          >
                            <option value="" disabled className="bg-[#111113]">Select topic...</option>
                            {topics.map((topic) => (
                              <option key={topic} value={topic} className="bg-[#111113]">{topic}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-xs text-white/50 mb-2 uppercase tracking-wider">
                          Message <span className="text-rose-400">*</span>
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

                      <p className="text-center text-xs text-white/30">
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
                <h3 className="text-lg font-semibold text-white mb-3">Sales Inquiries</h3>
                <p className="text-sm text-white/50 mb-5 leading-relaxed">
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
                <h3 className="text-lg font-semibold text-white mb-3">Technical Support</h3>
                <p className="text-sm text-white/50 mb-5 leading-relaxed">
                  Need help with integration or troubleshooting? Check our documentation 
                  or reach out to our technical team.
                </p>
                <SystemButton variant="default" className="text-sm">
                  View Docs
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
