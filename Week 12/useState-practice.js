(() => {
const { useState } = React;

function PracticeCard({ number, title, description, children }) {
  return <article className="practice-card"><div className="practice-number">{number}</div><h3>{title}</h3><p>{description}</p>{children}</article>;
}

function CounterHistory() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);
  function changeBy(amount) {
    setHistory((previous) => [...previous, count].slice(-5));
    setCount((current) => current + amount);
  }
  function undo() {
    if (!history.length) return;
    setCount(history[history.length - 1]);
    setHistory((previous) => previous.slice(0, -1));
  }
  function reset() { setCount(0); setHistory([]); }
  return <PracticeCard number="CHALLENGE" title="Counter with history & undo" description="Keep the most recent five values and restore the previous value with Undo.">
    <div className="practice-controls"><button className="btn secondary" onClick={() => changeBy(-1)}>−1</button><output className="practice-count" aria-live="polite">{count}</output><button className="btn small" onClick={() => changeBy(1)}>+1</button><button className="btn secondary" onClick={reset}>Reset</button><button className="btn secondary" onClick={undo} disabled={!history.length}>Undo</button></div>
    <p className="practice-meta" aria-live="polite">Recent values: {history.length ? history.join(" · ") : "No earlier values"}</p>
  </PracticeCard>;
}

function DetailToggle() {
  const [open, setOpen] = useState(false);
  return <PracticeCard number="01" title="Show & hide details" description="A boolean state switches the details panel on and off.">
    <button className="btn small" aria-expanded={open} aria-controls="state-details" onClick={() => setOpen((value) => !value)}>{open ? "Hide details" : "Show details"}</button>
    <div id="state-details" className="practice-detail" hidden={!open}>The button calls its setter with the opposite of the current boolean value.</div>
  </PracticeCard>;
}

function TaskListPractice() {
  const [tasks, setTasks] = useState([]);
  const [draft, setDraft] = useState("");
  const [nextId, setNextId] = useState(1);
  function add(event) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTasks((current) => [...current, { id: nextId, title }]);
    setNextId((id) => id + 1);
    setDraft("");
  }
  return <PracticeCard number="02" title="Add & remove tasks" description="Create a new array to add or remove tasks without mutating state.">
    <form className="practice-controls" onSubmit={add}><label className="sr-only" htmlFor="task-draft">New task</label><input id="task-draft" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Write a task"/><button className="btn small" disabled={!draft.trim()}>Add task</button></form>
    {tasks.length ? <ul className="practice-list">{tasks.map((task) => <li key={task.id}><span>{task.title}</span><button className="btn secondary" type="button" aria-label={`Remove ${task.title}`} onClick={() => setTasks((current) => current.filter((item) => item.id !== task.id))}>Remove</button></li>)}</ul> : <p className="practice-meta">No tasks yet.</p>}
  </PracticeCard>;
}

function PlayerScore({ name, score, onChange }) {
  return <div className="player-score"><span>{name}: <strong aria-live="polite">{score}</strong></span><span className="practice-controls"><button className="btn secondary" aria-label={`Decrease ${name} score`} onClick={() => onChange((value) => Math.max(0, value - 1))}>−</button><button className="btn secondary" aria-label={`Increase ${name} score`} onClick={() => onChange((value) => value + 1)}>+</button></span></div>;
}

function ScoreBoard() {
  const [scores, setScores] = useState({ blue: 0, gold: 0 });
  return <PracticeCard number="03" title="Lift state to a scoreboard" description="The parent owns both scores, passes each value and setter to a child, and derives the total.">
    <PlayerScore name="Blue team" score={scores.blue} onChange={(update) => setScores((current) => ({ ...current, blue: update(current.blue) }))}/>
    <PlayerScore name="Gold team" score={scores.gold} onChange={(update) => setScores((current) => ({ ...current, gold: update(current.gold) }))}/>
    <p className="practice-total">Combined score <strong>{scores.blue + scores.gold}</strong></p>
  </PracticeCard>;
}

ReactDOM.createRoot(document.getElementById("state-practice-app")).render(
  <div className="practice-grid"><CounterHistory/><DetailToggle/><TaskListPractice/><ScoreBoard/></div>
);
})();
