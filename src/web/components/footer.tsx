import { Link } from "wouter";
import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight } from "lucide-react";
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
    <footer className="relative border-t border-white/[0.06] bg-[#09090B]">
      {/* System status bar */}
      <div className="border-b border-white/[0.05] bg-white/[0.01]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <StatusIndicator status="online" label="All Systems Operational" />
            <div className="hidden sm:flex items-center gap-2 text-xs text-white/30">
              <span>Latency:</span>
              <span className="text-cyan-400/80 font-medium">23ms</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs text-white/30">
              <span>Uptime:</span>
              <span className="text-emerald-400/80 font-medium">99.99%</span>
            </div>
          </div>
          <div className="text-xs text-white/30">
            Build v2.4.1 • Last sync: {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/">
              <div className="flex items-center gap-3 mb-8 cursor-pointer group">
                <div className="relative">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 via-cyan-600 to-violet-600 flex items-center justify-center border border-cyan-400/30">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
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
            
            {/* Newsletter */}
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs text-white/40">Subscribe to updates</span>
              </div>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="email@domain.com"
                  className="flex-1 px-4 py-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-cyan-500/40 transition-colors"
                />
                <motion.button
                  type="submit"
                  className="px-4 py-2.5 rounded-lg bg-cyan-600/20 border border-cyan-500/30 text-cyan-400"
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
            <ul className="space-y-4">
              {footerLinks.system.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span className="text-sm text-white/50 hover:text-cyan-400 transition-colors cursor-pointer">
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
            <ul className="space-y-4">
              {footerLinks.network.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span className="text-sm text-white/50 hover:text-cyan-400 transition-colors cursor-pointer">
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
            <ul className="space-y-4">
              {footerLinks.protocol.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span className="text-sm text-white/50 hover:text-cyan-400 transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} AskLena Systems Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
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
