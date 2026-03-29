import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Eye, Target, ArrowRight, Code, Server, Brain,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

/* ─── Hero ─── */
const AboutHero = () => (
  <section className="relative min-h-[70vh] flex flex-col items-center justify-center text-center px-6 pt-32 pb-20 overflow-hidden">
    <div className="absolute top-[-15%] left-[-8%] w-[500px] h-[500px] rounded-full bg-primary/12 blur-[120px]" />
    <div className="absolute top-[5%] right-[-10%] w-[450px] h-[450px] rounded-full bg-secondary/10 blur-[120px]" />
    <div className="absolute bottom-[-10%] left-[40%] w-[350px] h-[350px] rounded-full bg-primary/8 blur-[100px]" />

    <motion.span
      className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-primary/10 text-primary mb-6"
      variants={fadeUp} initial="hidden" animate="visible" custom={0}
    >
      About Us
    </motion.span>

    <motion.h1
      className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] max-w-4xl mb-6 text-foreground"
      variants={fadeUp} initial="hidden" animate="visible" custom={1}
    >
      We're building a smarter, safer, and{" "}
      <span className="text-primary">greener future</span> for campus commuting.
    </motion.h1>

    <motion.p
      className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8"
      variants={fadeUp} initial="hidden" animate="visible" custom={2}
    >
      CollegeChale is designed to transform how students travel every day by combining verified ride sharing, sustainability tracking, and campus-focused mobility into one platform.
    </motion.p>
  </section>
);

/* ─── Vision & Mission ─── */
const VisionMission = () => {
  const cards = [
    {
      icon: Eye,
      label: "Our Vision",
      text: "To create a campus ecosystem where daily commuting becomes safer, more affordable, more connected, and more sustainable for every student.",
    },
    {
      icon: Target,
      label: "Our Mission",
      text: "CollegeChale aims to reduce traffic congestion, lower carbon emissions, and improve everyday student mobility by enabling verified ride sharing and sustainability-driven campus transport behavior.",
    },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            className="group relative rounded-3xl bg-gradient-to-br from-primary/10 to-primary/5 border border-border p-10 hover:-translate-y-1 transition-all duration-500 neon-card"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            custom={i}
          >
            <div className="w-14 h-14 rounded-2xl bg-card flex items-center justify-center shadow-organic mb-6 group-hover:scale-110 transition-transform dark:border dark:border-primary/30">
              <c.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">{c.label}</h3>
            <p className="text-muted-foreground leading-relaxed">{c.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

/* ─── Team ─── */
const team = [
  { name: "Oditi Agarwal", role: "Frontend Developer", desc: "Builds the user experience and interface across the platform.", icon: Code },
  { name: "Latika Mukhi", role: "Backend Developer", desc: "Develops the core logic, APIs, and platform infrastructure.", icon: Server },
  { name: "Astha Sharma", role: "AI/ML Engineer", desc: "Works on intelligent matching, assistant features, and smart platform workflows.", icon: Brain },
];

const TeamSection = () => (
  <section className="py-24 px-6 relative overflow-hidden">
    <div className="absolute top-[20%] right-[-5%] w-[400px] h-[400px] rounded-full bg-secondary/8 blur-[100px]" />

    <div className="max-w-5xl mx-auto text-center mb-16">
      <motion.h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0}>
        Meet the team behind CollegeChale
      </motion.h2>
      <motion.p className="text-muted-foreground text-lg max-w-xl mx-auto" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
        A student-built platform shaped by technology, sustainability, and real campus problems.
      </motion.p>
    </div>

    <div className="max-w-5xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-8">
      {team.map((m, i) => (
        <motion.div
          key={m.name}
          className="group relative rounded-3xl border border-border bg-card p-8 text-center hover:-translate-y-2 transition-all duration-500 neon-card"
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} custom={i}
        >
          <div className="relative mx-auto mb-6 w-24 h-24">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-secondary/10 blur-xl opacity-60 group-hover:opacity-100 transition-opacity" />
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-muted to-muted/60 border-2 border-border flex items-center justify-center dark:border-primary/40">
              <m.icon className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h4 className="text-xl font-bold text-foreground mb-1">{m.name}</h4>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary mb-3">{m.role}</span>
          <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

/* ─── CTA ─── */
const ClosingCTA = () => (
  <section className="py-24 px-6">
    <motion.div
      className="max-w-3xl mx-auto text-center rounded-3xl bg-gradient-to-br from-primary/10 via-background to-secondary/10 border border-border p-12 md:p-16 neon-card"
      variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0}
    >
      <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
        Join us in reimagining campus mobility.
      </h2>
      <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
        CollegeChale is more than a ride-sharing platform. It is a step toward safer travel, lower emissions, and smarter campuses.
      </p>
      <Link
        to="/features"
        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all"
      >
        Explore Features <ArrowRight className="w-4 h-4" />
      </Link>
    </motion.div>
  </section>
);

/* ─── Page ─── */
const About = () => (
  <main>
    <AboutHero />
    <VisionMission />
    <TeamSection />
    <ClosingCTA />
  </main>
);

export default About;
