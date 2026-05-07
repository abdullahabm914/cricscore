import { createContext, useContext, useEffect, useReducer } from "react";

const STORAGE_KEY = "cricscore_match_v1";

const emptyInnings = (batting, bowling) => ({
  battingTeam: batting, bowlingTeam: bowling,
  runs: 0, wickets: 0, overs: 0, balls: 0,
  batsmen: [], bowlers: [], strikerIdx: 0, nonStrikerIdx: 1,
  currentBowler: "", history: [], partnership: { runs: 0, balls: 0 },
});

const initialState = {
  teamA: "", teamB: "", toss: "", totalOvers: 20, innings: 1,
  first: emptyInnings("", ""), second: null, target: null,
  finished: false, result: "", manOfMatch: "",
};

const currentInnings = (s) => (s.innings === 1 ? s.first : s.second);
const setCurrentInnings = (s, inn) => (s.innings === 1 ? { ...s, first: inn } : { ...s, second: inn });

function checkInningsEnd(state, inn) {
  const oversDone = inn.overs >= state.totalOvers;
  const allOut = inn.wickets >= 10;
  const chased = state.target !== null && inn.runs >= state.target;
  if (!oversDone && !allOut && !chased) return setCurrentInnings(state, inn);
  if (state.innings === 1) return { ...state, first: inn, target: inn.runs + 1 };
  let result = "";
  const f = state.first;
  if (chased) result = `${inn.battingTeam} won by ${10 - inn.wickets} wickets`;
  else if (inn.runs === f.runs) result = "Match Tied";
  else result = `${f.battingTeam} won by ${f.runs - inn.runs} runs`;
  return { ...state, second: inn, finished: true, result };
}

function reducer(state, action) {
  switch (action.type) {
    case "INIT": {
      const { teamA, teamB, toss, overs, opener1, opener2, bowler, battingFirst } = action.payload;
      const batting = battingFirst === "A" ? teamA : teamB;
      const bowling = battingFirst === "A" ? teamB : teamA;
      const first = {
        ...emptyInnings(batting, bowling),
        batsmen: [
          { name: opener1, runs: 0, balls: 0, fours: 0, sixes: 0, out: false },
          { name: opener2, runs: 0, balls: 0, fours: 0, sixes: 0, out: false },
        ],
        bowlers: [{ name: bowler, overs: 0, balls: 0, runs: 0, wickets: 0 }],
        currentBowler: bowler,
      };
      return { ...initialState, teamA, teamB, toss, totalOvers: overs, first };
    }
    case "RUN": {
      const inn = { ...currentInnings(state) };
      const striker = { ...inn.batsmen[inn.strikerIdx] };
      const bIdx = inn.bowlers.findIndex((b) => b.name === inn.currentBowler);
      const bowler = { ...inn.bowlers[bIdx] };
      striker.runs += action.runs; striker.balls += 1;
      if (action.runs === 4) striker.fours += 1;
      if (action.runs === 6) striker.sixes += 1;
      bowler.runs += action.runs; bowler.balls += 1;
      inn.runs += action.runs; inn.balls += 1;
      inn.partnership = { runs: inn.partnership.runs + action.runs, balls: inn.partnership.balls + 1 };
      inn.history = [...inn.history, { runs: action.runs, batsman: striker.name, bowler: bowler.name }];
      const bts = [...inn.batsmen]; bts[inn.strikerIdx] = striker; inn.batsmen = bts;
      const bws = [...inn.bowlers]; bws[bIdx] = bowler; inn.bowlers = bws;
      if (action.runs % 2 === 1) [inn.strikerIdx, inn.nonStrikerIdx] = [inn.nonStrikerIdx, inn.strikerIdx];
      if (inn.balls === 6) {
        inn.overs += 1; inn.balls = 0;
        bowler.overs += 1; bowler.balls = 0;
        const bws2 = [...inn.bowlers]; bws2[bIdx] = bowler; inn.bowlers = bws2;
        [inn.strikerIdx, inn.nonStrikerIdx] = [inn.nonStrikerIdx, inn.strikerIdx];
      }
      return checkInningsEnd(state, inn);
    }
    case "WIDE":
    case "NO_BALL": {
      const inn = { ...currentInnings(state) };
      const bIdx = inn.bowlers.findIndex((b) => b.name === inn.currentBowler);
      const bowler = { ...inn.bowlers[bIdx] };
      bowler.runs += 1; inn.runs += 1;
      const bws = [...inn.bowlers]; bws[bIdx] = bowler; inn.bowlers = bws;
      inn.partnership = { ...inn.partnership, runs: inn.partnership.runs + 1 };
      inn.history = [...inn.history, { runs: 1, batsman: inn.batsmen[inn.strikerIdx].name, bowler: bowler.name, isWide: action.type === "WIDE", isNoBall: action.type === "NO_BALL" }];
      return setCurrentInnings(state, inn);
    }
    case "WICKET": {
      const inn = { ...currentInnings(state) };
      const striker = { ...inn.batsmen[inn.strikerIdx], out: true, balls: inn.batsmen[inn.strikerIdx].balls + 1 };
      const bIdx = inn.bowlers.findIndex((b) => b.name === inn.currentBowler);
      const bowler = { ...inn.bowlers[bIdx], wickets: inn.bowlers[bIdx].wickets + 1, balls: inn.bowlers[bIdx].balls + 1 };
      inn.wickets += 1; inn.balls += 1;
      const bts = [...inn.batsmen]; bts[inn.strikerIdx] = striker; inn.batsmen = bts;
      const bws = [...inn.bowlers]; bws[bIdx] = bowler; inn.bowlers = bws;
      inn.history = [...inn.history, { runs: 0, isWicket: true, batsman: striker.name, bowler: bowler.name }];
      inn.partnership = { runs: 0, balls: 0 };
      if (action.newBatsman) {
        inn.batsmen = [...inn.batsmen, { name: action.newBatsman, runs: 0, balls: 0, fours: 0, sixes: 0, out: false }];
        inn.strikerIdx = inn.batsmen.length - 1;
      }
      if (inn.balls === 6) {
        inn.overs += 1; inn.balls = 0;
        const b2 = { ...bowler, overs: bowler.overs + 1, balls: 0 };
        const bws2 = [...inn.bowlers]; bws2[bIdx] = b2; inn.bowlers = bws2;
        [inn.strikerIdx, inn.nonStrikerIdx] = [inn.nonStrikerIdx, inn.strikerIdx];
      }
      return checkInningsEnd(state, inn);
    }
    case "SWAP": {
      const inn = { ...currentInnings(state) };
      [inn.strikerIdx, inn.nonStrikerIdx] = [inn.nonStrikerIdx, inn.strikerIdx];
      return setCurrentInnings(state, inn);
    }
    case "NEW_BATSMAN": {
      const inn = { ...currentInnings(state) };
      inn.batsmen = [...inn.batsmen, { name: action.name, runs: 0, balls: 0, fours: 0, sixes: 0, out: false }];
      inn.strikerIdx = inn.batsmen.length - 1;
      return setCurrentInnings(state, inn);
    }
    case "NEW_BOWLER": {
      const inn = { ...currentInnings(state) };
      if (!inn.bowlers.find((b) => b.name === action.name)) {
        inn.bowlers = [...inn.bowlers, { name: action.name, overs: 0, balls: 0, runs: 0, wickets: 0 }];
      }
      inn.currentBowler = action.name;
      return setCurrentInnings(state, inn);
    }
    case "START_SECOND": {
      if (state.innings !== 1 || state.target === null) return state;
      const second = {
        ...emptyInnings(state.first.bowlingTeam, state.first.battingTeam),
        batsmen: [
          { name: action.opener1, runs: 0, balls: 0, fours: 0, sixes: 0, out: false },
          { name: action.opener2, runs: 0, balls: 0, fours: 0, sixes: 0, out: false },
        ],
        bowlers: [{ name: action.bowler, overs: 0, balls: 0, runs: 0, wickets: 0 }],
        currentBowler: action.bowler,
      };
      return { ...state, innings: 2, second };
    }
    case "MOM": return { ...state, manOfMatch: action.name };
    case "RESET": return initialState;
    default: return state;
  }
}

const Ctx = createContext(null);

export function MatchProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : init;
    } catch { return init; }
  });
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }, [state]);
  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>;
}

export function useMatch() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useMatch must be used within MatchProvider");
  return c;
}

export function runRate(runs, overs, balls) {
  const total = overs * 6 + balls;
  if (!total) return 0;
  return (runs / total) * 6;
}

export function requiredRate(target, runs, totalOvers, overs, balls) {
  if (target === null) return 0;
  const rem = totalOvers * 6 - (overs * 6 + balls);
  if (rem <= 0) return 0;
  return ((target - runs) / rem) * 6;
}
