import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

interface Step {
  num: string;
  title: string;
  desc: string;
}

interface Props {
  steps: Step[];
}

export const AnimatedPipeline = ({ steps }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const [activeStep, setActiveStep] = useState(0);

  // Auto-cycle through steps
  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isInView, steps.length]);

  return (
    <div ref={containerRef} className="relative">
      {/* Background effects */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
      >
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-sky-500/5 blur-3xl" />
      </motion.div>

      {/* Main pipeline visualization */}
      <div className="relative grid md:grid-cols-4 gap-6 md:gap-4">
        {/* Connection line (desktop) */}
        <div className="hidden md:block absolute top-[60px] left-[12.5%] right-[12.5%] h-px">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          {/* Animated beam */}
          <motion.div
            className="absolute top-0 h-full w-32 bg-gradient-to-r from-transparent via-sky-500/80 to-transparent"
            animate={isInView ? {
              left: ["-128px", "100%"],
            } : {}}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Particle dots traveling */}
          {isInView && [...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-sky-400"
              style={{ boxShadow: "0 0 15px rgba(14,165,233,0.8)" }}
              animate={{
                left: ["-8px", "calc(100% + 8px)"],
                opacity: [0, 1, 1, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.6,
                ease: "linear",
              }}
            />
          ))}
        </div>

        {steps.map((step, i) => {
          const isActive = activeStep === i;
          const isPast = i < activeStep;
          
          return (
            <motion.div
              key={step.num}
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.5 }}
            >
              {/* Step card */}
              <motion.div
                className={`relative p-6 rounded-2xl border transition-all duration-500 cursor-pointer ${
                  isActive 
                    ? "bg-sky-500/10 border-sky-500/50" 
                    : "bg-white/[0.02] border-white/10 hover:border-white/20"
                }`}
                whileHover={{ scale: 1.02, y: -4 }}
                onClick={() => setActiveStep(i)}
              >
                {/* Active glow */}
                {isActive && (
                  <motion.div
                    className="absolute -inset-px rounded-2xl bg-gradient-to-r from-sky-500/20 via-sky-500/40 to-sky-500/20"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}

                {/* Top connector dot (desktop) */}
                <div className="hidden md:block absolute -top-[25px] left-1/2 -translate-x-1/2">
                  <motion.div
                    className={`w-4 h-4 rounded-full border-2 ${
                      isActive || isPast
                        ? "bg-sky-500 border-sky-400"
                        : "bg-black border-white/20"
                    }`}
                    animate={isActive ? { 
                      scale: [1, 1.3, 1],
                      boxShadow: [
                        "0 0 0px rgba(14,165,233,0)", 
                        "0 0 20px rgba(14,165,233,0.8)",
                        "0 0 0px rgba(14,165,233,0)"
                      ]
                    } : {}}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  
                  {/* Pulse rings when active */}
                  {isActive && [0, 1].map((ring) => (
                    <motion.div
                      key={ring}
                      className="absolute inset-0 rounded-full border border-sky-500"
                      initial={{ scale: 1, opacity: 0.5 }}
                      animate={{ scale: 3, opacity: 0 }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: ring * 0.5 }}
                    />
                  ))}
                </div>

                {/* Content wrapper */}
                <div className="relative z-10">
                  {/* Number badge with orbit */}
                  <div className="relative w-14 h-14 mb-5">
                    <motion.div
                      className={`w-full h-full rounded-xl flex items-center justify-center border ${
                        isActive
                          ? "bg-sky-500 border-sky-400 text-white"
                          : "bg-sky-500/10 border-sky-500/30 text-sky-400"
                      }`}
                      animate={isActive ? {
                        boxShadow: [
                          "0 0 0px rgba(14,165,233,0.3)",
                          "0 0 30px rgba(14,165,233,0.6)",
                          "0 0 0px rgba(14,165,233,0.3)"
                        ]
                      } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <span className="text-xl font-bold">{step.num}</span>
                    </motion.div>

                    {/* Orbiting particles when active */}
                    {isActive && (
                      <motion.div
                        className="absolute inset-0"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      >
                        {[0, 120, 240].map((angle) => (
                          <motion.div
                            key={angle}
                            className="absolute w-2 h-2 rounded-full bg-sky-400"
                            style={{
                              top: "50%",
                              left: "50%",
                              transform: `rotate(${angle}deg) translateX(35px) translateY(-50%)`,
                              boxShadow: "0 0 10px rgba(14,165,233,0.8)",
                            }}
                          />
                        ))}
                      </motion.div>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className={`text-xl font-semibold mb-3 transition-colors ${
                    isActive ? "text-sky-400" : "text-white"
                  }`}>
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-white/50 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>

              {/* Mobile connector arrow */}
              {i < steps.length - 1 && (
                <div className="flex justify-center py-4 md:hidden">
                  <motion.div
                    className="w-0.5 h-8 bg-gradient-to-b from-sky-500/50 to-transparent"
                    animate={isActive ? { opacity: [0.5, 1, 0.5] } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Progress indicator */}
      <motion.div
        className="flex justify-center gap-2 mt-12"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
      >
        {steps.map((_, i) => (
          <motion.button
            key={i}
            className={`w-2 h-2 rounded-full transition-all ${
              i === activeStep ? "bg-sky-500 w-6" : "bg-white/20 hover:bg-white/40"
            }`}
            onClick={() => setActiveStep(i)}
            whileHover={{ scale: 1.2 }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default AnimatedPipeline;
