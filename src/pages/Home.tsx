import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  GraduationCap, IndianRupee, Shield, Leaf, Backpack,
  Car, User, Bot, RefreshCw, ArrowRight,
  AlertTriangle, ParkingSquare, BarChart3, Building2, Users,
  Activity, ShieldCheck, TreePine, MessageSquare, FileText, CheckCircle
} from "lucide-react";

/* ─── Hero ─── */
const Hero = () => (
  <section className="min-h-[90vh] flex flex-col justify-center items-center text-center p-6 pt-24 relative overflow-hidden">
    <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-primary/15 blur-[120px] animate-pulse" />
    <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-secondary/10 blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />
    <div className="absolute bottom-[-10%] left-[30%] w-[400px] h-[400px] rounded-full bg-primary/10 blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />

    <motion.h1
      className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-gradient-hero leading-[1.05] mb-6 z-10 max-w-5xl"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      Smarter. Safer. Greener.
      <br />
      <span className="text-foreground">The Campus Commute, Evolved.</span>
    </motion.h1>

    <motion.p
      className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 z-10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
    >
      The exclusive ride-sharing network for your college. Split costs, reduce traffic, travel with verified peers.
    </motion.p>

      <Link
        to="/features"
        className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-base hover:opacity-90 transition-opacity glow-emerald z-10"
      >
        Explore Features <ArrowRight size={18} />
      </Link>
  </section>
);

/* ─── Problem vs Solution ─── */
const problems = [
  { icon: ParkingSquare, text: "Parking congestion & traffic chaos at campus gates" },
  { icon: Leaf, text: "NAAC sustainability compliance pressure with no data" },
  { icon: AlertTriangle, text: "Student safety concerns during daily commute" },
  { icon: BarChart3, text: "Zero commuting analytics or mobility insights" },
];

const solutions = [
  "Verified campus-only ride-sharing network",
  "Automated CO₂ tracking & NAAC-ready reports",
  "SOS alerts, live tracking, verified profiles",
  "Data-driven campus mobility management",
];

const ProblemSolution = () => (
  <section className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <motion.h2
        className="text-3xl md:text-5xl font-bold tracking-tight text-foreground text-center mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        The Problem & The Fix
      </motion.h2>
      <motion.p
        className="text-muted-foreground text-center mb-16 max-w-lg mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Colleges face real mobility challenges. CollegeChale solves them all.
      </motion.p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Problems */}
        <motion.div
          className="rounded-3xl border border-destructive/20 bg-destructive/5 p-8 neon-card"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
            <AlertTriangle size={20} className="text-destructive" /> The Problems
          </h3>
          <div className="space-y-4">
            {problems.map((p, i) => (
              <div key={i} className="flex items-start gap-3">
                <p.icon size={18} className="text-destructive/70 mt-0.5 shrink-0" />
                <p className="text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Solution */}
        <motion.div
          className="rounded-3xl border border-primary/20 bg-primary/5 p-8 neon-card"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
            <Car size={20} className="text-primary" /> CollegeChale Solution
          </h3>
          <div className="space-y-4">
            {solutions.map((s, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <p className="text-muted-foreground">{s}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

/* ─── Ecosystem Flowchart ─── */
type FlowItem = {
  title: string;
  desc: string;
  icon: typeof GraduationCap;
};

const communityItems: FlowItem[] = [
  { title: "Students", desc: "Verified ride-sharing with trusted campus peers.", icon: GraduationCap },
  { title: "Teachers", desc: "Reliable daily travel with less parking stress.", icon: Users },
  { title: "Staff", desc: "Affordable shared commutes for regular campus shifts.", icon: Backpack },
];

const institutionItems: FlowItem[] = [
  { title: "College Administration", desc: "See commute activity across your institution in one place.", icon: Building2 },
  { title: "Safety Oversight", desc: "Monitor verified rides, alerts, and incident visibility.", icon: ShieldCheck },
  { title: "Sustainability Reports", desc: "Track carbon savings with NAAC-ready reporting data.", icon: FileText },
  { title: "Mobility Analytics", desc: "Use route insights to reduce congestion and plan better.", icon: BarChart3 },
];

const FlowchartBranch = ({
  title,
  subtitle,
  items,
  side,
  accentVar,
  icon: RootIcon,
  delay = 0,
}: {
  title: string;
  subtitle: string;
  items: FlowItem[];
  side: "left" | "right";
  accentVar: "primary" | "secondary";
  icon: typeof GraduationCap;
  delay?: number;
}) => {
  const isLeft = side === "left";
  const isPrimary = accentVar === "primary";

  const spineClass = isPrimary
    ? "bg-gradient-to-b from-primary/70 via-primary/35 to-primary/10"
    : "bg-gradient-to-b from-secondary/70 via-secondary/35 to-secondary/10";

  const dotClass = isPrimary
    ? "border-primary/60 bg-background shadow-[0_0_18px_hsl(var(--primary)/0.45)]"
    : "border-secondary/60 bg-background shadow-[0_0_18px_hsl(var(--secondary)/0.45)]";

  const connectorClass = isPrimary ? "bg-primary/40" : "bg-secondary/40";

  const rootCardClass = isPrimary
    ? "border-primary/45 bg-primary/10 dark:border-primary/70 dark:bg-primary/8 dark:shadow-[0_0_35px_hsl(var(--primary)/0.3)]"
    : "border-secondary/45 bg-secondary/10 dark:border-secondary/70 dark:bg-secondary/8 dark:shadow-[0_0_35px_hsl(var(--secondary)/0.3)]";

  const itemCardClass = isPrimary
    ? "border-primary/25 bg-card/90 hover:border-primary/55 dark:border-primary/40 dark:shadow-[0_0_20px_hsl(var(--primary)/0.16)] dark:hover:shadow-[0_0_32px_hsl(var(--primary)/0.3)]"
    : "border-secondary/25 bg-card/90 hover:border-secondary/55 dark:border-secondary/40 dark:shadow-[0_0_20px_hsl(var(--secondary)/0.16)] dark:hover:shadow-[0_0_32px_hsl(var(--secondary)/0.3)]";

  const iconWrapClass = isPrimary ? "bg-primary/12 text-primary" : "bg-secondary/12 text-secondary";
  const titleClass = isPrimary ? "text-primary" : "text-secondary";

  return (
    <div className="relative pt-4">
      <motion.div
        className={`relative ${isLeft ? "mr-16 ml-auto rounded-[2rem] rounded-br-[4rem] -rotate-1" : "ml-16 mr-auto rounded-[2rem] rounded-bl-[4rem] rotate-1"} max-w-[320px] border-2 px-6 py-5 shadow-organic-lg transition-all duration-300 ${rootCardClass}`}
        initial={{ opacity: 0, y: -18, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay }}
      >
        <div className="flex items-center gap-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-border ${iconWrapClass}`}>
            <RootIcon size={22} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          </div>
        </div>
      </motion.div>

      <div className={`absolute ${isLeft ? "right-8" : "left-8"} top-24 bottom-5 w-px ${spineClass}`} />
      <div className={`absolute ${isLeft ? "right-[27px]" : "left-[27px]"} top-24 h-3 w-3 rounded-full border-2 ${dotClass}`} />
      <div className={`absolute top-[29px] ${isLeft ? "right-11" : "left-11"} h-px w-10 ${connectorClass}`} />

      <div className="mt-8 space-y-6">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              className={`relative flex ${isLeft ? "justify-end pr-16" : "justify-start pl-16"}`}
              initial={{ opacity: 0, x: isLeft ? -24 : 24, y: 12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: delay + 0.1 + index * 0.08 }}
            >
              <div className={`absolute top-1/2 ${isLeft ? "right-[27px]" : "left-[27px]"} h-3 w-3 -translate-y-1/2 rounded-full border-2 ${dotClass}`} />
              <div className={`absolute top-1/2 ${isLeft ? "right-11" : "left-11"} h-px w-10 -translate-y-1/2 ${connectorClass}`} />

              <div
                className={`relative max-w-[320px] rounded-[1.5rem] border px-5 py-4 shadow-organic backdrop-blur-sm transition-all duration-300 ${isLeft ? "rounded-tr-[2.4rem]" : "rounded-tl-[2.4rem]"} ${itemCardClass}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border ${iconWrapClass}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className={`text-sm font-bold ${titleClass}`}>{item.title}</p>
                    <p className="mt-1 text-sm leading-snug text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

const Stakeholders = () => (
  <section className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <motion.h2
        className="text-3xl md:text-5xl font-bold tracking-tight text-foreground text-center mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Built for the Entire Ecosystem
      </motion.h2>
      <motion.p
        className="text-muted-foreground text-center mb-16 max-w-xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        A tree-style flow built for students, teachers, staff, and college administration.
      </motion.p>

      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
        <FlowchartBranch
          title="Community"
          subtitle="Students, teachers & staff"
          items={communityItems}
          side="left"
          accentVar="primary"
          icon={Users}
          delay={0}
        />
        <FlowchartBranch
          title="Institution"
          subtitle="College administration"
          items={institutionItems}
          side="right"
          accentVar="secondary"
          icon={Building2}
          delay={0.12}
        />
      </div>
    </div>
  </section>
);

/* ─── Rahi AI Chat ─── */
const scenarios = [
  { user: "Need a ride to the Metro Station at 4 PM.", rahi: "Found a match! Ankit (Verified 3rd-year) is leaving at 4:05 PM. Booking your seat. 🚗" },
  { user: "How much CO2 did I save this week?", rahi: "You saved 2.4 kg of CO2! You've earned the 'Eco Warrior' badge. 🌱" },
  { user: "Share my live location.", rahi: "Live tracking active. Secure link sent to your emergency contacts. 🛡️" },
  { user: "Find a ride home for the weekend.", rahi: "Found 3 students from your department leaving Friday at 5 PM. Grouping you now. 🎒" },
  { user: "What is my next booking?", rahi: "Next ride is at 8:20 AM tomorrow with Shreya. Fare estimate is ₹20. 📅" },
];

const TypingDots = () => (
  <div className="flex gap-1 items-center h-6">
    {[0, 1, 2].map((i) => (
      <motion.span
        key={i}
        className="w-2 h-2 rounded-full bg-primary"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.15 }}
      />
    ))}
  </div>
);

const RahiChat = () => {
  const [idx, setIdx] = useState(0);
  const [typing, setTyping] = useState(false);
  const [showReply, setShowReply] = useState(false);

  const loadScenario = (newIdx: number) => {
    setShowReply(false);
    setTyping(true);
    setIdx(newIdx);
    setTimeout(() => {
      setTyping(false);
      setShowReply(true);
    }, 1500);
  };

  useEffect(() => { loadScenario(0); }, []);

  const next = () => loadScenario((idx + 1) % scenarios.length);
  const s = scenarios[idx];

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1">
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-sm text-primary font-semibold mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Bot size={14} /> Meet Rahi
          </motion.div>
          <motion.h2
            className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Your AI Ride Assistant
          </motion.h2>
          <motion.p
            className="text-muted-foreground text-lg max-w-md"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Rahi helps you find rides, track safety, and manage your commute — all through natural conversation.
          </motion.p>
        </div>

        {/* CSS iPhone */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute -inset-8 bg-primary/10 rounded-full blur-3xl" />
          <div className="relative w-[300px] h-[600px] border-[6px] border-foreground/20 rounded-[3rem] bg-card overflow-hidden shadow-2xl">
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-foreground/80 rounded-full z-10" />
            <div className="pt-14 px-4 h-full flex flex-col">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Bot size={14} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">Rahi AI</p>
                  <p className="text-[10px] text-primary">Online</p>
                </div>
              </div>

              <div className="flex-1 space-y-3 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`user-${idx}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex justify-end"
                  >
                    <div className="bg-muted rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%]">
                      <div className="flex items-center gap-1 mb-1">
                        <User size={10} className="text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground">You</span>
                      </div>
                      <p className="text-sm text-foreground">{s.user}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {typing && (
                  <div className="flex justify-start">
                    <div className="bg-muted/50 border border-border rounded-2xl rounded-tl-sm px-4 py-3">
                      <TypingDots />
                    </div>
                  </div>
                )}

                <AnimatePresence>
                  {showReply && (
                    <motion.div
                      key={`rahi-${idx}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex justify-start"
                    >
                      <div className="bg-primary/10 border border-primary/20 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]">
                        <div className="flex items-center gap-1 mb-1">
                          <Bot size={10} className="text-primary" />
                          <span className="text-[10px] text-primary font-semibold">Rahi</span>
                        </div>
                        <p className="text-sm text-foreground">{s.rahi}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={next}
                className="mb-6 mt-2 flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <RefreshCw size={12} /> Try another scenario
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ─── Institutional Dashboard ─── */
const dashboardFeatures = [
  { icon: BarChart3, title: "Student Ride Analytics", desc: "Track daily rides, popular routes, and active student commuters across your campus." },
  { icon: ShieldCheck, title: "Verified Student Network", desc: "Ensure every rider belongs to your institution through secure college ID verification." },
  { icon: Activity, title: "Safety & Incident Monitoring", desc: "Monitor SOS alerts, ride activity, and safety reports in real time." },
  { icon: TreePine, title: "Carbon Impact Dashboard", desc: "Measure how much carbon your campus saves through shared rides." },
  { icon: MessageSquare, title: "Community Insights", desc: "View engagement from EcoSphere posts, carbon credits activity, and student participation." },
  { icon: FileText, title: "Institution Reports", desc: "Generate monthly sustainability and mobility reports for campus administration." },
];

const dashboardStats = [
  { label: "Active Student Riders", value: "1,284" },
  { label: "Total Rides This Month", value: "4,912" },
  { label: "Carbon Saved", value: "2.3 Tons CO₂" },
  { label: "Safety Alerts Resolved", value: "98%" },
];

const dashboardRows = [
  { date: "12 Mar", route: "North Campus → Cyber Hub", riders: 3, carbon: "2.1 kg", status: "Completed" },
  { date: "12 Mar", route: "Hostel → Metro Station", riders: 2, carbon: "1.4 kg", status: "Completed" },
  { date: "11 Mar", route: "University → Airport", riders: 4, carbon: "3.0 kg", status: "Completed" },
  { date: "11 Mar", route: "Library → Sector 29", riders: 2, carbon: "1.2 kg", status: "Completed" },
];

const InstitutionalDashboard = () => (
  <section className="py-24 px-6 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-16">
      {/* Left */}
      <motion.div
        className="flex-1 lg:sticky lg:top-28"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-10 leading-tight">
          Manage Your Campus Mobility From One Dashboard
        </h2>

        <div className="space-y-6 mb-10">
          {dashboardFeatures.map((f, i) => (
            <motion.div
              key={f.title}
              className="flex items-start gap-4 group cursor-default"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary/20 transition-colors">
                <f.icon size={18} className="text-primary" />
              </div>
              <div>
                <h4 className="text-base font-semibold text-foreground mb-0.5">{f.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <button className="px-8 py-4 rounded-full bg-foreground text-background font-semibold text-base hover:opacity-90 transition-opacity">
          Access Institutional Dashboard
        </button>
        <p className="text-xs text-muted-foreground mt-3">
          Built for universities adopting sustainable student mobility.
        </p>
      </motion.div>

      {/* Right - Dashboard Mockup */}
      <motion.div
        className="flex-1 w-full"
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <div className="rounded-3xl bg-card border border-border shadow-organic-lg overflow-hidden neon-card">
          {/* Header */}
          <div className="px-6 py-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-muted-foreground/40" />
              <div className="w-3 h-3 rounded-full bg-primary/60" />
            </div>
            <p className="text-sm font-semibold text-foreground">CollegeChale Institutional Dashboard</p>
            <div className="w-8 h-8 rounded-full bg-muted" />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 p-5">
            {dashboardStats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-muted/50 border border-border p-4 neon-card">
                <p className="text-[11px] text-muted-foreground mb-1">{s.label}</p>
                <p className="text-xl font-bold text-foreground">{s.value}</p>
              </div>
            ))}
          </div>

          {/* Table */}
          <div className="px-5 pb-5">
            <div className="rounded-2xl border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/40">
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Date</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Route</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Riders</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Carbon Saved</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardRows.map((r, i) => (
                    <tr key={i} className="border-t border-border">
                      <td className="px-4 py-3 text-muted-foreground">{r.date}</td>
                      <td className="px-4 py-3 text-foreground font-medium">{r.route}</td>
                      <td className="px-4 py-3 text-muted-foreground">{r.riders}</td>
                      <td className="px-4 py-3 text-primary font-medium">{r.carbon}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                          <CheckCircle size={12} /> {r.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

/* ─── Sticky Stacked Features ─── */
const features = [
  { icon: GraduationCap, title: "Verified Access", desc: "Secure access limited to verified students, faculty, and staff via college email/ID. Zero outsiders.", color: "text-primary" },
  { icon: IndianRupee, title: "Cost Split", desc: "Save up to 80% on daily travel. Transparent ride cost splitting based on distance, fuel price, and mileage.", color: "text-primary" },
  { icon: Shield, title: "Safety Filters", desc: "Same-gender ride options, one-tap SOS emergency alerts, and live location tracking for every ride.", color: "text-secondary" },
  { icon: Leaf, title: "Carbon Smart", desc: "Automated CO2 tracking for NAAC compliance. Earn Green Points for eco-friendly commutes.", color: "text-primary" },
  { icon: Backpack, title: "Community Connect", desc: "Group up for long-distance weekly trips, perfect for returning from home to campus every week.", color: "text-secondary" },
];

const StickyFeatures = () => (
  <section className="py-24 px-6">
    <div className="max-w-4xl mx-auto">
      <motion.h2
        className="text-3xl md:text-5xl font-bold tracking-tight text-foreground text-center mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Everything you need
      </motion.h2>
      <motion.p
        className="text-muted-foreground text-center mb-16 max-w-md mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Built for the entire college ecosystem.
      </motion.p>

      <div className="space-y-4">
        {features.map((f, i) => (
          <div
            key={f.title}
            className="sticky"
            style={{ top: `calc(6rem + ${i * 24}px)` }}
          >
            <motion.div
              className="bg-card border border-border rounded-2xl p-8 mb-4 shadow-organic-lg neon-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center shrink-0">
                  <f.icon size={22} className={f.color} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{f.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─── How It Works ─── */
const steps = [
  { num: "01", title: "Sign Up & Verify", desc: "Download CollegeChale and register using your college email or campus ID. Only verified students, faculty, and staff get access." },
  { num: "02", title: "Find & Share Rides", desc: "Our AI matches you with verified peers traveling on similar routes at the same time. Hop in, split costs, and reduce traffic." },
  { num: "03", title: "Earn Carbon Credits", desc: "Every shared ride automatically tracks CO₂ saved. Watch your green impact grow and earn eco-points for sustainable commuting." },
  { num: "04", title: "Redeem & Get Rewards", desc: "Use your earned carbon credits to unlock exclusive coupons, campus perks, and partner discounts. Go green, get rewarded." },
];

const HowItWorks = () => (
  <section className="py-24 px-6 bg-muted/30">
    <div className="max-w-6xl mx-auto">
      <motion.h2
        className="text-3xl md:text-5xl font-bold tracking-tight text-foreground text-center mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        How CollegeChale Works
      </motion.h2>
      <motion.p
        className="text-muted-foreground text-center mb-16 max-w-lg mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        From sign-up to rewards — your sustainable commute in 4 simple steps.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            className="relative bg-card border border-border rounded-3xl p-7 shadow-organic hover:-translate-y-1 transition-transform neon-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold mb-4">
              {step.num}
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

/* ─── FAQ Flip Cards ─── */
const faqs = [
  { q: "Is CollegeChale free?", a: "Yes. Core features are free for students, faculty, and staff. The goal is to make daily campus commuting affordable and sustainable." },
  { q: "How is CollegeChale different from Uber or carpool apps?", a: "CollegeChale is campus-exclusive. Only verified members of the same college can join, making rides safer and easier to match." },
  { q: "Do I need to log in?", a: "Yes. Users sign up using their college email ID or college ID verification to ensure a trusted campus network." },
  { q: "How do you make money?", a: "The app is free for users. Colleges subscribe to the institution dashboard and sustainability analytics." },
  { q: "Is it safe?", a: "Yes. Every user is college verified, rides include live GPS tracking, and an SOS emergency button is available." },
  { q: "How does ride matching work?", a: "Our AI matches people travelling similar routes and timings to the same campus." },
  { q: "What are Green Points?", a: "Users earn Green Points for carpooling and eco-friendly actions, which can be redeemed for campus rewards." },
  { q: "What is Rahi?", a: "Rahi is an AI chatbot assistant that helps you find rides, check your carbon savings, and manage your commute." },
];

const FAQCard = ({ q, a }: { q: string; a: string }) => {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.div
      className="cursor-pointer"
      style={{ perspective: 1000 }}
      onClick={() => setFlipped(!flipped)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="relative w-full h-[220px]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-2xl bg-card border border-border shadow-organic p-6 flex flex-col justify-between neon-card"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="flex justify-end">
            <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
              <RefreshCw size={14} className="text-secondary" />
            </div>
          </div>
          <div>
            <h4 className="text-base font-bold text-foreground leading-snug">{q}</h4>
            <p className="text-xs text-muted-foreground mt-3">Tap to flip</p>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-2xl bg-primary/5 border border-primary/20 shadow-organic p-6 flex flex-col justify-between"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="flex justify-end">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <RefreshCw size={14} className="text-primary" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const FAQSection = () => (
  <section className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <motion.h2
        className="text-3xl md:text-5xl font-bold tracking-tight text-foreground text-center mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Frequently Asked <span className="text-secondary">Questions</span>
      </motion.h2>
      <motion.p
        className="text-muted-foreground text-center mb-16 max-w-lg mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Burning questions? We have answers. Tap to reveal.
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {faqs.map((faq, i) => (
          <FAQCard key={i} q={faq.q} a={faq.a} />
        ))}
      </div>
    </div>
  </section>
);

/* ─── Home Page ─── */
const Home = () => (
  <main>
    <Hero />
    <ProblemSolution />
    <Stakeholders />
    <RahiChat />
    <InstitutionalDashboard />
    <StickyFeatures />
    <HowItWorks />
    <FAQSection />
  </main>
);

export default Home;
