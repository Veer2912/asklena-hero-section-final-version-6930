import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Link } from "wouter";
import { useRef, useState, useEffect, MouseEvent } from "react";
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
  Sparkles,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { FloatingParticles, GradientBlobs, AnimatedGrid, ShimmerButton, AnimatedCounter } from "../components/animated-elements";

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "Obsessed with making voice AI accessible and transformative for every business.",
    color: "#0EA5E9",
  },
  {
    icon: Heart,
    title: "Customer-First",
    description: "Every decision starts with how it impacts our customers. Their success is ours.",
    color: "#F472B6",
  },
  {
    icon: Zap,
    title: "Move Fast",
    description: "We ship quickly, iterate often, and embrace the velocity of innovation.",
    color: "#FBBF24",
  },
  {
    icon: Users,
    title: "Collaborative",
    description: "The best ideas come from diverse perspectives working together openly.",
    color: "#8B5CF6",
  },
];

const team = [
  { name: "Sarah Chen", role: "CEO & Co-founder", bio: "Former VP AI at Google. Stanford PhD.", initials: "SC" },
  { name: "Marcus Williams", role: "CTO & Co-founder", bio: "Built voice systems at Amazon. MIT AI Lab.", initials: "MW" },
  { name: "Elena Rodriguez", role: "Chief Product Officer", bio: "Product leadership at Stripe and Figma.", initials: "ER" },
  { name: "James Park", role: "VP Engineering", bio: "Engineering Director at OpenAI. Berkeley PhD.", initials: "JP" },
  { name: "Aisha Patel", role: "VP Sales", bio: "Enterprise sales leader at Salesforce and Twilio.", initials: "AP" },
  { name: "David Kim", role: "Head of Design", bio: "Design leadership at Apple and Airbnb.", initials: "DK" },
];

const milestones = [
  { year: "2021", title: "Founded", description: "AskLena started with a vision to democratize voice AI.", color: "#0EA5E9" },
  { year: "2022", title: "$12M Seed", description: "Raised funding from top-tier VCs to accelerate development.", color: "#8B5CF6" },
  { year: "2023", title: "1,000+ Customers", description: "Crossed 1,000 enterprise customers across 40 countries.", color: "#10B981" },
  { year: "2024", title: "$50M Series A", description: "Major funding to scale globally and expand capabilities.", color: "#F59E0B" },
];

const stats = [
  { value: 150, suffix: "+", label: "Team Members" },
  { value: 40, suffix: "+", label: "Countries" },
  { value: 10, suffix: "M+", label: "Daily Conversations" },
  { value: 99.9, suffix: "%", label: "Uptime" },
];

// Animated Stats Section
const StatsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.5 });

  return (
    <div ref={containerRef} className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className="text-center relative group"
        >
          {/* Background glow on hover */}
          <motion.div
            className="absolute inset-0 rounded-xl bg-sky-500/10 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"
          />
          
          <motion.div
            className="text-4xl md:text-5xl font-bold text-sky-400 mb-2 relative"
            animate={isInView ? {
              textShadow: [
                "0 0 0px rgba(14,165,233,0)",
                "0 0 20px rgba(14,165,233,0.5)",
                "0 0 0px rgba(14,165,233,0)",
              ],
            } : {}}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
          >
            {isInView ? (
              <AnimatedCounter value={stat.value} suffix={stat.suffix} duration={2} />
            ) : (
              `0${stat.suffix}`
            )}
          </motion.div>
          <div className="text-sm text-white/40">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
};

// Animated Timeline Component
const AnimatedTimeline = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div ref={containerRef} className="relative">
      {/* Animated vertical line */}
      <motion.div
        className="absolute left-6 top-0 bottom-0 w-px"
        style={{
          background: "linear-gradient(180deg, rgba(14,165,233,0.5), rgba(14,165,233,0.2), transparent)",
        }}
        initial={{ scaleY: 0, originY: 0 }}
        animate={isInView ? { scaleY: 1 } : {}}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />

      {/* Traveling light on line */}
      {isInView && (
        <motion.div
          className="absolute left-6 w-2 h-8 -translate-x-1/2 rounded-full bg-sky-500 blur-sm"
          style={{ boxShadow: "0 0 20px rgba(14,165,233,0.8)" }}
          animate={{
            top: ["0%", "100%"],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      )}

      <div className="space-y-10">
        {milestones.map((milestone, i) => (
          <motion.div
            key={milestone.year}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: i * 0.2 + 0.5, duration: 0.5 }}
            className="relative flex items-start gap-8 pl-4"
            onMouseEnter={() => setActiveIndex(i)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            {/* Node */}
            <motion.div
              className="absolute left-6 -translate-x-1/2 w-4 h-4 rounded-full z-10"
              style={{
                backgroundColor: activeIndex === i ? milestone.color : "rgb(14,165,233)",
                boxShadow: `0 0 ${activeIndex === i ? 20 : 10}px ${milestone.color}`,
              }}
              animate={activeIndex === i ? {
                scale: [1, 1.3, 1],
              } : {}}
              transition={{ duration: 1, repeat: activeIndex === i ? Infinity : 0 }}
            />

            {/* Pulse rings when active */}
            {activeIndex === i && [0, 1].map((ring) => (
              <motion.div
                key={ring}
                className="absolute left-6 -translate-x-1/2 w-4 h-4 rounded-full border"
                style={{ borderColor: milestone.color }}
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 3, opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity, delay: ring * 0.5 }}
              />
            ))}

            {/* Card */}
            <motion.div
              className={`ml-12 flex-1 p-6 rounded-2xl border transition-all duration-300 ${
                activeIndex === i
                  ? "bg-white/[0.05] border-white/20"
                  : "bg-white/[0.02] border-white/10"
              }`}
              style={{
                borderColor: activeIndex === i ? `${milestone.color}50` : undefined,
              }}
              whileHover={{ scale: 1.02, x: 4 }}
            >
              {/* Top accent */}
              {activeIndex === i && (
                <motion.div
                  className="absolute -top-px left-1/4 right-1/4 h-px"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${milestone.color}, transparent)`,
                  }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}

              <motion.div
                className="text-2xl font-bold mb-2"
                style={{ color: activeIndex === i ? milestone.color : "#0EA5E9" }}
                animate={activeIndex === i ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 1, repeat: Infinity }}
              >
                {milestone.year}
              </motion.div>
              <h3 className="text-lg font-semibold text-white mb-2">{milestone.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{milestone.description}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// Team Card with 3D effect
const TeamCard = ({ member, index }: { member: typeof team[0]; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    rotateY.set(((e.clientX - centerX) / (rect.width / 2)) * 8);
    rotateX.set(-((e.clientY - centerY) / (rect.height / 2)) * 8);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
      }}
      className="relative"
    >
      {/* Spotlight effect */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: `radial-gradient(300px circle at ${mouseX.get()}px ${mouseY.get()}px, rgba(14,165,233,0.15), transparent 40%)`,
          }}
        />
      )}

      <div className={`relative p-6 rounded-2xl border transition-all duration-300 ${
        isHovered
          ? "bg-sky-500/[0.08] border-sky-500/40"
          : "bg-white/[0.02] border-white/10"
      }`}>
        {/* Top glow */}
        {isHovered && (
          <motion.div
            className="absolute -top-px left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-sky-500 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}

        {/* Avatar */}
        <motion.div
          className={`w-16 h-16 rounded-xl flex items-center justify-center mb-5 border ${
            isHovered ? "bg-sky-500/20 border-sky-500/40" : "bg-sky-500/10 border-sky-500/20"
          }`}
          animate={isHovered ? {
            boxShadow: ["0 0 0px rgba(14,165,233,0)", "0 0 25px rgba(14,165,233,0.5)", "0 0 0px rgba(14,165,233,0)"],
          } : {}}
          transition={{ duration: 1.5, repeat: isHovered ? Infinity : 0 }}
        >
          <span className="text-xl font-bold text-sky-400">{member.initials}</span>
        </motion.div>

        <h3 className={`text-lg font-semibold mb-1 transition-colors ${isHovered ? "text-sky-400" : "text-white"}`}>
          {member.name}
        </h3>
        <p className="text-sm text-sky-400/80 mb-3">{member.role}</p>
        <p className="text-sm text-white/50 leading-relaxed mb-5">{member.bio}</p>

        {/* Social links */}
        <div className="flex gap-3">
          {[Linkedin, Twitter].map((Icon, i) => (
            <motion.a
              key={i}
              href="#"
              className={`p-2 rounded-lg border transition-all ${
                isHovered
                  ? "bg-white/[0.05] border-white/10 hover:bg-sky-500/20 hover:border-sky-500/30"
                  : "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06]"
              }`}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className={`w-4 h-4 ${isHovered ? "text-sky-400" : "text-white/40"}`} />
            </motion.a>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// Values Card with orbital animation
const ValueCard = ({ value, index }: { value: typeof values[0]; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = value.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative"
    >
      <motion.div
        className={`relative p-6 rounded-2xl border transition-all duration-300 ${
          isHovered
            ? "bg-white/[0.05] border-white/20"
            : "bg-white/[0.02] border-white/10"
        }`}
        style={{
          borderColor: isHovered ? `${value.color}50` : undefined,
        }}
        whileHover={{ scale: 1.02, y: -4 }}
      >
        {/* Icon with orbital particles */}
        <div className="relative mb-5">
          <motion.div
            className="w-12 h-12 rounded-xl flex items-center justify-center border"
            style={{
              backgroundColor: `${value.color}15`,
              borderColor: `${value.color}30`,
            }}
            animate={isHovered ? {
              boxShadow: [`0 0 0px ${value.color}00`, `0 0 25px ${value.color}50`, `0 0 0px ${value.color}00`],
            } : {}}
            transition={{ duration: 1.5, repeat: isHovered ? Infinity : 0 }}
          >
            <Icon className="w-5 h-5" style={{ color: value.color }} />
          </motion.div>

          {/* Orbiting particles */}
          {isHovered && (
            <motion.div
              className="absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            >
              {[0, 120, 240].map((angle) => (
                <motion.div
                  key={angle}
                  className="absolute w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: value.color,
                    top: "50%",
                    left: "50%",
                    transform: `rotate(${angle}deg) translateX(30px) translateY(-50%)`,
                    boxShadow: `0 0 8px ${value.color}`,
                  }}
                />
              ))}
            </motion.div>
          )}
        </div>

        <h3 className="text-lg font-semibold mb-3" style={{ color: isHovered ? value.color : "#fff" }}>
          {value.title}
        </h3>
        <p className="text-sm text-white/50 leading-relaxed">{value.description}</p>
      </motion.div>
    </motion.div>
  );
};

function About() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated backgrounds */}
      <div className="fixed inset-0 pointer-events-none">
        <AnimatedGrid opacity={0.4} />
        <GradientBlobs />
        <div className="absolute inset-0 bg-radial-top" />
        <div className="absolute inset-0 bg-vignette" />
      </div>
      <div className="noise-overlay" />

      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-24">
        <FloatingParticles count={25} />

        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                <Award className="w-4 h-4 text-sky-400" />
              </motion.div>
              <span className="text-sm text-white/50">about</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8"
            >
              <span className="text-white">Building the</span>
              <br />
              <span className="text-white">Future of </span>
              <motion.span
                className="text-sky-400 inline-block"
                animate={{
                  textShadow: [
                    "0 0 20px rgba(14,165,233,0.3)",
                    "0 0 40px rgba(14,165,233,0.5)",
                    "0 0 20px rgba(14,165,233,0.3)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Voice
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/50 leading-relaxed max-w-2xl"
            >
              We're researchers, engineers, and dreamers on a mission to make voice AI
              technology accessible to every business in the world.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-16 border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto px-6">
          <StatsSection />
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
              <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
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
                <ShimmerButton primary>
                  <span>Join Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </ShimmerButton>
              </Link>
            </motion.div>

            {/* Mission stats panel */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/10"
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Globe, label: "Global Impact", value: "40+", color: "#0EA5E9" },
                  { icon: Zap, label: "Fast Innovation", value: "2w", color: "#8B5CF6" },
                  { icon: Heart, label: "Customer NPS", value: "78", color: "#F472B6" },
                  { icon: Target, label: "Clear Vision", value: "∞", color: "#10B981" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ scale: 1.05, y: -4 }}
                      className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center group cursor-pointer"
                    >
                      <motion.div
                        animate={{
                          boxShadow: [
                            `0 0 0px ${item.color}00`,
                            `0 0 20px ${item.color}40`,
                            `0 0 0px ${item.color}00`,
                          ],
                        }}
                        transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                        className="inline-block"
                      >
                        <Icon className="w-6 h-6 mx-auto mb-4" style={{ color: item.color }} />
                      </motion.div>
                      <div className="text-2xl font-bold text-white mb-1 group-hover:text-sky-400 transition-colors">
                        {item.value}
                      </div>
                      <span className="text-xs text-white/40">{item.label}</span>
                    </motion.div>
                  );
                })}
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
            <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
              What We Believe
            </span>
            <h2 className="text-4xl font-bold text-white">
              Our Values
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <ValueCard key={value.title} value={value} index={i} />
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
            <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
              History
            </span>
            <h2 className="text-4xl font-bold text-white">
              Our Journey
            </h2>
          </motion.div>

          <AnimatedTimeline />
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
            <span className="text-sm text-sky-400/80 uppercase tracking-widest mb-4 block">
              Leadership
            </span>
            <h2 className="text-4xl font-bold text-white">
              The Team
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <TeamCard key={member.name} member={member} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32">
        <GradientBlobs />

        <div className="max-w-3xl mx-auto px-6 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 mb-8"
              animate={{
                boxShadow: [
                  "0 0 0px rgba(14,165,233,0)",
                  "0 0 30px rgba(14,165,233,0.3)",
                  "0 0 0px rgba(14,165,233,0)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span className="text-sm text-sky-400 font-medium">Join us</span>
            </motion.div>

            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
              Ready to Join Our Mission?
            </h2>
            <p className="text-lg text-white/50 mb-10 max-w-xl mx-auto">
              We're always looking for talented individuals who share our passion for voice AI.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact">
                <ShimmerButton primary className="text-base px-8 py-4">
                  <span>View Open Positions</span>
                  <ArrowRight className="w-4 h-4" />
                </ShimmerButton>
              </Link>
              <Link href="/contact">
                <ShimmerButton className="text-base px-8 py-4">
                  <span>Get in Touch</span>
                </ShimmerButton>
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
