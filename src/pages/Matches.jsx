import MatchCard from "../components/MatchCard.jsx";
import { liveMatches, upcomingMatches, recentResults } from "../data/sample.js";

export default function Matches() {
  const all = [...liveMatches, ...upcomingMatches, ...recentResults];
  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">All Matches</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {all.map((m, i) => <MatchCard key={i} match={m} />)}
      </div>
    </div>
  );
}
