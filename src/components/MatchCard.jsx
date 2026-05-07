export default function MatchCard({ match }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 shadow-elegant">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{match.tournament}</span>
        <span className={`px-2 py-0.5 rounded-full font-semibold ${match.status === "LIVE" ? "bg-destructive text-white" : "bg-white/10"}`}>
          {match.status}
        </span>
      </div>
      <div className="mt-3 space-y-1">
        <div className="flex justify-between"><span>{match.teamA}</span><span className="font-bold">{match.scoreA}</span></div>
        <div className="flex justify-between"><span>{match.teamB}</span><span className="font-bold">{match.scoreB}</span></div>
      </div>
      <div className="mt-3 text-sm text-gold">{match.note}</div>
    </div>
  );
}
