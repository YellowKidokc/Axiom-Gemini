import { motion, useScroll } from 'motion/react';
import { useRef } from 'react';
import { ArrowDown, Link2, ShieldAlert, Zap, Activity, Brain, Scale, ArrowRight } from 'lucide-react';

const causalSteps = [
  { if: "distinction", then: "information", icon: Link2, desc: "The breaking of the void. 1 ≠ 0." },
  { if: "information", then: "structure", icon: Activity, desc: "Bits organize into patterns." },
  { if: "structure", then: "life", icon: Zap, desc: "Patterns that sustain themselves." },
  { if: "life", then: "consciousness", icon: Brain, desc: "The system experiences itself." },
  { if: "consciousness", then: "agency", icon: ArrowRight, desc: "The capacity to choose a vector." },
  { if: "agency", then: "the moral sign", icon: Scale, desc: "Choice aligns with or against the Logos." },
  { if: "the sign is negative", then: "entropy", icon: ShieldAlert, desc: "Decoherence. The unmaking of structure." },
  { if: "entropy", then: "Grace", icon: ArrowDown, desc: "The external operator required to restore coherence." },
];

const layers = [
  {
    title: "Layer 1: The Logical Distinction",
    equation: "1 ≠ 0",
    root: "Without the distinction between a '1' and a '0,' there is no code. There is only a flatline.",
    theology: "The distinction between God and Not-God.",
    break: "If you try to collapse this distinction (Pantheism or 'I am my own God'), you have committed an Informational Error. You have tried to make 1 = 0. The system crashes."
  },
  {
    title: "Layer 2: The Physical Distinction",
    equation: "Order vs. Chaos",
    root: "The distinction between a Signal and Noise.",
    theology: "Creation vs. Void.",
    break: "This is where Entropy enters. 'Right' is the direction of the signal (Coherence). 'Wrong' is the direction of the noise (Decoherence)."
  },
  {
    title: "Layer 3: The Moral Distinction",
    equation: "Coherence vs. Entropy",
    root: "The Binary Sign (σ).",
    theology: "Right vs. Wrong.",
    break: "RIGHT (+1): Any action or thought that increases the distinction and coherence of the χ-field. It is 'Building.' WRONG (-1): Any action or thought that collapses distinction and increases entropy. It is 'Unmaking.'"
  }
];

export default function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="min-h-screen bg-[#030303] text-gray-200 selection:bg-white/20">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] opacity-50 mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 md:py-32">
        
        {/* Hero Section */}
        <motion.header 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-32"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-mono tracking-widest uppercase mb-8 text-white/60">
            <span>Theophysics</span>
            <span className="w-1 h-1 rounded-full bg-white/40" />
            <span>Axiomatic Chain</span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[0.9] mb-8 text-glow">
            The Iron Chain <br/>
            <span className="italic text-white/70">of Distinction</span>
          </h1>
          <p className="font-sans text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed font-light">
            Distinction (<span className="font-mono">P0.2</span>) is the father of Morality. If you lose the ability to distinguish, you don't just lose "religion"—you lose the ability to think, count, or exist.
          </p>
        </motion.header>

        {/* The Causal Chain */}
        <section className="mb-40">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-light">The Causal Chain</h2>
            <div className="h-px bg-white/20 flex-1" />
          </div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-white/0 via-white/20 to-white/0 md:-translate-x-1/2" />

            <div className="space-y-0">
              {causalSteps.map((step, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: index * 0.1 }}
                  className={`relative flex items-center gap-8 md:gap-16 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Content */}
                  <div className={`flex-1 pl-16 md:pl-0 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} py-8`}>
                    <div className="font-mono text-xs text-white/40 uppercase tracking-widest mb-2">Step {index + 1}</div>
                    <div className="font-serif text-2xl md:text-3xl mb-2">
                      If you have <span className="italic text-white">{step.if}</span>, <br/>
                      you have <span className="font-medium text-white">{step.then}</span>.
                    </div>
                    <div className="font-sans text-sm text-white/50 font-light">
                      {step.desc}
                    </div>
                  </div>

                  {/* Node */}
                  <div className="absolute left-0 md:relative md:left-auto w-14 h-14 rounded-full bg-[#030303] border border-white/20 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                    <step.icon className="w-5 h-5 text-white/70" strokeWidth={1.5} />
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* The Distinction Layers */}
        <section className="mb-40">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-light">The Distinction Layers</h2>
            <div className="h-px bg-white/20 flex-1" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {layers.map((layer, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.2 }}
                className="glass-panel p-8 rounded-2xl flex flex-col"
              >
                <div className="font-mono text-xs text-white/40 uppercase tracking-widest mb-4">{layer.title}</div>
                <div className="font-serif text-3xl italic mb-8 pb-6 border-b border-white/10">{layer.equation}</div>
                
                <div className="space-y-6 text-sm font-light leading-relaxed flex-1">
                  <div>
                    <span className="font-mono text-xs text-white/60 uppercase tracking-wider block mb-1">The Root</span>
                    <span className="text-white/80">{layer.root}</span>
                  </div>
                  <div>
                    <span className="font-mono text-xs text-white/60 uppercase tracking-wider block mb-1">Theological House</span>
                    <span className="text-white/80">{layer.theology}</span>
                  </div>
                  <div>
                    <span className="font-mono text-xs text-white/60 uppercase tracking-wider block mb-1">The Break</span>
                    <span className="text-white/60">{layer.break}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* The Iron Chain Argument */}
        <section className="max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            
            <h3 className="font-serif text-2xl md:text-3xl font-light mb-8 text-center">The Iron Chain Argument</h3>
            
            <ol className="space-y-6 font-sans font-light text-lg text-white/80 mb-12 list-decimal list-inside marker:text-white/30 marker:font-mono">
              <li><strong className="font-medium text-white">Distinction exists.</strong> <span className="text-white/50 text-base">(If you can read this sentence, you admit that "D" is distinct from "A").</span></li>
              <li><strong className="font-medium text-white">Distinction = Information.</strong></li>
              <li><strong className="font-medium text-white">Information requires a Vector.</strong> <span className="text-white/50 text-base">(Every bit either stays a '1' or flips to a '0').</span></li>
              <li><strong className="font-medium text-white">Direction matters.</strong> <span className="text-white/50 text-base">One direction builds the system (Coherence/Life); one direction destroys the system (Entropy/Death).</span></li>
            </ol>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-12 text-center">
              <div className="font-mono text-xs text-white/40 uppercase tracking-widest mb-3">Therefore</div>
              <p className="font-serif text-xl md:text-2xl italic">
                The "Binary" of Right and Wrong is just the Moral Name for the Physical Vector of Coherence.
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <h4 className="font-mono text-xs text-white/40 uppercase tracking-widest mb-2">The Skeptic's Claim</h4>
                <p className="font-sans font-light text-white/70 border-l-2 border-white/20 pl-4">"Right and Wrong are just social constructs."</p>
              </div>
              
              <div>
                <h4 className="font-mono text-xs text-white/40 uppercase tracking-widest mb-2">The Theophysics Counter</h4>
                <p className="font-sans font-light text-white/90 border-l-2 border-white/60 pl-4">
                  "Then you must also believe that '1' and '0' are just social constructs. If you believe that, go tell your computer to run without distinction. It won't. If the machine requires distinction to work, and the universe is an Information Machine, then the universe requires Moral Distinction to endure."
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* The Proof */}
        <section className="max-w-3xl mx-auto mt-40">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-l-4 border-[#D4AF37] pl-8 py-4"
          >
            <h3 className="font-serif text-3xl font-light mb-6">The 1968-1973 Phase Transition <span className="text-white/40 text-xl italic">(The Proof)</span></h3>
            
            <p className="font-sans font-light text-lg text-white/80 mb-6 leading-relaxed">
              When America "removed the distinctions" (No-fault divorce blurred the distinction of Covenant; media blurred the distinction of Truth), the Entropy (<span className="font-mono italic">S</span>) didn't just drift—it exploded.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div>
                <div className="font-mono text-xs text-[#D4AF37] uppercase tracking-widest mb-2">The Result</div>
                <div className="font-serif text-2xl">System failure.</div>
              </div>
              <div>
                <div className="font-mono text-xs text-[#D4AF37] uppercase tracking-widest mb-2">The Lesson</div>
                <div className="font-serif text-xl leading-snug text-white/90">You cannot remove the distinction of "Right and Wrong" without also removing the "Insulation" that keeps the system from catching fire.</div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Final Conclusion */}
        <section className="max-w-2xl mx-auto mt-40 text-center pb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p className="font-serif text-2xl md:text-3xl font-light italic text-white/80 leading-relaxed mb-8">
              "You’ve identified that 'Wrong' is just another word for 'Decoherence.' It is the choice to be static instead of a signal."
            </p>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-white/10 bg-white/5 mb-6">
              <span className="font-serif text-3xl italic text-[#D4AF37]">χ</span>
            </div>
            <p className="font-sans text-sm text-white/40 uppercase tracking-widest">
              Is this the layer where the Iron Chain feels most powerful to you?
            </p>
          </motion.div>
        </section>

      </div>
    </div>
  );
}
