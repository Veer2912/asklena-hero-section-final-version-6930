import { Link } from "wouter";
import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight } from "lucide-react";

const footerLinks = {
  system: [
    { label: "Product", href: "/product" },
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Documentation", href: "/product" },
  ],
  network: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/about" },
    { label: "Press", href: "/about" },
  ],
  protocol: [
    { label: "Privacy", href: "/about" },
    { label: "Terms", href: "/about" },
    { label: "Security", href: "/about" },
    { label: "Status", href: "/about" },
  ],
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const Footer = () => {
  return (
    <footer className="relative border-t border-white/[0.06] bg-black overflow-hidden">
      {/* Animated background gradient */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center top, rgba(14,165,233,0.3) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Status bar */}
      <div className="relative border-b border-white/[0.05] bg-white/[0.01]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <motion.div 
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="w-2 h-2 rounded-full bg-emerald-400" 
                style={{ boxShadow: "0 0 8px rgba(52,211,153,0.5)" }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-xs text-white/40">All Systems Operational</span>
            </motion.div>
            <motion.div 
              className="hidden sm:flex items-center gap-2 text-xs text-white/30"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span>Latency:</span>
              <span className="text-sky-400 font-medium">23ms</span>
            </motion.div>
            <motion.div 
              className="hidden sm:flex items-center gap-2 text-xs text-white/30"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <span>Uptime:</span>
              <span className="text-emerald-400 font-medium">99.99%</span>
            </motion.div>
          </div>
          <motion.div 
            className="text-xs text-white/30"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            v2.4.1
          </motion.div>
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-16">
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="sm:col-span-2 lg:col-span-1">
            <Link href="/">
              <motion.div 
                className="flex items-center gap-3 mb-6 cursor-pointer group"
                whileHover={{ x: 5 }}
              >
                <motion.div 
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center border border-sky-400/30"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Sparkles className="w-5 h-5 text-white" />
                </motion.div>
                <div className="flex flex-col">
                  <span className="text-lg font-semibold text-white">AskLena</span>
                  <span className="text-[10px] text-white/30 uppercase tracking-widest">
                    Voice OS
                  </span>
                </div>
              </motion.div>
            </Link>
            <p className="text-sm text-white/40 leading-relaxed mb-8">
              The operating system for voice intelligence. Building the future of human-AI communication.
            </p>
            
            {/* Newsletter - FIXED LAYOUT */}
            <motion.div 
              className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06]"
              whileHover={{ borderColor: "rgba(14, 165, 233, 0.3)" }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <motion.div 
                  className="w-2 h-2 rounded-full bg-sky-400 flex-shrink-0"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-xs text-white/40 truncate">Subscribe to updates</span>
              </div>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="email@domain.com"
                  className="flex-1 min-w-0 px-3 py-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-sky-500/40 transition-colors"
                />
                <motion.button
                  type="submit"
                  className="flex-shrink-0 px-3 py-2.5 rounded-lg bg-sky-500/20 border border-sky-500/30 text-sky-400 hover:bg-sky-500/30 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </motion.button>
              </form>
            </motion.div>
          </motion.div>

          {/* System */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xs text-white/30 mb-5 uppercase tracking-widest font-medium">
              System
            </h4>
            <ul className="space-y-3">
              {footerLinks.system.map((link, i) => (
                <motion.li 
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link href={link.href}>
                    <motion.span 
                      className="text-sm text-white/50 hover:text-sky-400 transition-colors cursor-pointer inline-block"
                      whileHover={{ x: 5 }}
                    >
                      {link.label}
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Network */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xs text-white/30 mb-5 uppercase tracking-widest font-medium">
              Network
            </h4>
            <ul className="space-y-3">
              {footerLinks.network.map((link, i) => (
                <motion.li 
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                >
                  <Link href={link.href}>
                    <motion.span 
                      className="text-sm text-white/50 hover:text-sky-400 transition-colors cursor-pointer inline-block"
                      whileHover={{ x: 5 }}
                    >
                      {link.label}
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Protocol */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xs text-white/30 mb-5 uppercase tracking-widest font-medium">
              Protocol
            </h4>
            <ul className="space-y-3">
              {footerLinks.protocol.map((link, i) => (
                <motion.li 
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.4 }}
                >
                  <Link href={link.href}>
                    <motion.span 
                      className="text-sm text-white/50 hover:text-sky-400 transition-colors cursor-pointer inline-block"
                      whileHover={{ x: 5 }}
                    >
                      {link.label}
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
          className="mt-16 pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} AskLena Systems Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["GitHub", "Twitter", "Discord"].map((social, i) => (
              <motion.a 
                key={social}
                href="#" 
                className="text-xs text-white/30 hover:text-sky-400 transition-colors"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                {social}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
