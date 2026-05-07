import { Link } from "react-router-dom";
import { Radio, Calendar, Trophy } from "lucide-react";
import MatchCard from "../components/MatchCard.jsx";
import { liveMatches, upcomingMatches, recentResults } from "../data/sample.js";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-20 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-gold/20 text-gold text-xs font-bold tracking-widest">LIVE CRICKET</span>
          <h1 className="mt-4 text-4xl md:text-6xl font-extrabold leading-tight">
            CricScore <span className="text-gold">Pro</span>
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Live ball-by-ball scoring, fixtures, and results. Score your own match in seconds.
          </p>
          <div className="mt-8 flex justify-center gap-3 flex-wrap">
            <Link to="/live" className="px-6 py-3 rounded-xl bg-gold text-primary-foreground font-bold shadow-glow">Watch Live</Link>
            <Link to="/admin" className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 font-semibold">Start Scoring</Link>
          </div>
        </div>
      </section>

      <Section title="Live Now" icon={<Radio className="text-destructive" />} items={liveMatches} />
      <Section title="Upcoming" icon={<Calendar className="text-primary" />} items={upcomingMatches} />
      <Section title="Recent Results" icon={<Trophy className="text-gold" />} items={recentResults} />
    </>
  );
}

function Section({ title, icon, items }) {
  return (
    <section className="container mx-auto px-4 py-10">
      <div className="flex items-center gap-2 mb-5"><h2 className="text-2xl font-bold">{title}</h2>{icon}</div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((m, i) => <MatchCard key={i} match={m} />)}
      </div>
    </section>
  );
}
