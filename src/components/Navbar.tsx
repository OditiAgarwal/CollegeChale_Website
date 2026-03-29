import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Car, Menu, X, Sun, Moon } from "lucide-react";

const links = [
  { label: "Home", to: "/" },
  { label: "Features", to: "/features" },
  { label: "How It Works", to: "/how-it-works" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const brandName = "CollegeChale";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });
  const [displayedLetters, setDisplayedLetters] = useState(0);
  const [animationDone, setAnimationDone] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const runAnimation = () => {
      setDisplayedLetters(0);
      setAnimationDone(false);
    };
    const interval = setInterval(runAnimation, 3000 + brandName.length * 120 + 800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!animationDone && displayedLetters < brandName.length) {
      const timeout = setTimeout(() => {
        setDisplayedLetters((prev) => prev + 1);
      }, 120);
      return () => clearTimeout(timeout);
    } else if (displayedLetters >= brandName.length) {
      setAnimationDone(true);
    }
  }, [displayedLetters, animationDone]);

  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-6">
        <Link to="/" className="flex items-center gap-0 font-bold text-xl text-foreground w-[180px]">
          <span className="tracking-tight">{brandName.slice(0, displayedLetters)}</span>
          <motion.span
            initial={{ x: -4 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.12 }}
            className="inline-flex items-center text-primary"
          >
            <Car size={22} className={animationDone ? "" : "animate-pulse"} />
          </motion.span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-sm font-medium transition-colors ${
                location.pathname === l.to
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href="#"
            className="hidden md:inline-flex items-center px-6 py-2 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-all"
          >
            Get the App
          </a>
          <button className="md:hidden p-2 text-foreground" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-border bg-background/95 backdrop-blur-md"
          >
            <div className="flex flex-col gap-4 p-6">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-base font-medium text-muted-foreground hover:text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
              <a
                href="#"
                className="flex items-center justify-center px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm"
                onClick={() => setOpen(false)}
              >
                Get the App
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
