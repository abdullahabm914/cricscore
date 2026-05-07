import { useState } from "react";
import { useMatch } from "../context/MatchContext.jsx";

export default function Admin() {
  const { state, dispatch } = useMatch();

  if (!state.teamA) return <Setup onStart={(p) => dispatch({ type: "INIT", payload: p })} />;

  const inn = state.innings === 1 ? state.first : state.second;
  const showStartSecond = state.innings === 1 && state.target !== null;

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl space-y-6">
      <div className="bg-card border border-border rounded-2xl p-6 shadow-elegant">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold">{inn.battingTeam} vs {inn.bowlingTeam}</h2>
            <p className="text-sm text-muted-foreground">Innings {state.innings} • {state.totalOvers} overs</p>
          </div>
          <div className="text-3xl font-extrabold tabular-nums">{inn.runs}/{inn.wickets} <span className="text-sm text-muted-foreground">({inn.overs}.{inn.balls})</span></div>
        </div>
      </div>

      {state.finished && <FinishedPanel />}

      {!state.finished && (
        <>
          <Scoring />
          <Helpers />
          {showStartSecond && <StartSecond />}
        </>
      )}

      <button
        onClick={() => { if (confirm("Reset match?")) dispatch({ type: "RESET" }); }}
        className="w-full px-4 py-2 rounded-lg bg-destructive text-white font-semibold"
      >
        Reset Match
      </button>
    </div>
  );
}

function Setup({ onStart }) {
  const [f, setF] = useState({
    teamA: "India", teamB: "Australia", overs: 20, battingFirst: "A",
    opener1: "Player 1", opener2: "Player 2", bowler: "Bowler 1",
  });
  const update = (k, v) => setF((s) => ({ ...s, [k]: v }));
  return (
    <div className="container mx-auto px-4 py-10 max-w-xl">
      <h1 className="text-2xl font-bold mb-6">New Match Setup</h1>
      <div className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-elegant">
        <Field label="Team A"><input className="input" value={f.teamA} onChange={(e) => update("teamA", e.target.value)} /></Field>
        <Field label="Team B"><input className="input" value={f.teamB} onChange={(e) => update("teamB", e.target.value)} /></Field>
        <Field label="Overs"><input type="number" className="input" value={f.overs} onChange={(e) => update("overs", +e.target.value)} /></Field>
        <Field label="Batting First">
          <select className="input" value={f.battingFirst} onChange={(e) => update("battingFirst", e.target.value)}>
            <option value="A">{f.teamA}</option>
            <option value="B">{f.teamB}</option>
          </select>
        </Field>
        <Field label="Opener 1 (Striker)"><input className="input" value={f.opener1} onChange={(e) => update("opener1", e.target.value)} /></Field>
        <Field label="Opener 2"><input className="input" value={f.opener2} onChange={(e) => update("opener2", e.target.value)} /></Field>
        <Field label="Opening Bowler"><input className="input" value={f.bowler} onChange={(e) => update("bowler", e.target.value)} /></Field>
        <button
          className="w-full mt-2 px-4 py-3 rounded-lg bg-gold text-primary-foreground font-bold shadow-glow"
          onClick={() => onStart({ ...f, toss: `${f.battingFirst === "A" ? f.teamA : f.teamB} chose to bat first` })}
        >
          Start Match
        </button>
      </div>
      <style>{`.input{width:100%;padding:.5rem .75rem;border-radius:.5rem;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:#fff}`}</style>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <div className="text-sm text-muted-foreground mb-1">{label}</div>
      {children}
    </label>
  );
}

function Scoring() {
  const { dispatch } = useMatch();
  const Btn = ({ label, onClick, cls = "bg-secondary" }) => (
    <button onClick={onClick} className={`px-4 py-3 rounded-lg font-bold text-white ${cls}`}>{label}</button>
  );
  return (
    <div className="bg-card border border-border rounded-2xl p-6 shadow-elegant">
      <h3 className="font-bold mb-3">Score Ball</h3>
      <div className="grid grid-cols-4 gap-2">
        {[0, 1, 2, 3].map((r) => <Btn key={r} label={r} onClick={() => dispatch({ type: "RUN", runs: r })} />)}
        <Btn label="4" cls="bg-primary" onClick={() => dispatch({ type: "RUN", runs: 4 })} />
        <Btn label="6" cls="bg-gold !text-primary-foreground" onClick={() => dispatch({ type: "RUN", runs: 6 })} />
        <Btn label="Wide" cls="bg-accent" onClick={() => dispatch({ type: "WIDE" })} />
        <Btn label="No Ball" cls="bg-accent" onClick={() => dispatch({ type: "NO_BALL" })} />
        <Btn label="WICKET" cls="bg-destructive col-span-4" onClick={() => {
          const name = prompt("New batsman name (leave empty if last wicket):");
          dispatch({ type: "WICKET", newBatsman: name || undefined });
        }} />
      </div>
    </div>
  );
}

function Helpers() {
  const { dispatch } = useMatch();
  return (
    <div className="grid grid-cols-2 gap-2">
      <button onClick={() => dispatch({ type: "SWAP" })} className="px-4 py-2 rounded-lg bg-white/10 font-semibold">Swap Strike</button>
      <button onClick={() => {
        const name = prompt("New bowler name:");
        if (name) dispatch({ type: "NEW_BOWLER", name });
      }} className="px-4 py-2 rounded-lg bg-white/10 font-semibold">Change Bowler</button>
    </div>
  );
}

function StartSecond() {
  const { dispatch } = useMatch();
  return (
    <button
      className="w-full px-4 py-3 rounded-lg bg-primary text-white font-bold"
      onClick={() => {
        const o1 = prompt("Opener 1:") || "Player 1";
        const o2 = prompt("Opener 2:") || "Player 2";
        const bw = prompt("Opening bowler:") || "Bowler 1";
        dispatch({ type: "START_SECOND", opener1: o1, opener2: o2, bowler: bw });
      }}
    >
      Start 2nd Innings
    </button>
  );
}

function FinishedPanel() {
  const { state, dispatch } = useMatch();
  return (
    <div className="bg-card border border-gold/30 rounded-2xl p-6 shadow-elegant">
      <h3 className="font-bold text-gold mb-2">Match Finished</h3>
      <p>{state.result}</p>
      <button
        className="mt-3 px-4 py-2 rounded-lg bg-gold text-primary-foreground font-semibold"
        onClick={() => {
          const n = prompt("Man of the Match:");
          if (n) dispatch({ type: "MOM", name: n });
        }}
      >
        Set Man of the Match
      </button>
      {state.manOfMatch && <p className="mt-2 text-sm">MoM: <span className="text-gold font-semibold">{state.manOfMatch}</span></p>}
    </div>
  );
}
