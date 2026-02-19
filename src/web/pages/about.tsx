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
import {
  SystemPanel,
  NeuralModule,
  SystemButton,
  AuroraText,
  MagneticHover,
} from "../components/system/SystemComponents";

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "Obsessed with making voice AI accessible and transformative for every business.",
    color: "cyan",
  },
  {
    icon: Heart,
    title: "Customer-First",
    description: "Every decision starts with how it impacts our customers. Their success is ours.",
    color: "rose",
  },
  {
    icon: Zap,
    title: "Move Fast",
    description: "We ship quickly, iterate often, and embrace the velocity of innovation.",
    color: "amber",
  },
  {
    icon: Users,
    title: "Collaborative",
    description: "The best ideas come from diverse perspectives working together openly.",
    color: "violet",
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

const colorMap: Record<string, { bg: string; border: string; text: string }> = {
  cyan: { bg: "bg-cyan-500/10", border: "border-cyan-500/20", text: "text-cyan-400" },
  violet: { bg: "bg-violet-500/10", border: "border-violet-500/20", text: "text-violet-400" },
  amber: { bg: "bg-amber-500/10", border: "border-amber-500/20", text: "text-amber-400" },
  rose: { bg: "bg-rose-500/10", border: "border-rose-500/20", text: "text-rose-400" },
};

function About() {
  return (
    <div className="min-h-screen bg-[#09090B] text-white overflow-x-hidden">
      <div className="fixed inset-0 system-grid opacity-30 pointer-events-none" />
      <div className="fixed inset-0 bg-radial-top pointer-events-none" />
      <div className="fixed inset-0 bg-vignette pointer-events-none" />
      <div className="noise-overlay" />

      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] mb-8">
              <Award className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-white/50">system.about</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
              <span className="text-white">Building the</span>
              <br />
              <span className="text-white">Future of </span>
              <AuroraText className="text-5xl sm:text-6xl lg:text-7xl font-bold">Voice</AuroraText>
            </h1>

            <p className="text-xl text-white/50 leading-relaxed max-w-2xl">
              We're researchers, engineers, and dreamers on a mission to make voice AI 
              technology accessible to every business in the world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-16">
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
                <div className="text-4xl md:text-5xl font-bold text-glow-cyan mb-2">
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
              <span className="text-sm text-white/30 uppercase tracking-widest mb-4 block">
                Core Directive
              </span>
              <h2 className="text-4xl font-bold mb-6">
                <span className="text-white">Our </span>
                <span className="text-glow-violet">Mission</span>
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
              <MagneticHover strength={0.15}>
                <SystemButton variant="primary">
                  <span>Join Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </SystemButton>
              </MagneticHover>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SystemPanel className="p-8" glow>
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
                      <item.icon className="w-6 h-6 text-cyan-400 mx-auto mb-4" />
                      <div className="text-2xl font-bold text-white mb-1">{item.value}</div>
                      <span className="text-xs text-white/40">{item.label}</span>
                    </motion.div>
                  ))}
                </div>
              </SystemPanel>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm text-white/30 uppercase tracking-widest mb-4 block">
              Operating Principles
            </span>
            <h2 className="text-4xl font-bold">
              <span className="text-white">Our </span>
              <span className="text-glow-cyan">Values</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value, i) => {
              const colors = colorMap[value.color];
              return (
                <NeuralModule key={value.title} delay={i * 0.1}>
                  <div className={`w-14 h-14 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center mb-5`}>
                    <value.icon className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3">{value.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{value.description}</p>
                </NeuralModule>
              );
            })}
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
            <span className="text-sm text-white/30 uppercase tracking-widest mb-4 block">
              System Log
            </span>
            <h2 className="text-4xl font-bold">
              <span className="text-white">Our </span>
              <span className="text-glow-violet">Journey</span>
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-violet-500/30 to-transparent" />

            <div className="space-y-14">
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
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 z-10">
                    <div className="absolute inset-0 rounded-full bg-cyan-500 animate-ping opacity-30" />
                  </div>

                  <div className={`flex-1 ml-20 md:ml-0 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                    <SystemPanel className="inline-block text-left p-6">
                      <div className="text-3xl font-bold text-glow-cyan mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-white mb-2">{milestone.title}</h3>
                      <p className="text-white/50 text-sm leading-relaxed">{milestone.description}</p>
                    </SystemPanel>
                  </div>

                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm text-white/30 uppercase tracking-widest mb-4 block">
              Core Contributors
            </span>
            <h2 className="text-4xl font-bold">
              <span className="text-white">The </span>
              <span className="text-glow-cyan">Team</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <NeuralModule>
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500/15 via-violet-500/10 to-rose-500/5 flex items-center justify-center mb-5 border border-white/[0.06]">
                    <span className="text-xl font-bold text-white/80">
                      {member.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-1">{member.name}</h3>
                  <p className="text-sm text-cyan-400/80 mb-3">{member.role}</p>
                  <p className="text-sm text-white/50 leading-relaxed">{member.bio}</p>

                  <div className="flex gap-3 mt-5 pt-5 border-t border-white/[0.05]">
                    <a href="#" className="w-9 h-9 rounded-lg bg-white/[0.04] flex items-center justify-center hover:bg-white/[0.08] transition-colors">
                      <Linkedin className="w-4 h-4 text-white/50" />
                    </a>
                    <a href="#" className="w-9 h-9 rounded-lg bg-white/[0.04] flex items-center justify-center hover:bg-white/[0.08] transition-colors">
                      <Twitter className="w-4 h-4 text-white/50" />
                    </a>
                  </div>
                </NeuralModule>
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
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
                Join Our Mission
              </h2>
              <p className="text-lg text-white/50 max-w-xl mx-auto mb-10 leading-relaxed">
                We're always looking for talented individuals who share our vision.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <MagneticHover strength={0.15}>
                  <SystemButton variant="primary" className="text-base px-10 py-4">
                    <span>View Open Positions</span>
                    <ArrowRight className="w-4 h-4" />
                  </SystemButton>
                </MagneticHover>
              </div>
            </SystemPanel>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About;
