import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";
import { StatusIndicator } from "./system/SystemComponents";

const navLinks = [
  { href: "/product", label: "Product" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-4 left-4 right-4 z-50 transition-all duration-500 ${
          scrolled ? "top-3" : "top-6"
        }`}
      >
        <nav
          className={`max-w-6xl mx-auto px-6 py-3 flex items-center justify-between transition-all duration-500 rounded-2xl ${
            scrolled
              ? "bg-[#030305]/90 backdrop-blur-2xl border border-white/[0.06] shadow-2xl shadow-black/20"
              : "bg-transparent"
          }`}
        >
          {/* Logo */}
          <Link href="/">
            <motion.div
              className="flex items-center gap-3 cursor-pointer group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center border border-blue-500/30">
                  <Terminal className="w-4 h-4 text-white" />
                </div>
                <motion.div
                  className="absolute -inset-1 rounded-lg bg-blue-500/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-semibold tracking-tight text-white leading-none">
                  AskLena
                </span>
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                  v2.0
                </span>
              </div>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <motion.span
                  className={`px-4 py-2 rounded-lg text-sm font-medium font-mono transition-colors cursor-pointer ${
                    location === link.href
                      ? "text-cyan-400 bg-cyan-500/10"
                      : "text-white/50 hover:text-white hover:bg-white/[0.04]"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {link.label}
                </motion.span>
              </Link>
            ))}
          </div>

          {/* Right section */}
          <div className="hidden md:flex items-center gap-4">
            <StatusIndicator status="online" label="System Active" />
            
            <div className="w-px h-6 bg-white/10" />
            
            <Link href="/login">
              <motion.span
                className="px-4 py-2 text-sm font-mono text-white/60 hover:text-white transition-colors cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Login
              </motion.span>
            </Link>
            
            <Link href="/signup">
              <motion.button
                className="system-button system-button-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">Initialize</span>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/[0.06] transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-xl"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-20 left-4 right-4 p-6 rounded-2xl bg-[#0A0A12]/95 border border-white/[0.08] backdrop-blur-2xl"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link href={link.href}>
                      <span
                        className={`block px-4 py-3 rounded-xl font-mono text-sm transition-colors ${
                          location === link.href
                            ? "text-cyan-400 bg-cyan-500/10"
                            : "text-white/60 hover:text-white hover:bg-white/[0.04]"
                        }`}
                      >
                        {link.label}
                      </span>
                    </Link>
                  </motion.div>
                ))}
                
                <div className="h-px bg-white/[0.08] my-3" />
                
                <Link href="/login">
                  <span className="block px-4 py-3 rounded-xl font-mono text-sm text-white/60 hover:text-white hover:bg-white/[0.04] transition-colors">
                    Login
                  </span>
                </Link>
                
                <Link href="/signup">
                  <motion.button
                    className="w-full mt-2 system-button system-button-primary justify-center"
                    whileTap={{ scale: 0.98 }}
                  >
                    Initialize System
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
