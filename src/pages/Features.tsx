import { motion } from "framer-motion";
import {
  MapPin, BarChart3, Check, GraduationCap, Users, Brain,
  IndianRupee, Leaf, Shield, Route, UserCheck, Backpack, Languages
} from "lucide-react";

/* ─── All 10 Features ─── */
const allFeatures = [
  { icon: GraduationCap, title: "College Verified Access", desc: "College email/ID validation ensures only verified students, faculty, and staff can access the platform. Zero outsiders." },
  { icon: Users, title: "Shared Ride Pooling", desc: "Find or offer rides with others traveling on the same route, reducing vehicles on the road and sharing costs." },
  { icon: Brain, title: "AI-Powered Smart Matching", desc: "AI connects users based on route similarity, timing, and ride preferences for optimal ride pairing." },
  { icon: IndianRupee, title: "Efficient Cost Splitting", desc: "Automatic fair cost distribution based on distance, fuel price, and mileage. Transparent and reliable." },
  { icon: Leaf, title: "Carbon Footprint Tracking", desc: "Track emissions saved through shared rides. Get eco impact reports, green points, and NAAC sustainability data." },
  { icon: Shield, title: "Safety & Emergency Support", desc: "Emergency SOS button, live ride tracking, emergency contact alerts, and verified rider profiles for secure commuting." },
  { icon: Route, title: "Smart Route Suggestions", desc: "If no carpool match is found, the app suggests nearby public transport options and alternative shared routes." },
  { icon: UserCheck, title: "Same-Gender Ride Option", desc: "Enhanced safety and comfort filters allowing users to select same-gender ride preferences." },
  { icon: Backpack, title: "Community Travel Groups", desc: "Students traveling long distances can form ride groups for regular weekly shared travel between home and campus." },
  { icon: Languages, title: "Bilingual Interface", desc: "The platform supports multiple languages, making it accessible to students from diverse backgrounds." },
];

const FeaturesGrid = () => (
  <section className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <motion.h2
        className="text-3xl md:text-5xl font-bold tracking-tight text-foreground text-center mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Everything you need for a smarter campus commute
      </motion.h2>
      <motion.p
        className="text-muted-foreground text-center mb-16 max-w-lg mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        10 core pillars designed for students, faculty, institutions, and the entire college ecosystem.
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {allFeatures.map((f, i) => (
          <motion.div
            key={f.title}
            className={`rounded-3xl bg-card border border-border p-7 shadow-organic hover:-translate-y-1 transition-all neon-card ${
              i === 0 ? "sm:col-span-2 lg:col-span-1" : ""
            }`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <f.icon size={20} className="text-primary" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

/* ─── CSS Phone Mockup ─── */
const PhoneMockup = () => (
  <div className="relative">
    <div className="absolute -inset-10 bg-primary/10 rounded-full blur-3xl" />
    <div className="relative w-[280px] h-[580px] border-[8px] border-foreground/15 rounded-[3rem] shadow-2xl bg-card overflow-hidden">
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-foreground/80 rounded-full z-10" />
      <div className="pt-14 px-4 h-full flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-bold text-foreground">Trip Recording</p>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[10px] text-primary font-semibold">Active</span>
          </div>
        </div>
        <div className="flex-1 bg-muted rounded-2xl relative overflow-hidden mb-4">
          <svg viewBox="0 0 250 300" className="w-full h-full opacity-40">
            <path d="M30 280 Q60 200 80 180 Q100 160 130 140 Q160 120 180 80 Q200 40 220 30" stroke="hsl(var(--primary))" strokeWidth="3" fill="none" strokeDasharray="6 4" />
            <circle cx="30" cy="280" r="6" fill="hsl(var(--primary))" />
            <circle cx="220" cy="30" r="6" fill="hsl(var(--secondary))" />
          </svg>
          <div className="absolute bottom-3 left-3 right-3 flex gap-2">
            <div className="px-3 py-1.5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center gap-1">
              <Check size={10} /> Trip Active
            </div>
            <div className="px-3 py-1.5 bg-muted border border-border text-muted-foreground text-[10px] font-medium rounded-full">
              Pause
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[{ label: "Distance", val: "8.2 km" }, { label: "CO₂ Saved", val: "1.8 kg" }, { label: "Time", val: "22 min" }].map((s) => (
            <div key={s.label} className="bg-muted rounded-xl p-2 text-center">
              <p className="text-[9px] text-muted-foreground">{s.label}</p>
              <p className="text-xs font-bold text-foreground">{s.val}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

/* ─── Dashboard Mockup ─── */
const DashboardMockup = () => (
  <div className="relative">
    <div className="absolute -inset-10 bg-secondary/10 rounded-full blur-3xl" />
    <div className="relative w-[320px] bg-card border border-border rounded-2xl p-6 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs text-muted-foreground">NAAC Dashboard</p>
          <p className="text-lg font-bold text-foreground">Carbon Report</p>
        </div>
        <BarChart3 size={20} className="text-primary" />
      </div>
      <div className="flex items-end gap-3 h-40 mb-4">
        {[40, 65, 50, 85, 70, 95, 80].map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-lg bg-primary"
            initial={{ height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
          />
        ))}
      </div>
      <div className="flex justify-between text-[10px] text-muted-foreground">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="bg-primary/10 rounded-xl p-3">
          <p className="text-xs text-muted-foreground">Total Saved</p>
          <p className="text-lg font-bold text-primary">2,450 kg</p>
        </div>
        <div className="bg-secondary/10 rounded-xl p-3">
          <p className="text-xs text-muted-foreground">Active Riders</p>
          <p className="text-lg font-bold text-secondary">1,280</p>
        </div>
      </div>
    </div>
  </div>
);

/* ─── Zig-Zag Mockups ─── */
const ZigZagMockups = () => (
  <section className="py-24 px-6 max-w-7xl mx-auto">
    <div className="flex flex-col md:flex-row items-center gap-16 mb-32">
      <motion.div className="flex-1" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-sm text-primary font-semibold mb-4">
          <MapPin size={14} /> Trip Recording
        </div>
        <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">Seamless Trip Recording</h3>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
          Track your eco-impact automatically. Make every commute count. Smart trip recording identifies mode and environmental impact.
        </p>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
        <PhoneMockup />
      </motion.div>
    </div>

    <div className="flex flex-col md:flex-row-reverse items-center gap-16">
      <motion.div className="flex-1" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/10 text-sm text-secondary font-semibold mb-4">
          <BarChart3 size={14} /> Sustainability
        </div>
        <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">NAAC-Ready Sustainability</h3>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
          Help your college achieve its green goals with automated carbon tracking. Generate compliance reports effortlessly.
        </p>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
        <DashboardMockup />
      </motion.div>
    </div>
  </section>
);

/* ─── Timeline ─── */
const milestones = [
  { year: "2024", phase: "- Ideation -", desc: "Won the Pitch-a-Thon & formed the Grubble team." },
  { year: "2025", phase: "- First Sprint -", desc: "Built the AI matching engine and Rahi chat interface." },
  { year: "2025", phase: "- Beta Testing -", desc: "Closed campus testing for verification and safety protocols." },
  { year: "2026", phase: "- Official Launch -", desc: "Full deployment for students, faculty, and administration." },
];

const Timeline = () => (
  <section className="py-24 px-6 relative overflow-hidden bg-muted/30">
    <div className="relative z-10">
      <motion.h2
        className="text-3xl md:text-5xl font-bold tracking-tight text-foreground text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Our Journey
      </motion.h2>

      <div className="relative w-full max-w-6xl mx-auto">
        <div className="hidden md:block absolute top-1/2 left-0 w-full border-t-2 border-dashed border-primary/30 -translate-y-1/2" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
          {milestones.map((m, i) => (
            <motion.div
              key={i}
              className="bg-primary text-primary-foreground rounded-2xl p-8 shadow-xl hover:-translate-y-2 transition-transform cursor-default"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <p className="text-4xl font-bold mb-2">{m.year}</p>
              <p className="text-sm font-semibold opacity-70 mb-3">{m.phase}</p>
              <p className="text-sm opacity-80 leading-relaxed">{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ─── Features Page ─── */
const Features = () => (
  <main className="pt-20">
    <FeaturesGrid />
    <ZigZagMockups />
    <Timeline />
  </main>
);

export default Features;
