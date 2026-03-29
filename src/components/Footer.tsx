import { Leaf } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-muted/50 dark:bg-card py-16 px-6 border-t border-border">
    <div className="max-w-6xl mx-auto">
      {/* Top CTA */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          Start saving CO₂ now.
        </h2>
        <p className="text-muted-foreground mb-6">Bring CollegeChale to your campus and make every commute count.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-md mx-auto">
          <input
            type="email"
            placeholder="your@university.edu"
            className="flex-1 w-full px-4 py-3 rounded-full border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <button className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity whitespace-nowrap">
            Get download link
          </button>
        </div>
      </div>

      {/* 3-Column Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-border">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 text-foreground font-bold mb-3">
            <Leaf size={18} className="text-primary" />
            CollegeChale
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Smarter, safer campus commutes for the entire college ecosystem.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <p className="text-sm font-semibold text-foreground mb-3">Quick Links</p>
          <div className="flex flex-col gap-2">
            {[
              { label: "Home", to: "/" },
              { label: "Features", to: "/features" },
              { label: "Contact Us", to: "/contact" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Download */}
        <div>
          <p className="text-sm font-semibold text-foreground mb-3">Download</p>
          <p className="text-sm text-muted-foreground mb-3">Scan to get the app</p>
          <div className="w-24 h-24 border-2 border-dashed border-muted-foreground/30 flex items-center justify-center rounded-xl">
            <span className="text-xs text-muted-foreground text-center leading-tight">[ QR Code ]</span>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-border text-center">
        <p className="text-xs text-muted-foreground">© 2026 CollegeChale. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
