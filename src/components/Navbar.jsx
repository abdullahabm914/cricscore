import { NavLink, Link } from "react-router-dom";
import { Trophy } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/live", label: "Live Score" },
  { to: "/matches", label: "Matches" },
  { to: "/teams", label: "Teams" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-pitch/80 border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg">
          <Trophy className="text-gold" /> CricScore <span className="text-gold">Pro</span>
        </Link>
        <nav className="hidden md:flex gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium transition ${
                  isActive ? "bg-gold text-primary-foreground" : "hover:bg-white/10"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/admin" className="px-3 py-2 rounded-md bg-primary-gradient bg-primary text-white text-sm font-semibold shadow-glow">
          Score Now
        </Link>
      </div>
    </header>
  );
}
