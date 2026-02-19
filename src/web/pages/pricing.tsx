import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Check, ArrowRight, ChevronDown, Zap, Sparkles } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import {
  SystemPanel,
  NeuralModule,
  SystemButton,
  AuroraText,
  MagneticHover,
} from "../components/system/SystemComponents";

const pricingPlans = [
  {
    name: "Starter",
    tier: "TIER-01",
    price: "$49",
    yearlyPrice: "$39",
    description: "Perfect for teams exploring voice AI capabilities.",
    features: [
      "1,000 voice minutes/month",
      "5 voice agents",
      "Basic analytics dashboard",
      "Email support",
      "Standard integrations",
      "Community access",
    ],
    cta: "Initialize",
    popular: false,
  },
  {
    name: "Pro",
    tier: "TIER-02",
    price: "$199",
    yearlyPrice: "$159",
    description: "For growing businesses requiring advanced features.",
    features: [
      "10,000 voice minutes/month",
      "Unlimited voice agents",
      "Advanced analytics & insights",
      "Priority support (24hr response)",
      "Custom integrations",
      "Team collaboration tools",
      "White-label options",
      "API access",
      "Custom voice training",
    ],
    cta: "Initialize",
    popular: true,
  },
  {
    name: "Enterprise",
    tier: "TIER-03",
    price: "Custom",
    yearlyPrice: "Custom",
    description: "Custom solutions for large-scale deployments.",
    features: [
      "Unlimited voice minutes",
      "Dedicated infrastructure",
      "Custom AI model training",
      "24/7 support + dedicated CSM",
      "On-premise deployment option",
      "Advanced security & compliance",
      "Custom SLA agreements",
      "Professional services",
      "Volume discounts",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const faqs = [
  {
    question: "What happens when I exceed my voice minutes?",
    answer: "We'll notify you when you reach 80% of your monthly limit. You can either upgrade your plan or purchase additional minutes at $0.05/minute. We never cut off service unexpectedly.",
  },
  {
    question: "Can I switch plans at any time?",
    answer: "Yes! You can upgrade or downgrade your plan at any time. Upgrades take effect immediately, while downgrades apply at the start of your next billing cycle.",
  },
  {
    question: "What's included in the free trial?",
    answer: "Our 14-day free trial includes full access to all Pro features. No credit card required to start. You can test all capabilities before committing.",
  },
  {
    question: "Do you offer discounts for startups?",
    answer: "Yes! We offer special pricing for qualified startups, nonprofits, and educational institutions. Contact our sales team to learn more.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, ACH transfers, and wire transfers for Enterprise plans. All payments are processed securely through Stripe.",
  },
  {
    question: "Is there a long-term contract required?",
    answer: "No. All plans are billed monthly or annually with no long-term commitment. Enterprise plans may include custom contract terms.",
  },
];

function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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
              <Zap className="w-4 h-4 text-violet-400" />
              <span className="text-sm text-white/50">system.access_tiers</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              <span className="text-white">System</span>
              <br />
              <AuroraText className="text-5xl sm:text-6xl lg:text-7xl font-bold">Access Tiers</AuroraText>
            </h1>

            <p className="text-xl text-white/50 leading-relaxed mb-14 max-w-2xl mx-auto">
              Start free and scale as you grow. No hidden fees. Cancel anytime.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className={`text-sm font-medium transition-colors ${!isYearly ? "text-white" : "text-white/40"}`}>
                Monthly
              </span>
              <button
                onClick={() => setIsYearly(!isYearly)}
                className="relative w-16 h-8 rounded-xl bg-white/[0.06] border border-white/[0.1] transition-colors"
              >
                <motion.div
                  className="absolute top-1 w-6 h-6 rounded-lg bg-gradient-to-r from-cyan-500 to-violet-500"
                  animate={{ left: isYearly ? "calc(100% - 28px)" : "4px" }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </button>
              <span className={`text-sm font-medium transition-colors ${isYearly ? "text-white" : "text-white/40"}`}>
                Yearly
              </span>
              {isYearly && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500/15 text-xs text-emerald-400 font-medium"
                >
                  Save 20%
                </motion.span>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="relative py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 items-start">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`relative neural-module p-8 ${
                  plan.popular ? "border-cyan-500/30 bg-cyan-500/[0.02]" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
                )}

                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs text-white/30 tracking-wider">{plan.tier}</span>
                  {plan.popular && (
                    <span className="px-3 py-1 rounded-lg bg-cyan-500/15 text-xs text-cyan-400 font-medium">
                      RECOMMENDED
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{plan.name}</h3>
                <p className="text-sm text-white/50 mb-8">{plan.description}</p>

                <div className="mb-10">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">
                      {plan.price === "Custom" ? "Custom" : isYearly ? plan.yearlyPrice : plan.price}
                    </span>
                    {plan.price !== "Custom" && (
                      <span className="text-sm text-white/40">/month</span>
                    )}
                  </div>
                  {plan.price !== "Custom" && isYearly && (
                    <p className="text-xs text-white/30 mt-2">Billed annually</p>
                  )}
                </div>

                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-lg bg-emerald-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      <span className="text-sm text-white/60">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href={plan.name === "Enterprise" ? "/contact" : "/signup"}>
                  <SystemButton
                    variant={plan.popular ? "primary" : "default"}
                    className="w-full justify-center"
                  >
                    {plan.cta}
                  </SystemButton>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-14"
          >
            <p className="text-sm text-white/30">
              14-day free trial • No credit card required • Cancel anytime
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="relative py-24">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-sm text-white/30 uppercase tracking-widest mb-4 block">
              Feature Matrix
            </span>
            <h2 className="text-3xl font-bold text-white">Compare Tiers</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <SystemPanel className="overflow-hidden p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      <th className="text-left p-6 text-xs text-white/40 uppercase tracking-wider">Feature</th>
                      <th className="text-center p-6 text-sm text-white/50">Starter</th>
                      <th className="text-center p-6 font-semibold text-cyan-400 bg-cyan-500/5">Pro</th>
                      <th className="text-center p-6 text-sm text-white/50">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { feature: "Voice Minutes", starter: "1,000", pro: "10,000", enterprise: "Unlimited" },
                      { feature: "Voice Agents", starter: "5", pro: "Unlimited", enterprise: "Unlimited" },
                      { feature: "Analytics", starter: "Basic", pro: "Advanced", enterprise: "Custom" },
                      { feature: "Support", starter: "Email", pro: "Priority", enterprise: "24/7 + CSM" },
                      { feature: "API Access", starter: false, pro: true, enterprise: true },
                      { feature: "Custom Training", starter: false, pro: true, enterprise: true },
                      { feature: "White Label", starter: false, pro: true, enterprise: true },
                      { feature: "On-Premise", starter: false, pro: false, enterprise: true },
                    ].map((row, i) => (
                      <tr key={row.feature} className={i !== 7 ? "border-b border-white/[0.04]" : ""}>
                        <td className="p-6 text-white/60 text-sm">{row.feature}</td>
                        {["starter", "pro", "enterprise"].map((tier) => (
                          <td key={tier} className={`p-6 text-center ${tier === "pro" ? "bg-cyan-500/5" : ""}`}>
                            {typeof row[tier as keyof typeof row] === "boolean" ? (
                              row[tier as keyof typeof row] ? (
                                <div className="w-6 h-6 rounded-lg bg-emerald-500/15 flex items-center justify-center mx-auto">
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                </div>
                              ) : (
                                <span className="text-white/20">—</span>
                              )
                            ) : (
                              <span className={`text-sm ${tier === "pro" ? "text-white font-medium" : "text-white/50"}`}>
                                {row[tier as keyof typeof row]}
                              </span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SystemPanel>
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
      <section className="relative py-24">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-sm text-white/30 uppercase tracking-widest mb-4 block">
              Knowledge Base
            </span>
            <h2 className="text-3xl font-bold text-white">
              Frequently Asked
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left"
                >
                  <div className="neural-module p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-white font-medium pr-4">{faq.question}</h3>
                      <motion.div
                        animate={{ rotate: openFaq === i ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-5 h-5 text-white/30 flex-shrink-0" />
                      </motion.div>
                    </div>
                    
                    <motion.div
                      initial={false}
                      animate={{
                        height: openFaq === i ? "auto" : 0,
                        opacity: openFaq === i ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-white/50 text-sm leading-relaxed mt-4 pt-4 border-t border-white/[0.05]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <SystemPanel className="p-12 md:p-20" glow>
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/15 via-violet-500/10 to-rose-500/5 border border-white/[0.08] flex items-center justify-center mx-auto mb-8">
                <Sparkles className="w-9 h-9 text-cyan-400" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
                Still Have Questions?
              </h2>
              <p className="text-lg text-white/50 max-w-xl mx-auto mb-10 leading-relaxed">
                Our team is ready to help you find the perfect solution for your needs.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contact">
                  <MagneticHover strength={0.15}>
                    <SystemButton variant="primary" className="text-base px-10 py-4">
                      <span>Contact Sales</span>
                      <ArrowRight className="w-4 h-4" />
                    </SystemButton>
                  </MagneticHover>
                </Link>
              </div>
            </SystemPanel>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Pricing;
