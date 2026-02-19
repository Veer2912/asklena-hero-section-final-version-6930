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

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "Obsessed with making voice AI accessible and transformative for every business.",
  },
  {
    icon: Heart,
    title: "Customer-First",
    description: "Every decision starts with how it impacts our customers. Their success is ours.",
  },
  {
    icon: Zap,
    title: "Move Fast",
    description: "We ship quickly, iterate often, and embrace the velocity of innovation.",
  },
  {
    icon: Users,
    title: "Collaborative",
    description: "The best ideas come from diverse perspectives working together openly.",
  },
];

const team = [
  { name: "Sarah Chen", role: "CEO & Co-founder", bio: "Former VP AI at Google. Stanford PhD." },
  { name: "Marcus Williams", role: "CTO & Co-founder", bio: "Built voice systems at Amazon. MIT AI Lab." },
  { name: "Elena Rodriguez", role: "Chief Product Officer", bio: "Product leadership at Stripe and Figma." },
  { name: "James Park", role: "VP Engineering", bio: "Engineering Director at OpenAI. Berkeley PhD." },
  { name: "Aisha Patel", role: "VP Sales", bio: "Enterprise sales leader at Salesforce and Twilio." },
  { name: "David Kim", role: "Head of Design", bio: "Design leadership at Apple and Airbnb." },
];

const milestones = [
  { year: "2021", title: "Founded", description: "AskLena started with a vision to democratize voice AI." },
  { year: "2022", title: "$12M Seed", description: "Raised funding from top-tier VCs to accelerate development." },
  { year: "2023", title: "1,000+ Customers", description: "Crossed 1,000 enterprise customers across 40 countries." },
  { year: "2024", title: "$50M Series A", description: "Major funding to scale globally and expand capabilities." },
];

const stats = [
  { value: "150+", label: "Team Members" },
  { value: "40+", label: "Countries" },
  { value: "10M+", label: "Daily Conversations" },
  { value: "99.9%", label: "Uptime" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function About() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <div className="fixed inset-0 system-grid opacity-40 pointer-events-none" />
      <div className="fixed inset-0 bg-radial-top pointer-events-none" />
      <div className="fixed inset-0 bg-vignette pointer-events-none" />
      <div className="noise-overlay" />

      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="max-w-4xl"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8">
              <Award className="w-4 h-4 text-indigo-400" />
              <span className="text-sm text-white/50">about</span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              <span className="text-white">Building the</span>
              <br />
              <span className="text-white">Future of </span>
              <span className="text-indigo-400">Voice</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-xl text-white/50 leading-relaxed max-w-2xl">
              We're researchers, engineers, and dreamers on a mission to make voice AI 
              technology accessible to every business in the world.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-16 border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto px-6">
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
                <div className="text-4xl md:text-5xl font-bold text-indigo-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-white/40">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="relative py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm text-indigo-400/80 uppercase tracking-widest mb-4 block">
                Our Purpose
              </span>
              <h2 className="text-4xl font-bold mb-6 text-white">
                Our Mission
              </h2>
              <p className="text-lg text-white/50 leading-relaxed mb-6">
                Voice is the most natural form of human communication, yet for decades 
                it's been relegated to simple commands and robotic interactions.
              </p>
              <p className="text-lg text-white/50 leading-relaxed mb-10">
                We believe every business deserves access to voice AI that truly understands 
                and responds with human-like intelligence. AskLena was founded to democratize 
                this technology.
              </p>
              <Link href="/contact">
                <motion.button
                  className="system-button system-button-primary"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Join Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="system-panel p-8"
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Globe, label: "Global Impact", value: "40+" },
                  { icon: Zap, label: "Fast Innovation", value: "2w" },
                  { icon: Heart, label: "Customer NPS", value: "78" },
                  { icon: Target, label: "Clear Vision", value: "∞" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center"
                  >
                    <item.icon className="w-6 h-6 text-indigo-400 mx-auto mb-4" />
                    <div className="text-2xl font-bold text-white mb-1">{item.value}</div>
                    <span className="text-xs text-white/40">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-24 border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm text-indigo-400/80 uppercase tracking-widest mb-4 block">
              What We Believe
            </span>
            <h2 className="text-4xl font-bold text-white">
              Our Values
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="neural-module"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-5">
                  <value.icon className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{value.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-24">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm text-indigo-400/80 uppercase tracking-widest mb-4 block">
              History
            </span>
            <h2 className="text-4xl font-bold text-white">
              Our Journey
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-indigo-500/20 to-transparent" />

            <div className="space-y-10">
              {milestones.map((milestone, i) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative flex items-start gap-8 pl-4"
                >
                  <div className="absolute left-6 -translate-x-1/2 w-3 h-3 rounded-full bg-indigo-500 z-10" style={{ boxShadow: "0 0 10px rgba(99,102,241,0.5)" }} />

                  <div className="ml-12 system-panel p-6">
                    <div className="text-2xl font-bold text-indigo-400 mb-2">{milestone.year}</div>
                    <h3 className="text-lg font-semibold text-white mb-2">{milestone.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative py-24 border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm text-indigo-400/80 uppercase tracking-widest mb-4 block">
              Leadership
            </span>
            <h2 className="text-4xl font-bold text-white">
              The Team
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="neural-module"
              >
                <div className="w-14 h-14 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-5">
                  <span className="text-lg font-bold text-indigo-400">
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{member.name}</h3>
                <p className="text-sm text-indigo-400/80 mb-3">{member.role}</p>
                <p className="text-sm text-white/50 leading-relaxed mb-5">{member.bio}</p>
                
                <div className="flex gap-3">
                  <a href="#" className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-colors">
                    <Linkedin className="w-4 h-4 text-white/40" />
                  </a>
                  <a href="#" className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-colors">
                    <Twitter className="w-4 h-4 text-white/40" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="system-panel p-12 md:p-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
              Join Our Mission
            </h2>
            <p className="text-lg text-white/50 max-w-xl mx-auto leading-relaxed mb-10">
              We're looking for exceptional people to help us build the future of voice AI.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <motion.button
                  className="system-button system-button-primary text-base px-10 py-4"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>View Open Roles</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button
                  className="system-button text-base px-10 py-4"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Contact Us
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About;
