import { Link } from "wouter";
import { motion } from "framer-motion";
import { Terminal, ArrowUpRight } from "lucide-react";
import { StatusIndicator } from "./system/SystemComponents";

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
    <footer className="relative border-t border-white/[0.04] bg-[#030305]">
      {/* System status bar */}
      <div className="border-b border-white/[0.04] bg-white/[0.01]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <StatusIndicator status="online" label="All Systems Operational" />
            <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-white/30">
              <span>Latency:</span>
              <span className="text-cyan-400/80">23ms</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-white/30">
              <span>Uptime:</span>
              <span className="text-emerald-400/80">99.99%</span>
            </div>
          </div>
          <div className="font-mono text-xs text-white/30">
            Build v2.4.1 • Last sync: {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/">
              <div className="flex items-center gap-3 mb-6 cursor-pointer group">
                <div className="relative">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center border border-blue-500/30">
                    <Terminal className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-semibold text-white">AskLena</span>
                  <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">
                    Voice OS
                  </span>
                </div>
              </div>
            </Link>
            <p className="text-sm text-white/40 leading-relaxed mb-6 font-mono">
              The operating system for voice intelligence. Building the future of human-AI communication.
            </p>
            
            {/* Terminal-style newsletter */}
            <div className="p-4 rounded-lg bg-white/[0.02] border border-white/[0.06]">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="font-mono text-xs text-white/40">subscribe.sh</span>
              </div>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="email@domain.com"
                  className="flex-1 px-3 py-2 rounded bg-white/[0.04] border border-white/[0.08] text-sm font-mono text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/40"
                />
                <motion.button
                  type="submit"
                  className="px-3 py-2 rounded bg-blue-600/20 border border-blue-500/30 text-blue-400 font-mono text-sm"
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
            <h4 className="font-mono text-xs text-white/30 mb-4 uppercase tracking-widest">
              // System
            </h4>
            <ul className="space-y-3">
              {footerLinks.system.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span className="text-sm text-white/50 hover:text-cyan-400 transition-colors cursor-pointer font-mono">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Network */}
          <div>
            <h4 className="font-mono text-xs text-white/30 mb-4 uppercase tracking-widest">
              // Network
            </h4>
            <ul className="space-y-3">
              {footerLinks.network.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span className="text-sm text-white/50 hover:text-cyan-400 transition-colors cursor-pointer font-mono">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Protocol */}
          <div>
            <h4 className="font-mono text-xs text-white/30 mb-4 uppercase tracking-widest">
              // Protocol
            </h4>
            <ul className="space-y-3">
              {footerLinks.protocol.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span className="text-sm text-white/50 hover:text-cyan-400 transition-colors cursor-pointer font-mono">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-white/30">
            © {new Date().getFullYear()} AskLena Systems Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="font-mono text-xs text-white/30 hover:text-white/50 transition-colors">
              GitHub
            </a>
            <a href="#" className="font-mono text-xs text-white/30 hover:text-white/50 transition-colors">
              Twitter
            </a>
            <a href="#" className="font-mono text-xs text-white/30 hover:text-white/50 transition-colors">
              Discord
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
