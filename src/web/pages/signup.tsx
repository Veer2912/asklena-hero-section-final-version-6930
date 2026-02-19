import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Mail, Lock, User, ArrowRight, Sparkles, Eye, EyeOff, Check } from "lucide-react";
import Navbar from "../components/navbar";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
  };

  const passwordStrength = formData.password.length >= 8 ? 
    (formData.password.match(/[A-Z]/) && formData.password.match(/[0-9]/) ? "strong" : "medium") 
    : "weak";

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <div className="fixed inset-0 system-grid opacity-40 pointer-events-none" />
      <div className="fixed inset-0 bg-radial-top pointer-events-none" />
      <div className="noise-overlay" />

      <Navbar />

      <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="w-full max-w-md"
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="text-center mb-10">
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-6 h-6 text-indigo-400" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-3">Create Account</h1>
            <p className="text-white/50">
              Start your 14-day free trial
            </p>
          </motion.div>

          {/* Form */}
          <motion.div variants={fadeInUp} className="system-panel p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm text-white/50 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="system-input pl-11"
                    placeholder="John Smith"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-white/50 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="system-input pl-11"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-white/50 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="system-input pl-11 pr-11"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/50 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {formData.password && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        className={`h-full ${
                          passwordStrength === "strong" ? "bg-emerald-400 w-full" :
                          passwordStrength === "medium" ? "bg-amber-400 w-2/3" :
                          "bg-rose-400 w-1/3"
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: passwordStrength === "strong" ? "100%" : passwordStrength === "medium" ? "66%" : "33%" }}
                      />
                    </div>
                    <span className={`text-xs ${
                      passwordStrength === "strong" ? "text-emerald-400" :
                      passwordStrength === "medium" ? "text-amber-400" :
                      "text-rose-400"
                    }`}>
                      {passwordStrength}
                    </span>
                  </div>
                )}
              </div>

              {/* Terms */}
              <div className="flex items-start gap-3 py-2">
                <div className="w-5 h-5 rounded bg-white/[0.03] border border-white/[0.1] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-indigo-400" />
                </div>
                <p className="text-xs text-white/40 leading-relaxed">
                  By creating an account, you agree to our{" "}
                  <a href="#" className="text-indigo-400 hover:text-indigo-300">Terms of Service</a>
                  {" "}and{" "}
                  <a href="#" className="text-indigo-400 hover:text-indigo-300">Privacy Policy</a>
                </p>
              </div>

              <motion.button
                type="submit"
                disabled={isLoading}
                className="w-full system-button system-button-primary justify-center py-4"
                whileHover={!isLoading ? { scale: 1.02 } : undefined}
                whileTap={!isLoading ? { scale: 0.98 } : undefined}
              >
                {isLoading ? (
                  <>
                    <motion.div
                      className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/[0.06] text-center">
              <p className="text-sm text-white/40">
                Already have an account?{" "}
                <Link href="/login">
                  <span className="text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer">
                    Sign in
                  </span>
                </Link>
              </p>
            </div>
          </motion.div>

          {/* Benefits */}
          <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-white/30">
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Cancel anytime</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default Signup;
