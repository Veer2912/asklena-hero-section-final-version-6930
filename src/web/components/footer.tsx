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

export const Footer = () => {
  return (
    <footer className="relative border-t border-white/[0.06] bg-black">
      {/* Status bar */}
      <div className="border-b border-white/[0.05] bg-white/[0.01]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 8px rgba(52,211,153,0.5)" }} />
              <span className="text-xs text-white/40">All Systems Operational</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs text-white/30">
              <span>Latency:</span>
              <span className="text-indigo-400 font-medium">23ms</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs text-white/30">
              <span>Uptime:</span>
              <span className="text-emerald-400 font-medium">99.99%</span>
            </div>
          </div>
          <div className="text-xs text-white/30">
            v2.4.1
          </div>
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/">
              <div className="flex items-center gap-3 mb-6 cursor-pointer group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center border border-indigo-400/30">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-semibold text-white">AskLena</span>
                  <span className="text-[10px] text-white/30 uppercase tracking-widest">
                    Voice OS
                  </span>
                </div>
              </div>
            </Link>
            <p className="text-sm text-white/40 leading-relaxed mb-8">
              The operating system for voice intelligence. Building the future of human-AI communication.
            </p>
            
            {/* Newsletter - FIXED LAYOUT */}
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-indigo-400 flex-shrink-0" />
                <span className="text-xs text-white/40 truncate">Subscribe to updates</span>
              </div>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="email@domain.com"
                  className="flex-1 min-w-0 px-3 py-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-indigo-500/40 transition-colors"
                />
                <motion.button
                  type="submit"
                  className="flex-shrink-0 px-3 py-2.5 rounded-lg bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/30 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </motion.button>
              </form>
            </div>
          </div>

          {/* System */}
          <div>
            <h4 className="text-xs text-white/30 mb-5 uppercase tracking-widest font-medium">
              System
            </h4>
            <ul className="space-y-3">
              {footerLinks.system.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span className="text-sm text-white/50 hover:text-indigo-400 transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Network */}
          <div>
            <h4 className="text-xs text-white/30 mb-5 uppercase tracking-widest font-medium">
              Network
            </h4>
            <ul className="space-y-3">
              {footerLinks.network.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span className="text-sm text-white/50 hover:text-indigo-400 transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Protocol */}
          <div>
            <h4 className="text-xs text-white/30 mb-5 uppercase tracking-widest font-medium">
              Protocol
            </h4>
            <ul className="space-y-3">
              {footerLinks.protocol.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span className="text-sm text-white/50 hover:text-indigo-400 transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} AskLena Systems Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-white/30 hover:text-white/50 transition-colors">
              GitHub
            </a>
            <a href="#" className="text-xs text-white/30 hover:text-white/50 transition-colors">
              Twitter
            </a>
            <a href="#" className="text-xs text-white/30 hover:text-white/50 transition-colors">
              Discord
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
