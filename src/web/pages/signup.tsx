import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  Eye,
  EyeOff,
  Github,
  Check,
  Sparkles,
  Zap,
} from "lucide-react";
import { SystemCore } from "../components/system/SystemCore";
import { SystemPanel, SystemButton, StatusIndicator } from "../components/system/SystemComponents";

const features = [
  "14-day free trial",
  "No credit card required",
  "Cancel anytime",
  "Full API access",
];

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedToTerms) return;
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
  };

  const passwordStrength =
    password.length === 0 ? 0 :
    password.length < 6 ? 1 :
    password.length < 10 ? 2 :
    /[A-Z]/.test(password) && /[0-9]/.test(password) ? 4 : 3;

  const strengthColors = ["bg-white/10", "bg-rose-500", "bg-amber-500", "bg-cyan-500", "bg-emerald-500"];
  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];

  return (
    <div className="min-h-screen bg-[#09090B] text-white flex">
      {/* Background effects */}
      <div className="fixed inset-0 system-grid opacity-20 pointer-events-none" />
      <div className="fixed inset-0 bg-vignette pointer-events-none" />
      <div className="noise-overlay" />

      {/* Left side - Visual */}
      <div className="hidden lg:flex flex-1 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#09090B]/95 z-10" />
        <div className="absolute inset-0 bg-radial-aurora opacity-50" />
        
        {/* Features panel */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-1/4 left-12 z-20"
        >
          <SystemPanel className="p-6 w-64" glow>
            <div className="flex items-center gap-2.5 mb-5">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-xs text-white/50 uppercase tracking-wider">Init Benefits</span>
            </div>
            <div className="space-y-4">
              {features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-5 h-5 rounded-lg bg-emerald-500/15 flex items-center justify-center">
                    <Check className="w-3 h-3 text-emerald-400" />
                  </div>
                  <span className="text-sm text-white/60">{feature}</span>
                </motion.div>
              ))}
            </div>
          </SystemPanel>
        </motion.div>

        <div className="relative w-full h-full">
          <SystemCore />
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center p-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <Link href="/">
            <motion.div
              className="flex items-center gap-3 mb-14 cursor-pointer group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 via-cyan-600 to-violet-600 flex items-center justify-center border border-cyan-400/30">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-semibold tracking-tight text-white">AskLena</span>
                <span className="text-[10px] text-white/30 uppercase tracking-widest">Voice OS</span>
              </div>
            </motion.div>
          </Link>

          {/* Terminal-style header */}
          <SystemPanel className="mb-10 p-4">
            <div className="flex items-center gap-3">
              <StatusIndicator status="processing" />
              <div className="text-sm">
                <span className="text-white/40">system:</span>
                <span className="text-cyan-400">~</span>
                <span className="text-white/60">$ init-user</span>
                <span className="animate-pulse text-cyan-400 ml-1">_</span>
              </div>
            </div>
          </SystemPanel>

          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-white mb-3">Initialize Account</h1>
            <p className="text-sm text-white/50">
              Start your 14-day trial. No credit card required.
            </p>
          </div>

          {/* Social Signup */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <motion.button
              type="button"
              className="flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white/60 hover:bg-white/[0.06] hover:text-white hover:border-white/[0.12] transition-all text-sm font-medium"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </motion.button>
            <motion.button
              type="button"
              className="flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white/60 hover:bg-white/[0.06] hover:text-white hover:border-white/[0.12] transition-all text-sm font-medium"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Github className="w-5 h-5" />
              GitHub
            </motion.button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px bg-white/[0.06]" />
            <span className="text-xs text-white/30">OR</span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-xs text-white/50 mb-2.5 uppercase tracking-wider">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="text"
                  id="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="system-input w-full pl-12"
                  placeholder="John Doe"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs text-white/50 mb-2.5 uppercase tracking-wider">
                Work Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="email"
                  id="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="system-input w-full pl-12"
                  placeholder="you@company.com"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-xs text-white/50 mb-2.5 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="system-input w-full pl-12 pr-12"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password strength */}
              {password.length > 0 && (
                <div className="mt-3">
                  <div className="flex gap-1 mb-1.5">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className={`h-1 flex-1 rounded-full transition-colors ${
                          level <= passwordStrength ? strengthColors[passwordStrength] : "bg-white/10"
                        }`}
                      />
                    ))}
                  </div>
                  <p className={`text-xs ${
                    passwordStrength <= 1 ? "text-rose-400" :
                    passwordStrength === 2 ? "text-amber-400" :
                    passwordStrength === 3 ? "text-cyan-400" :
                    "text-emerald-400"
                  }`}>
                    {strengthLabels[passwordStrength]}
                    {passwordStrength < 4 && " — 10+ chars with numbers & uppercase"}
                  </p>
                </div>
              )}
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3 pt-1">
              <button
                type="button"
                onClick={() => setAgreedToTerms(!agreedToTerms)}
                className={`w-5 h-5 rounded-lg flex-shrink-0 flex items-center justify-center border transition-all ${
                  agreedToTerms
                    ? "bg-gradient-to-br from-cyan-500 to-violet-500 border-cyan-400/30"
                    : "bg-white/[0.03] border-white/[0.12]"
                }`}
              >
                {agreedToTerms && <Check className="w-3 h-3 text-white" />}
              </button>
              <p className="text-xs text-white/40 leading-relaxed">
                I agree to the{" "}
                <a href="#" className="text-cyan-400 hover:underline">Terms of Service</a>{" "}
                and{" "}
                <a href="#" className="text-cyan-400 hover:underline">Privacy Policy</a>
              </p>
            </div>

            {/* Submit */}
            <SystemButton
              type="submit"
              variant="primary"
              disabled={isLoading || !agreedToTerms}
              className="w-full justify-center py-4"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Initializing...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </SystemButton>
          </form>

          {/* Sign in link */}
          <p className="mt-10 text-center text-sm text-white/40">
            Already initialized?{" "}
            <Link href="/login">
              <span className="text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer">
                Authenticate
              </span>
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default Signup;
