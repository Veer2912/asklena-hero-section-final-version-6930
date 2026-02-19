import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Check, ArrowRight, Sparkles, HelpCircle } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { GlassCard, PricingCard } from "../components/glass-card";

const pricingPlans = [
  {
    name: "Starter",
    price: "$49",
    yearlyPrice: "$39",
    description: "Perfect for small teams and startups exploring voice AI.",
    features: [
      "1,000 voice minutes/month",
      "5 voice agents",
      "Basic analytics dashboard",
      "Email support",
      "Standard integrations",
      "Community access",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Pro",
    price: "$199",
    yearlyPrice: "$159",
    description: "For growing businesses that need more power and features.",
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
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    yearlyPrice: "Custom",
    description: "Custom solutions for large-scale voice AI deployments.",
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
    answer:
      "We'll notify you when you reach 80% of your monthly limit. You can either upgrade your plan or purchase additional minutes at $0.05/minute. We never cut off service unexpectedly.",
  },
  {
    question: "Can I switch plans at any time?",
    answer:
      "Yes! You can upgrade or downgrade your plan at any time. Upgrades take effect immediately, while downgrades apply at the start of your next billing cycle.",
  },
  {
    question: "What's included in the free trial?",
    answer:
      "Our 14-day free trial includes full access to all Pro features. No credit card required to start. You can test all capabilities before committing.",
  },
  {
    question: "Do you offer discounts for startups or nonprofits?",
    answer:
      "Yes! We offer special pricing for qualified startups, nonprofits, and educational institutions. Contact our sales team to learn more.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, ACH transfers, and wire transfers for Enterprise plans. All payments are processed securely through Stripe.",
  },
  {
    question: "Is there a long-term contract required?",
    answer:
      "No. All plans are billed monthly or annually with no long-term commitment. Enterprise plans may include custom contract terms.",
  },
];

function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#020203] text-white overflow-x-hidden">
      <div className="fixed inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="fixed inset-0 bg-radial pointer-events-none" />

      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 mb-8"
            >
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span className="text-sm text-white/70">Simple Pricing</span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              Plans that scale
              <br />
              <span className="text-gradient-violet">with you</span>
            </h1>

            <p className="text-xl text-white/60 leading-relaxed mb-12 max-w-2xl mx-auto">
              Start free and upgrade as you grow. No hidden fees, no surprises.
              Cancel anytime.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mb-4">
              <span
                className={`text-sm font-medium transition-colors ${
                  !isYearly ? "text-white" : "text-white/50"
                }`}
              >
                Monthly
              </span>
              <button
                onClick={() => setIsYearly(!isYearly)}
                className="relative w-16 h-8 rounded-full bg-white/10 border border-white/10 transition-colors"
              >
                <motion.div
                  className="absolute top-1 w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                  animate={{ left: isYearly ? "calc(100% - 28px)" : "4px" }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </button>
              <span
                className={`text-sm font-medium transition-colors ${
                  isYearly ? "text-white" : "text-white/50"
                }`}
              >
                Yearly
              </span>
              {isYearly && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm font-medium"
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
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -8 }}
                className={`
                  relative rounded-2xl p-8
                  ${plan.popular ? "glass-strong border-blue-500/30" : "glass-card"}
                `}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-medium">
                      Most Popular
                    </div>
                  </div>
                )}

                {/* Glow effect for popular */}
                {plan.popular && (
                  <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-blue-500/20 to-violet-500/20 blur-xl opacity-50 -z-10" />
                )}

                {/* Header */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-white/50 text-sm">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold text-white">
                      {plan.price === "Custom"
                        ? "Custom"
                        : isYearly
                        ? plan.yearlyPrice
                        : plan.price}
                    </span>
                    {plan.price !== "Custom" && (
                      <span className="text-white/50 text-lg">/month</span>
                    )}
                  </div>
                  {plan.price !== "Custom" && isYearly && (
                    <p className="text-sm text-white/40 mt-1">
                      Billed annually
                    </p>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-blue-400" />
                      </div>
                      <span className="text-white/70 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link href={plan.name === "Enterprise" ? "/contact" : "/signup"}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`
                      w-full py-3.5 rounded-xl font-semibold transition-all
                      ${
                        plan.popular
                          ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
                          : "bg-white/[0.06] text-white border border-white/[0.1] hover:bg-white/[0.1] hover:border-white/[0.15]"
                      }
                    `}
                  >
                    {plan.cta}
                  </motion.button>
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
            <p className="text-white/40">
              All plans include 14-day free trial • No credit card required •
              Cancel anytime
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
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">
              Compare <span className="text-gradient-blue">features</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard className="overflow-hidden p-0" hover={false}>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      <th className="text-left p-6 text-white/50 font-medium">
                        Feature
                      </th>
                      <th className="text-center p-6 text-white/70 font-medium">
                        Starter
                      </th>
                      <th className="text-center p-6 text-white font-semibold bg-blue-500/5">
                        Pro
                      </th>
                      <th className="text-center p-6 text-white/70 font-medium">
                        Enterprise
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        feature: "Voice Minutes",
                        starter: "1,000",
                        pro: "10,000",
                        enterprise: "Unlimited",
                      },
                      {
                        feature: "Voice Agents",
                        starter: "5",
                        pro: "Unlimited",
                        enterprise: "Unlimited",
                      },
                      {
                        feature: "Analytics",
                        starter: "Basic",
                        pro: "Advanced",
                        enterprise: "Custom",
                      },
                      {
                        feature: "Support",
                        starter: "Email",
                        pro: "Priority",
                        enterprise: "24/7 + CSM",
                      },
                      {
                        feature: "API Access",
                        starter: false,
                        pro: true,
                        enterprise: true,
                      },
                      {
                        feature: "Custom Training",
                        starter: false,
                        pro: true,
                        enterprise: true,
                      },
                      {
                        feature: "White Label",
                        starter: false,
                        pro: true,
                        enterprise: true,
                      },
                      {
                        feature: "SSO/SAML",
                        starter: false,
                        pro: false,
                        enterprise: true,
                      },
                      {
                        feature: "Dedicated Infrastructure",
                        starter: false,
                        pro: false,
                        enterprise: true,
                      },
                    ].map((row, i) => (
                      <tr
                        key={row.feature}
                        className={
                          i !== 8 ? "border-b border-white/[0.06]" : ""
                        }
                      >
                        <td className="p-6 text-white/70">{row.feature}</td>
                        {["starter", "pro", "enterprise"].map((plan) => (
                          <td
                            key={plan}
                            className={`p-6 text-center ${
                              plan === "pro" ? "bg-blue-500/5" : ""
                            }`}
                          >
                            {typeof row[plan as keyof typeof row] ===
                            "boolean" ? (
                              row[plan as keyof typeof row] ? (
                                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
                                  <Check className="w-4 h-4 text-green-400" />
                                </div>
                              ) : (
                                <span className="text-white/30">—</span>
                              )
                            ) : (
                              <span
                                className={
                                  plan === "pro"
                                    ? "text-white font-medium"
                                    : "text-white/60"
                                }
                              >
                                {row[plan as keyof typeof row]}
                              </span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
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
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">
              Frequently asked{" "}
              <span className="text-gradient-violet">questions</span>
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
                  className="w-full glass-card p-6 text-left"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium pr-4">
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: openFaq === i ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <HelpCircle className="w-5 h-5 text-white/40 flex-shrink-0" />
                    </motion.div>
                  </div>
                  <motion.div
                    initial={false}
                    animate={{
                      height: openFaq === i ? "auto" : 0,
                      opacity: openFaq === i ? 1 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="text-white/60 mt-4 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-violet-500/20 via-blue-500/20 to-violet-500/20 rounded-3xl blur-2xl opacity-50" />
            <GlassCard className="p-12 text-center" hover={false}>
              <h2 className="text-4xl font-bold mb-6">
                Still have questions?
              </h2>
              <p className="text-lg text-white/50 mb-8 max-w-xl mx-auto">
                Our team is here to help. Schedule a call to discuss your needs
                and find the perfect plan.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contact">
                  <motion.button
                    className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold flex items-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Talk to Sales
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
                <motion.button
                  className="px-8 py-4 rounded-xl glass border border-white/10 text-white font-semibold hover:bg-white/[0.06] transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View Documentation
                </motion.button>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Pricing;
