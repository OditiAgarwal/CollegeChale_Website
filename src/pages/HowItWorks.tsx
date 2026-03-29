import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Mail, Lock, User, CheckCircle, MapPin, Clock, Users, Search,
  Navigation, Car, Leaf, Award, Gift, Coffee, Ticket, BarChart3,
  TrendingUp, Shield, Star, ArrowRight, Smartphone
} from "lucide-react";

const steps = [
  {
    badge: "Step 1",
    title: "Sign Up with Your College Email",
    description: "Create your CollegeChale account using your verified college email ID. This ensures that everyone on the platform belongs to the same campus community.",
    mockup: "signup",
  },
  {
    badge: "Step 2",
    title: "Find or Offer a Ride",
    description: "Students can search for available rides going toward campus or post their own ride if they are driving. The platform intelligently matches people traveling on similar routes.",
    mockup: "search",
  },
  {
    badge: "Step 3",
    title: "Share the Journey",
    description: "Once a ride is confirmed, passengers and drivers connect through the app. Pickup locations, timings, and live ride status keep everyone coordinated.",
    mockup: "journey",
  },
  {
    badge: "Step 4",
    title: "Track Your Eco Impact",
    description: "Every shared ride reduces carbon emissions. CollegeChale automatically calculates the CO₂ saved from your shared trips and tracks your personal eco impact.",
    mockup: "eco",
  },
  {
    badge: "Step 5",
    title: "Redeem Carbon Credits",
    description: "The eco credits earned from sustainable commuting can be redeemed through vouchers and rewards available in the CollegeChale marketplace.",
    mockup: "redeem",
  },
  {
    badge: "Step 6",
    title: "Institution Dashboard Insights",
    description: "Colleges and institutions can view aggregated sustainability insights through a dashboard. This includes total CO₂ saved, number of shared rides, and the overall environmental impact created by students.",
    mockup: "dashboard",
  },
];

const PhoneFrame = ({ children }: { children: React.ReactNode }) => (
  <div className="relative mx-auto w-[260px] h-[520px]">
    <div className="absolute inset-0 rounded-[36px] bg-foreground/90 shadow-organic-lg p-[3px] dark:shadow-[0_0_20px_hsl(var(--primary)/0.2)]">
      <div className="w-full h-full rounded-[33px] bg-card overflow-hidden flex flex-col">
        {/* Notch */}
        <div className="flex justify-center pt-2 pb-1">
          <div className="w-24 h-5 rounded-full bg-foreground/90" />
        </div>
        <div className="flex-1 overflow-hidden px-3 pb-3">
          {children}
        </div>
      </div>
    </div>
  </div>
);

const SignupMockup = () => (
  <PhoneFrame>
    <div className="space-y-3 pt-2">
      <h3 className="text-sm font-bold text-foreground text-center">Create Account</h3>
      <div className="space-y-2">
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-muted">
          <User size={14} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground">Full Name</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-muted">
          <Mail size={14} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground">college@university.edu</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-muted">
          <Lock size={14} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground">••••••••</span>
        </div>
        <button className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold">
          Verify Email
        </button>
      </div>
      <div className="flex items-center justify-center gap-2 pt-2 px-4 py-3 rounded-xl bg-primary/10">
        <CheckCircle size={16} className="text-primary" />
        <span className="text-xs font-medium text-primary">Email Verified Successfully!</span>
      </div>
      <p className="text-[10px] text-center text-muted-foreground">Only .edu emails accepted</p>
    </div>
  </PhoneFrame>
);

const SearchMockup = () => (
  <PhoneFrame>
    <div className="space-y-3 pt-2">
      <h3 className="text-sm font-bold text-foreground text-center">Find a Ride</h3>
      <div className="space-y-2">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-muted">
          <MapPin size={13} className="text-primary" />
          <span className="text-xs text-muted-foreground">North Campus Gate</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-muted">
          <Navigation size={13} className="text-secondary" />
          <span className="text-xs text-muted-foreground">Cyber Hub</span>
        </div>
        <div className="flex gap-2">
          <div className="flex-1 flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-muted">
            <Clock size={12} className="text-muted-foreground" />
            <span className="text-[10px] text-muted-foreground">Today, 9 AM</span>
          </div>
          <div className="flex-1 flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-muted">
            <Users size={12} className="text-muted-foreground" />
            <span className="text-[10px] text-muted-foreground">2 Seats</span>
          </div>
        </div>
        <button className="w-full py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold flex items-center justify-center gap-1.5">
          <Search size={13} /> Search Rides
        </button>
      </div>
      <div className="space-y-2 pt-1">
        {[
          { name: "Arjun S.", seats: 3, fare: "₹40" },
          { name: "Priya M.", seats: 1, fare: "₹35" },
        ].map((r) => (
          <div key={r.name} className="flex items-center justify-between px-3 py-2.5 rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center">
                <Car size={13} className="text-primary" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-foreground">{r.name}</p>
                <p className="text-[9px] text-muted-foreground">{r.seats} seats • {r.fare}</p>
              </div>
            </div>
            <button className="px-3 py-1 rounded-lg bg-primary text-primary-foreground text-[10px] font-medium">Join</button>
          </div>
        ))}
      </div>
    </div>
  </PhoneFrame>
);

const JourneyMockup = () => (
  <PhoneFrame>
    <div className="space-y-3 pt-2">
      <h3 className="text-sm font-bold text-foreground text-center">Ride Active</h3>
      {/* Map placeholder */}
      <div className="h-32 rounded-2xl bg-primary/10 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full h-0.5 bg-primary/30 relative">
            <div className="absolute left-4 -top-2 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
              <MapPin size={10} className="text-primary-foreground" />
            </div>
            <div className="absolute right-4 -top-2 w-4 h-4 rounded-full bg-secondary flex items-center justify-center">
              <Navigation size={10} className="text-secondary-foreground" />
            </div>
            <motion.div
              className="absolute top-[-8px] w-5 h-5 rounded-full bg-primary shadow-md flex items-center justify-center"
              animate={{ left: ["30%", "60%", "30%"] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Car size={11} className="text-primary-foreground" />
            </motion.div>
          </div>
        </div>
        {/* Grid lines */}
        {[...Array(6)].map((_, i) => (
          <div key={i} className="absolute w-full h-px bg-primary/10" style={{ top: `${(i + 1) * 16.6}%` }} />
        ))}
      </div>
      {/* Riders */}
      <div className="flex items-center gap-2">
        {["A", "P", "R"].map((l, i) => (
          <div key={l} className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-primary-foreground" style={{ backgroundColor: i === 0 ? "hsl(var(--primary))" : i === 1 ? "hsl(var(--secondary))" : "hsl(var(--muted-foreground))" }}>
            {l}
          </div>
        ))}
        <span className="text-[10px] text-muted-foreground ml-1">3 riders</span>
      </div>
      <div className="flex gap-2">
        <div className="flex-1 px-3 py-2.5 rounded-xl bg-primary/10 text-center">
          <p className="text-[10px] text-muted-foreground">Distance</p>
          <p className="text-sm font-bold text-foreground">12.4 km</p>
        </div>
        <div className="flex-1 px-3 py-2.5 rounded-xl bg-secondary/10 text-center">
          <p className="text-[10px] text-muted-foreground">ETA</p>
          <p className="text-sm font-bold text-foreground">18 min</p>
        </div>
      </div>
      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-primary/10">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <span className="text-[10px] font-medium text-primary">Trip in progress</span>
      </div>
    </div>
  </PhoneFrame>
);

const EcoMockup = () => (
  <PhoneFrame>
    <div className="space-y-3 pt-2">
      <h3 className="text-sm font-bold text-foreground text-center">Eco Dashboard</h3>
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: "CO₂ Saved", value: "24.6 kg", icon: Leaf, color: "primary" },
          { label: "Eco Points", value: "1,280", icon: Star, color: "secondary" },
          { label: "Eco Level", value: "Gold", icon: Award, color: "primary" },
          { label: "This Week", value: "+4.2 kg", icon: TrendingUp, color: "secondary" },
        ].map((s) => (
          <div key={s.label} className={`px-3 py-3 rounded-xl bg-${s.color}/10 text-center`}>
            <s.icon size={16} className={`mx-auto mb-1 text-${s.color}`} />
            <p className="text-xs font-bold text-foreground">{s.value}</p>
            <p className="text-[9px] text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
      {/* Weekly progress */}
      <div className="px-3 py-3 rounded-xl border border-border">
        <p className="text-[10px] font-semibold text-foreground mb-2">Weekly Progress</p>
        <div className="flex items-end gap-1.5 h-16">
          {[40, 65, 30, 80, 55, 90, 70].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
              <div className="w-full rounded-t-md bg-primary/70" style={{ height: `${h}%` }} />
              <span className="text-[7px] text-muted-foreground">{"MTWTFSS"[i]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-primary/10">
        <Leaf size={14} className="text-primary" />
        <span className="text-[10px] text-primary font-medium">You saved 3 trees this month! 🌳</span>
      </div>
    </div>
  </PhoneFrame>
);

const RedeemMockup = () => (
  <PhoneFrame>
    <div className="space-y-3 pt-2">
      <h3 className="text-sm font-bold text-foreground text-center">Marketplace</h3>
      <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-primary/10">
        <div className="flex items-center gap-2">
          <Star size={14} className="text-primary" />
          <span className="text-xs font-semibold text-foreground">Carbon Credits</span>
        </div>
        <span className="text-sm font-bold text-primary">1,280</span>
      </div>
      <div className="space-y-2">
        {[
          { label: "Coffee Voucher", desc: "Campus café", cost: 200, icon: Coffee },
          { label: "Store Discount", desc: "20% off books", cost: 350, icon: Gift },
          { label: "Event Ticket", desc: "Cultural fest", cost: 500, icon: Ticket },
        ].map((v) => (
          <div key={v.label} className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-border">
            <div className="w-9 h-9 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
              <v.icon size={16} className="text-secondary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-semibold text-foreground">{v.label}</p>
              <p className="text-[9px] text-muted-foreground">{v.desc} • {v.cost} pts</p>
            </div>
            <button className="px-2.5 py-1 rounded-lg bg-primary text-primary-foreground text-[9px] font-medium shrink-0">Redeem</button>
          </div>
        ))}
      </div>
    </div>
  </PhoneFrame>
);

const DashboardMockup = () => (
  <PhoneFrame>
    <div className="space-y-3 pt-2">
      <h3 className="text-sm font-bold text-foreground text-center">Campus Dashboard</h3>
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: "CO₂ Saved", value: "2.3T" },
          { label: "Rides Shared", value: "4,912" },
          { label: "Active Users", value: "1,284" },
          { label: "Trees Equiv.", value: "142" },
        ].map((s) => (
          <div key={s.label} className="px-2 py-2.5 rounded-xl bg-muted text-center">
            <p className="text-xs font-bold text-foreground">{s.value}</p>
            <p className="text-[8px] text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
      {/* Chart */}
      <div className="px-3 py-3 rounded-xl border border-border">
        <p className="text-[10px] font-semibold text-foreground mb-2">Sustainability Impact</p>
        <div className="flex items-end gap-1 h-20">
          {[30, 45, 55, 40, 70, 85, 65, 90, 75, 95, 80, 100].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
              <div className="w-full rounded-t-sm" style={{ height: `${h}%`, backgroundColor: i >= 10 ? "hsl(var(--primary))" : "hsl(var(--primary) / 0.5)" }} />
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[7px] text-muted-foreground">Jan</span>
          <span className="text-[7px] text-muted-foreground">Dec</span>
        </div>
      </div>
      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-primary/10">
        <BarChart3 size={14} className="text-primary" />
        <span className="text-[10px] text-primary font-medium">Impact growing 23% monthly</span>
      </div>
    </div>
  </PhoneFrame>
);

const mockupComponents: Record<string, React.FC> = {
  signup: SignupMockup,
  search: SearchMockup,
  journey: JourneyMockup,
  eco: EcoMockup,
  redeem: RedeemMockup,
  dashboard: DashboardMockup,
};

const badgeEmojis = ["🎓", "🚗", "🤝", "🌱", "🎁", "📊"];

const DottedConnector = ({ flip }: { flip?: boolean }) => (
  <div className="flex justify-center py-4">
    <svg width="120" height="80" viewBox="0 0 120 80" fill="none" className={flip ? "scale-x-[-1]" : ""}>
      <path
        d="M60 0 C60 30, 100 30, 100 50 C100 70, 60 70, 60 80"
        stroke="hsl(var(--primary) / 0.3)"
        strokeWidth="2"
        strokeDasharray="6 4"
        fill="none"
      />
    </svg>
  </div>
);

const HowItWorks = () => {
  return (
    <main className="pt-24 pb-20">
      {/* Hero */}
      <section className="text-center px-6 pb-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-medium text-primary mb-3"
        >
          How It Works
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-foreground mb-4"
        >
          Getting Started with CollegeChale
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground max-w-xl mx-auto"
        >
          From signup to sustainability — here's how students and campuses ride smarter together.
        </motion.p>
      </section>

      {/* Steps */}
      <section className="max-w-6xl mx-auto px-6">
        {steps.map((step, i) => {
          const isEven = i % 2 === 0;
          const Mockup = mockupComponents[step.mockup];
          return (
            <div key={i}>
              {i > 0 && <DottedConnector flip={isEven} />}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-10 md:gap-16 py-8`}
              >
                {/* Phone mockup side */}
                <div className="relative flex-shrink-0">
                  {/* Background blob */}
                  <div className={`absolute -inset-8 rounded-[40px] bg-${i % 2 === 0 ? "primary" : "secondary"}/5 blur-2xl -z-10`} />
                  <Mockup />
                </div>

                {/* Text side */}
                <div className="max-w-md text-center md:text-left">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-foreground text-background text-xs font-bold mb-4">
                    {badgeEmojis[i]} {step.badge}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                    {step.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            </div>
          );
        })}
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-muted/60 backdrop-blur-sm border border-border px-8 py-16 text-center neon-card"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Start sharing rides and reducing emissions with CollegeChale.
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Join your campus community and experience smarter, sustainable commuting.
          </p>
          <Link
            to="/features"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all"
          >
            Explore Features <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>
    </main>
  );
};

export default HowItWorks;
