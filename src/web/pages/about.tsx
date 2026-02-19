import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Target,
  Heart,
  Zap,
  Users,
  Globe,
  Award,
  ArrowRight,
  Linkedin,
  Twitter,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { GlassCard, FeatureCard } from "../components/glass-card";

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description:
      "We're obsessed with making voice AI accessible and transformative for every business.",
  },
  {
    icon: Heart,
    title: "Customer-First",
    description:
      "Every decision starts with how it impacts our customers. Their success is our success.",
  },
  {
    icon: Zap,
    title: "Move Fast",
    description:
      "We ship quickly, iterate often, and embrace the velocity of innovation.",
  },
  {
    icon: Users,
    title: "Collaborative",
    description:
      "The best ideas come from diverse perspectives working together openly.",
  },
];

const team = [
  {
    name: "Sarah Chen",
    role: "CEO & Co-founder",
    bio: "Former VP of AI at Google. Stanford CS PhD.",
    image: null,
  },
  {
    name: "Marcus Williams",
    role: "CTO & Co-founder",
    bio: "Built voice systems at Amazon Alexa. MIT AI Lab.",
    image: null,
  },
  {
    name: "Elena Rodriguez",
    role: "Chief Product Officer",
    bio: "Product leadership at Stripe and Figma.",
    image: null,
  },
  {
    name: "James Park",
    role: "VP of Engineering",
    bio: "Engineering Director at OpenAI. Berkeley PhD.",
    image: null,
  },
  {
    name: "Aisha Patel",
    role: "VP of Sales",
    bio: "Enterprise sales leader at Salesforce and Twilio.",
    image: null,
  },
  {
    name: "David Kim",
    role: "Head of Design",
    bio: "Design leadership at Apple and Airbnb.",
    image: null,
  },
];

const milestones = [
  {
    year: "2021",
    title: "Founded",
    description: "AskLena started in a garage with a vision to democratize voice AI.",
  },
  {
    year: "2022",
    title: "$12M Seed Round",
    description: "Raised funding from top-tier VCs to accelerate development.",
  },
  {
    year: "2023",
    title: "1,000+ Customers",
    description: "Crossed 1,000 enterprise customers across 40 countries.",
  },
  {
    year: "2024",
    title: "$50M Series A",
    description: "Major funding to scale globally and expand platform capabilities.",
  },
];

const stats = [
  { value: "150+", label: "Team Members" },
  { value: "40+", label: "Countries" },
  { value: "10M+", label: "Daily Conversations" },
  { value: "99.9%", label: "Uptime" },
];

function About() {
  return (
    <div className="min-h-screen bg-[#020203] text-white overflow-x-hidden">
      <div className="fixed inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="fixed inset-0 bg-radial pointer-events-none" />

      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 mb-8"
            >
              <Award className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-white/70">About Us</span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              Building the future
              <br />
              of <span className="text-gradient-blue">voice</span>
            </h1>

            <p className="text-xl text-white/60 leading-relaxed max-w-2xl">
              We're a team of researchers, engineers, and dreamers on a mission
              to make voice AI technology accessible to every business in the
              world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-gradient-blue mb-2">
                  {stat.value}
                </div>
                <div className="text-white/50">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">
                Our <span className="text-gradient-violet">Mission</span>
              </h2>
              <p className="text-lg text-white/60 leading-relaxed mb-6">
                Voice is the most natural form of human communication, yet for
                decades it's been relegated to simple commands and robotic
                interactions. We believe every business deserves access to
                voice AI that truly understands and responds with human-like
                intelligence.
              </p>
              <p className="text-lg text-white/60 leading-relaxed mb-8">
                AskLena was founded to democratize this technology — making it
                as easy to deploy an intelligent voice agent as it is to set up
                a chatbot. We're building the operating system for voice
                intelligence.
              </p>
              <div className="flex gap-4">
                <Link href="/careers">
                  <motion.button
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold flex items-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Join Our Team
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-violet-500/20 rounded-3xl blur-2xl opacity-50" />
              <GlassCard className="p-8" hover={false}>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Globe, label: "Global Impact" },
                    { icon: Zap, label: "Fast Innovation" },
                    { icon: Heart, label: "Customer Love" },
                    { icon: Target, label: "Clear Vision" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="p-6 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center"
                    >
                      <item.icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                      <span className="text-white/70 text-sm">{item.label}</span>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">
              Our <span className="text-gradient-blue">Values</span>
            </h2>
            <p className="text-lg text-white/50 max-w-2xl mx-auto">
              The principles that guide everything we do.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <FeatureCard
                key={value.title}
                icon={value.icon}
                title={value.title}
                description={value.description}
                delay={i * 0.1}
                accentColor={i % 3 === 0 ? "blue" : i % 3 === 1 ? "violet" : "cyan"}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-24">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">
              Our <span className="text-gradient-violet">Journey</span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-violet-500/50 to-transparent" />

            <div className="space-y-12">
              {milestones.map((milestone, i) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative flex items-center gap-8 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Node */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 z-10" />

                  {/* Content */}
                  <div
                    className={`flex-1 ml-20 md:ml-0 ${
                      i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                    }`}
                  >
                    <GlassCard className="inline-block text-left" hover={false}>
                      <div className="text-3xl font-bold text-gradient-blue mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-white/60">{milestone.description}</p>
                    </GlassCard>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">
              Meet the <span className="text-gradient-blue">Team</span>
            </h2>
            <p className="text-lg text-white/50 max-w-2xl mx-auto">
              World-class talent from the best companies in tech.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass-card p-6 group"
              >
                {/* Avatar placeholder */}
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/30 to-violet-500/30 flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-white">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-blue-400 text-sm mb-3">{member.role}</p>
                <p className="text-white/50 text-sm mb-4">{member.bio}</p>

                {/* Social links */}
                <div className="flex gap-2">
                  <motion.a
                    href="#"
                    className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.08] transition-all"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Linkedin className="w-4 h-4" />
                  </motion.a>
                  <motion.a
                    href="#"
                    className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.08] transition-all"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Twitter className="w-4 h-4" />
                  </motion.a>
                </div>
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
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-blue-500/20 rounded-3xl blur-2xl opacity-50" />
            <GlassCard className="p-12 text-center" hover={false}>
              <h2 className="text-4xl font-bold mb-6">
                Join our mission
              </h2>
              <p className="text-lg text-white/50 mb-8 max-w-xl mx-auto">
                We're always looking for talented individuals who share our
                vision for the future of voice AI.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <motion.button
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold flex items-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View Open Positions
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
                <Link href="/contact">
                  <motion.button
                    className="px-8 py-4 rounded-xl glass border border-white/10 text-white font-semibold hover:bg-white/[0.06] transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Contact Us
                  </motion.button>
                </Link>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About;
