import { Link } from "react-router-dom";
import { Radio } from "lucide-react";
import { useMatch, runRate, requiredRate } from "../context/MatchContext.jsx";

export default function Live() {
  const { state } = useMatch();
  if (!state.teamA) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold">No Live Match</h1>
        <p className="text-muted-foreground mt-3">Start a new match from the scoring panel.</p>
        <Link to="/admin" className="inline-block mt-6 px-5 py-3 rounded-xl bg-gold text-primary-foreground font-semibold shadow-glow">Open Scoring</Link>
      </div>
    );
  }
  const inn = state.innings === 1 ? state.first : state.second;
  const rr = runRate(inn.runs, inn.overs, inn.balls).toFixed(2);
  const rrr = state.innings === 2 ? requiredRate(state.target, inn.runs, state.totalOvers, inn.overs, inn.balls).toFixed(2) : null;
  const striker = inn.batsmen[inn.strikerIdx];
  const nonStriker = inn.batsmen[inn.nonStrikerIdx];
  const bowler = inn.bowlers.find((b) => b.name === inn.currentBowler);
  const last6 = inn.history.slice(-6);

  return (
    <div className="container mx-auto px-4 py-8 grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-card border border-border rounded-2xl p-6 shadow-elegant">
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold px-2 py-1 rounded-full bg-destructive text-white">
              <Radio className="size-3 animate-pulse" /> LIVE
            </span>
            <span className="text-xs text-muted-foreground">Innings {state.innings}/2 • {state.totalOvers} overs</span>
          </div>
          <div className="text-sm text-muted-foreground">{state.toss}</div>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-sm text-muted-foreground">{inn.battingTeam}</div>
              <div className="text-5xl md:text-6xl font-extrabold tabular-nums">
                {inn.runs}<span className="text-muted-foreground">/</span>{inn.wickets}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Overs: {inn.overs}.{inn.balls} • CRR: {rr}</div>
            </div>
            {state.innings === 2 && state.target && (
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Target</div>
                <div className="text-3xl font-bold text-gold tabular-nums">{state.target}</div>
                <div className="text-sm text-muted-foreground mt-1">RRR: {rrr}</div>
              </div>
            )}
          </div>
          {state.finished && (
            <div className="mt-5 p-4 rounded-xl bg-gold/10 border border-gold/30 text-gold font-semibold">
              {state.result}
            </div>
          )}
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-elegant">
          <h3 className="font-bold mb-4">Batting</h3>
          <table className="w-full text-sm">
            <thead className="text-xs text-muted-foreground">
              <tr><th className="text-left pb-2">Batsman</th><th className="pb-2">R</th><th className="pb-2">B</th><th className="pb-2">4s</th><th className="pb-2">6s</th><th className="pb-2">SR</th></tr>
            </thead>
            <tbody>
              {[striker, nonStriker].filter(Boolean).map((b, i) => (
                <tr key={i} className="border-t border-border">
                  <td className="py-2 font-medium">{b.name} {i === 0 && <span className="text-gold">*</span>}</td>
                  <td className="text-center tabular-nums">{b.runs}</td>
                  <td className="text-center tabular-nums">{b.balls}</td>
                  <td className="text-center tabular-nums">{b.fours}</td>
                  <td className="text-center tabular-nums">{b.sixes}</td>
                  <td className="text-center tabular-nums">{b.balls ? ((b.runs / b.balls) * 100).toFixed(1) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 text-sm text-muted-foreground">Partnership: <span className="text-white font-semibold">{inn.partnership.runs} ({inn.partnership.balls})</span></div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-elegant">
          <h3 className="font-bold mb-4">Bowling</h3>
          {bowler && (
            <div className="grid grid-cols-4 gap-4 text-sm">
              <Stat label="Bowler" value={bowler.name} />
              <Stat label="Overs" value={`${bowler.overs}.${bowler.balls}`} />
              <Stat label="Runs" value={bowler.runs} />
              <Stat label="Wkts" value={bowler.wickets} />
            </div>
          )}
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-card border border-border rounded-2xl p-6 shadow-elegant">
          <h3 className="font-bold mb-4">Last 6 Balls</h3>
          <div className="flex gap-2 flex-wrap">
            {last6.length === 0 && <span className="text-sm text-muted-foreground">No balls yet</span>}
            {last6.map((b, i) => <Ball key={i} ev={b} />)}
          </div>
        </div>
        <div className="bg-card border border-border rounded-2xl p-6 shadow-elegant">
          <h3 className="font-bold mb-3">Match Info</h3>
          <ul className="text-sm space-y-2 text-muted-foreground">
            <li><span className="text-white font-medium">{state.teamA}</span> vs <span className="text-white font-medium">{state.teamB}</span></li>
            <li>Total Overs: <span className="text-white">{state.totalOvers}</span></li>
            {state.manOfMatch && <li>Man of the Match: <span className="text-gold font-semibold">{state.manOfMatch}</span></li>}
          </ul>
          <Link to="/admin" className="block mt-4 text-center px-4 py-2 rounded-lg bg-gold text-primary-foreground font-semibold">Open Scoring Panel</Link>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="font-semibold tabular-nums">{value}</div>
    </div>
  );
}

function Ball({ ev }) {
  const cls = ev.isWicket ? "bg-destructive text-white"
    : ev.runs === 6 ? "bg-gold text-primary-foreground"
    : ev.runs === 4 ? "bg-primary text-white"
    : ev.isWide || ev.isNoBall ? "bg-accent text-white"
    : "bg-secondary text-white";
  const label = ev.isWicket ? "W" : ev.isWide ? "Wd" : ev.isNoBall ? "Nb" : ev.runs;
  return <span className={`size-10 grid place-items-center rounded-full font-bold text-sm shadow-elegant animate-ball ${cls}`}>{label}</span>;
}
