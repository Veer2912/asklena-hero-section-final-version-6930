import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Check, ArrowRight, ChevronDown, Terminal, Zap } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import {
  SystemPanel,
  NeuralModule,
  SystemButton,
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
              <Zap className="w-4 h-4 text-violet-400" />
              <span className="font-mono text-sm text-white/50">system.access_tiers</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              <span className="text-white">System</span>
              <br />
              <span className="text-glow-violet">Access Tiers</span>
            </h1>

            <p className="text-xl text-white/50 leading-relaxed mb-12 max-w-2xl mx-auto">
              Start free and scale as you grow. No hidden fees. Cancel anytime.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className={`font-mono text-sm transition-colors ${!isYearly ? "text-white" : "text-white/40"}`}>
                Monthly
              </span>
              <button
                onClick={() => setIsYearly(!isYearly)}
                className="relative w-16 h-8 rounded-lg bg-white/[0.06] border border-white/[0.1] transition-colors"
              >
                <motion.div
                  className="absolute top-1 w-6 h-6 rounded bg-gradient-to-r from-blue-500 to-violet-500"
                  animate={{ left: isYearly ? "calc(100% - 28px)" : "4px" }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </button>
              <span className={`font-mono text-sm transition-colors ${isYearly ? "text-white" : "text-white/40"}`}>
                Yearly
              </span>
              {isYearly && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="px-3 py-1 rounded bg-emerald-500/20 font-mono text-xs text-emerald-400"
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
                  plan.popular ? "border-blue-500/30 bg-blue-500/[0.02]" : ""
                }`}
              >
                {/* Popular indicator */}
                {plan.popular && (
                  <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
                )}

                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-white/30">{plan.tier}</span>
                  {plan.popular && (
                    <span className="px-2 py-1 rounded bg-blue-500/20 font-mono text-xs text-blue-400">
                      RECOMMENDED
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-sm text-white/50 mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">
                      {plan.price === "Custom" ? "Custom" : isYearly ? plan.yearlyPrice : plan.price}
                    </span>
                    {plan.price !== "Custom" && (
                      <span className="font-mono text-sm text-white/40">/month</span>
                    )}
                  </div>
                  {plan.price !== "Custom" && isYearly && (
                    <p className="font-mono text-xs text-white/30 mt-1">Billed annually</p>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <div className="w-4 h-4 rounded bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 text-cyan-400" />
                      </div>
                      <span className="text-sm text-white/60">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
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

          {/* Note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="font-mono text-xs text-white/30">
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
            className="text-center mb-12"
          >
            <span className="font-mono text-xs text-white/30 uppercase tracking-widest mb-4 block">
              // Feature Matrix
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
                      <th className="text-left p-6 font-mono text-xs text-white/40 uppercase">Feature</th>
                      <th className="text-center p-6 font-mono text-xs text-white/50">Starter</th>
                      <th className="text-center p-6 font-semibold text-cyan-400 bg-blue-500/5">Pro</th>
                      <th className="text-center p-6 font-mono text-xs text-white/50">Enterprise</th>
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
                        <td className="p-6 text-white/60 font-mono text-sm">{row.feature}</td>
                        {["starter", "pro", "enterprise"].map((tier) => (
                          <td key={tier} className={`p-6 text-center ${tier === "pro" ? "bg-blue-500/5" : ""}`}>
                            {typeof row[tier as keyof typeof row] === "boolean" ? (
                              row[tier as keyof typeof row] ? (
                                <div className="w-5 h-5 rounded bg-emerald-500/20 flex items-center justify-center mx-auto">
                                  <Check className="w-3 h-3 text-emerald-400" />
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

      {/* FAQ Section */}
      <section className="relative py-24">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="font-mono text-xs text-white/30 uppercase tracking-widest mb-4 block">
              // Support Queries
            </span>
            <h2 className="text-3xl font-bold text-white">Frequently Asked</h2>
          </motion.div>

          <div className="space-y-3">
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
                  className="w-full neural-module p-6 text-left group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-white group-hover:text-cyan-400 transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-white/40 transition-transform ${
                        openFaq === i ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                  {openFaq === i && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 text-white/50 text-sm leading-relaxed"
                    >
                      {faq.answer}
                    </motion.p>
                  )}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <SystemPanel className="p-12" glow>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-4">
                Still Have Questions?
              </h2>
              <p className="text-lg text-white/50 max-w-xl mx-auto mb-8">
                Our team is here to help you find the perfect plan for your needs.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/signup">
                  <SystemButton variant="primary">
                    <span>Start Free Trial</span>
                    <ArrowRight className="w-4 h-4" />
                  </SystemButton>
                </Link>
                <Link href="/contact">
                  <SystemButton variant="default">
                    Talk to Sales
                  </SystemButton>
                </Link>
              </div>
            </motion.div>
          </SystemPanel>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Pricing;
