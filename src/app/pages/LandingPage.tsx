import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { GradientButton } from "../components/GradientButton";

export default function LandingPage() {
  const features = [
    {
      title: "Future Predictor",
      desc: "AI-based predictions",
      path: "/predictor",
    },
    {
      title: "Loans",
      desc: "Loan assistance",
      path: "/loans",
    },
    {
      title: "Opportunities",
      desc: "Explore universities",
      path: "/opportunities",
    },
    {
      title: "Dashboard",
      desc: "Your insights",
      path: "/dashboard",
    },
  ];

  const testimonials = [
    {
      text: "This platform helped me shortlist universities easily. Amazing experience!",
      name: "Rahul Sharma",
    },
    {
      text: "Loan recommendations were spot on. Saved me a lot of time.",
      name: "Priya Mehta",
    },
    {
      text: "The predictor is surprisingly accurate. Highly recommend it!",
      name: "Aman Verma",
    },
  ];

  return (
    <div className="relative min-h-screen pt-16 overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
      </div>

      {/* HERO */}
      <section className="relative px-6 py-20 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm">Powered by Advanced AI</span>
          </div>

          <h1 className="text-5xl font-bold leading-tight">
            Your AI-Powered <br />
            <span className="text-accent">Student Companion</span>
          </h1>

          <p className="text-foreground/70">
            Loans, Careers, Future Predictions – All in One Platform
          </p>

          <div className="flex gap-4">
            <Link to="/predictor">
              <GradientButton size="lg">
                Get Started
              </GradientButton>
            </Link>

            <button className="px-6 py-3 rounded-xl border border-border hover:border-accent/40">
              Explore Features
            </button>
          </div>
        </motion.div>

        {/* RIGHT CARDS */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="grid grid-cols-2 gap-4"
        >
          {features.map((f, i) => (
            <Link to={f.path} key={i}>
              <GlassCard className="p-6 hover:scale-105 transition cursor-pointer">
                <h3 className="font-semibold">{f.title}</h3>
                <p className="text-sm text-foreground/60">{f.desc}</p>
              </GlassCard>
            </Link>
          ))}
        </motion.div>
      </section>

      {/* FEATURES SECTION */}
      <section className="px-6 py-20 max-w-7xl mx-auto text-center">
        <h2 className="text-3xl mb-10">🚀 Explore Features</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <Link to={f.path} key={i}>
              <GlassCard className="p-6 hover:scale-105 transition cursor-pointer">
                <h3 className="mb-2">{f.title}</h3>
                <p className="text-sm text-foreground/60">{f.desc}</p>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <h2 className="text-3xl text-center mb-10">
          💬 What Students Say
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <GlassCard key={i} className="p-6">
              <p className="text-foreground/70 mb-4">
                "{t.text}"
              </p>
              <h4 className="text-accent font-semibold">
                - {t.name}
              </h4>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}