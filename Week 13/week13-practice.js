(() => {
const { useState } = React;

const evaluationStatements = [
  { group: "Course Design", text: "Weekly class goals were clear." },
  { group: "Course Design", text: "Topics built on one another in a helpful order." },
  { group: "Course Design", text: "Lessons balanced explanations and hands-on coding." },
  { group: "Teaching", text: "The instructor explained new concepts clearly." },
  { group: "Teaching", text: "Live coding helped me follow how the code works." },
  { group: "Teaching", text: "I felt comfortable asking questions." },
  { group: "Teaching", text: "I could get help when I needed it." },
  { group: "Assignments & Feedback", text: "Practice and homework matched the lessons." },
  { group: "Assignments & Feedback", text: "Assignment requirements were clear." },
  { group: "Assignments & Feedback", text: "Feedback helped me improve my work." },
  { group: "Assignments & Feedback", text: "Grading criteria were fair and clear." },
  { group: "Learning Outcomes", text: "I can build and publish a website with GitHub Pages." },
  { group: "Learning Outcomes", text: "I can build an interactive React app with state and forms." },
  { group: "Learning Outcomes", text: "I feel more confident learning new web technologies." },
];
const evaluationTopics = ["HTML", "CSS", "DOM", "JavaScript", "Fetch & APIs", "Forms & Validation", "Lighthouse Audits", "Git & GitHub", "GitHub Pages", "React Props", "React State", "React Forms & Routers"];
const ratingLabels = ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"];
const feedbackChoices = ["Lectures and slides", "Live coding", "Quizzes", "Homework", "Team projects", "Portfolio work", "Course examples"];

function newEvaluation() {
  return { anonymous: false, name: "", studentId: "", overall: "", scores: {}, difficulty: "3", pace: "", hours: "", helpful: "", recommend: "", topicsWell: [], topicsMore: [], comments: { best: "", improve: "", wish: "", additional: "" } };
}

function CourseEvaluation() {
  const [answers, setAnswers] = useState(newEvaluation);
  const [step, setStep] = useState(1);
  const [attempted, setAttempted] = useState(false);
  const [complete, setComplete] = useState(false);
  function patch(name, value) { setAnswers((current) => ({ ...current, [name]: value })); }
  function toggleTopic(name, topic) {
    setAnswers((current) => {
      const values = current[name];
      return { ...current, [name]: values.includes(topic) ? values.filter((item) => item !== topic) : [...values, topic] };
    });
  }
  function validationMessage() {
    if (step === 1) {
      if (!answers.anonymous && !answers.name.trim()) return "Enter your name or choose anonymous.";
      if (!answers.anonymous && !/^\d{9,10}$/.test(answers.studentId)) return "Enter a 9- or 10-digit student ID, or choose anonymous.";
      if (!answers.overall) return "Choose an overall course rating.";
    }
    if (step === 2 && evaluationStatements.some((_, index) => !answers.scores[index])) return "Rate each of the 14 statements before continuing.";
    if (step === 3) {
      if (!answers.pace || !answers.hours || !answers.helpful || !answers.recommend) return "Answer the pace, study time, helpful activity, and recommendation questions.";
      if (!answers.topicsWell.length) return "Choose at least one topic that helped your learning.";
    }
    return "";
  }
  const validation = validationMessage();
  function next() {
    setAttempted(true);
    if (validation) return;
    if (step < 4) { setStep((current) => current + 1); setAttempted(false); }
    else setComplete(true);
  }
  function previous() { setStep((current) => Math.max(1, current - 1)); setAttempted(false); }
  function reset() { setAnswers(newEvaluation()); setStep(1); setAttempted(false); setComplete(false); }
  if (complete) return <div className="w13-extra-card w13-eval-success" role="status"><span className="w13-extra-kicker">LOCAL DEMO COMPLETE</span><h3>Thank you{answers.anonymous || !answers.name.trim() ? "" : `, ${answers.name.trim()}`}.</h3><p>Your answers stayed in this browser page and were not sent to a spreadsheet or another service.</p><button className="w13-primary" type="button" onClick={reset}>Start a new response</button></div>;
  return <div className="w13-extra-card">
    <div className="w13-eval-progress"><strong>Step {step} of 4</strong><span>{["Your rating", "Course statements", "Study experience", "Comments & review"][step - 1]}</span></div>
    <div className="w13-eval-track" role="progressbar" aria-label="Evaluation progress" aria-valuemin="1" aria-valuemax="4" aria-valuenow={step}><span style={{ width: `${step * 25}%` }}></span></div>
    {step === 1 && <div className="w13-extra-grid">
      <label className="w13-extra-check w13-extra-wide"><input type="checkbox" checked={answers.anonymous} onChange={(event) => setAnswers((current) => ({ ...current, anonymous: event.target.checked, name: event.target.checked ? "" : current.name, studentId: event.target.checked ? "" : current.studentId }))}/> Submit anonymously</label>
      {!answers.anonymous && <><label className="w13-extra-field">Name<input value={answers.name} onChange={(event) => patch("name", event.target.value)} autoComplete="name"/></label><label className="w13-extra-field">Student ID (9–10 digits)<input value={answers.studentId} onChange={(event) => patch("studentId", event.target.value)} inputMode="numeric"/></label></>}
      <fieldset className="w13-extra-field w13-extra-wide"><legend>Overall course rating <span aria-hidden="true">*</span></legend><div className="w13-rating-row">{[1,2,3,4,5].map((value) => <label key={value}><input type="radio" name="overall-rating" value={value} checked={answers.overall === String(value)} onChange={(event) => patch("overall", event.target.value)}/><span>{value}</span><small>{ratingLabels[value-1]}</small></label>)}</div></fieldset>
    </div>}
    {step === 2 && <div className="w13-rating-groups">{[...new Set(evaluationStatements.map((item) => item.group))].map((group) => <section className="w13-rating-group" key={group}><h3>{group}</h3>{evaluationStatements.map((item,index) => item.group === group && <fieldset className="w13-statement" key={index}><legend>{item.text}</legend><div className="w13-likert">{[1,2,3,4,5].map((value) => <label key={value} aria-label={`${item.text} ${value}, ${ratingLabels[value-1]}`}><input type="radio" name={`statement-${index}`} value={value} checked={String(answers.scores[index]||"")===String(value)} onChange={() => setAnswers((current) => ({ ...current, scores: { ...current.scores, [index]: value } }))}/><span>{value}</span></label>)}</div><div className="w13-likert-ends"><span>Strongly disagree</span><span>Strongly agree</span></div></fieldset>)}</section>)}</div>}
    {step === 3 && <div className="w13-extra-grid">
      <label className="w13-extra-field">How difficult was the course? <output>{answers.difficulty}/5</output><input type="range" min="1" max="5" value={answers.difficulty} onChange={(event) => patch("difficulty", event.target.value)}/><small>1 = very easy · 5 = very difficult</small></label>
      <label className="w13-extra-field">Course pace<select value={answers.pace} onChange={(event) => patch("pace", event.target.value)}><option value="">Choose one</option><option>Too slow</option><option>About right</option><option>Too fast</option></select></label>
      <label className="w13-extra-field">Study time per week<select value={answers.hours} onChange={(event) => patch("hours", event.target.value)}><option value="">Choose one</option><option>Under 2 hours</option><option>2–4 hours</option><option>5–7 hours</option><option>8 or more hours</option></select></label>
      <label className="w13-extra-field">Most helpful course activity<select value={answers.helpful} onChange={(event) => patch("helpful", event.target.value)}><option value="">Choose one</option>{feedbackChoices.map((choice) => <option key={choice}>{choice}</option>)}</select></label>
      <fieldset className="w13-extra-field w13-extra-wide"><legend>Would you recommend this course? <span aria-hidden="true">*</span></legend><div className="w13-inline-options">{["Yes", "Not sure", "No"].map((value) => <label key={value}><input type="radio" name="recommend-course" value={value} checked={answers.recommend===value} onChange={(event) => patch("recommend", event.target.value)}/>{value}</label>)}</div></fieldset>
      <fieldset className="w13-extra-field w13-extra-wide"><legend>Which topics helped you most? Choose one or more. <span aria-hidden="true">*</span></legend><div className="w13-topic-grid">{evaluationTopics.map((topic) => <label key={topic}><input type="checkbox" checked={answers.topicsWell.includes(topic)} onChange={() => toggleTopic("topicsWell", topic)}/>{topic}</label>)}</div></fieldset>
      <fieldset className="w13-extra-field w13-extra-wide"><legend>Which topics would you like to spend more time on? <span className="w13-extra-optional">Optional</span></legend><div className="w13-topic-grid">{evaluationTopics.map((topic) => <label key={topic}><input type="checkbox" checked={answers.topicsMore.includes(topic)} onChange={() => toggleTopic("topicsMore", topic)}/>{topic}</label>)}</div></fieldset>
    </div>}
    {step === 4 && <div className="w13-extra-grid">
      <p className="w13-extra-wide w13-extra-hint">These comments are optional. Each field accepts up to 300 characters.</p>
      {[["best","What worked well?"],["improve","What could be improved?"],["wish","What do you wish we had covered?"],["additional","Anything else to share?"]].map(([key,label]) => <label className="w13-extra-field" key={key}>{label}<textarea maxLength="300" rows="3" value={answers.comments[key]} onChange={(event) => setAnswers((current) => ({ ...current, comments: { ...current.comments, [key]: event.target.value } }))}/><span className="w13-counter" aria-live="polite">{answers.comments[key].length} / 300</span></label>)}
      <div className="w13-eval-review w13-extra-wide"><strong>Review</strong><p>{answers.anonymous ? "Anonymous response" : `${answers.name} · ID ending ${answers.studentId.slice(-2)}`} · Overall rating {answers.overall}/5 · {Object.keys(answers.scores).length}/14 statements answered · {answers.topicsWell.length} helpful topics selected</p></div>
    </div>}
    {attempted && validation && <p className="w13-error" role="alert">{validation}</p>}
    <div className="w13-extra-actions">{step > 1 && <button className="w13-secondary" type="button" onClick={previous}>Previous</button>}<button className="w13-primary" type="button" onClick={next} disabled={step === 4 && Boolean(validation)}>{step === 4 ? "Submit local response" : "Continue"}</button></div>
    <p className="w13-extra-hint">Required questions are marked with *. No answer leaves this page.</p>
  </div>;
}

function BioFieldExercise() {
  const [bio, setBio] = useState("");
  return <article className="w13-extra-card"><span className="w13-extra-kicker">EXERCISE 01</span><h3>Bio field with live count</h3><p>Keep the text within 200 characters and make the remaining space visible.</p><label className="w13-extra-field" htmlFor="bio-exercise">Short bio<textarea id="bio-exercise" maxLength="200" rows="4" value={bio} onChange={(event) => setBio(event.target.value)}/><span className="w13-counter" aria-live="polite">{bio.length} / 200</span></label></article>;
}

function ContactFormExercise() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  function update(event) { setValues((current) => ({ ...current, [event.target.name]: event.target.value })); setErrors((current) => ({ ...current, [event.target.name]: "" })); }
  function submit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (values.name.trim().length < 2) nextErrors.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = "Enter a valid email.";
    if (values.message.trim().length < 10) nextErrors.message = "Write at least 10 characters.";
    setErrors(nextErrors);
    if (!Object.keys(nextErrors).length) setSent(true);
  }
  function reset() { setValues({ name: "", email: "", message: "" }); setErrors({}); setSent(false); }
  return <article className="w13-extra-card"><span className="w13-extra-kicker">EXERCISE 02</span><h3>Contact form validation</h3>{sent ? <div role="status"><p>Thank you, {values.name.trim()}! This local demo did not send your message.</p><button className="w13-secondary" type="button" onClick={reset}>Reset form</button></div> : <form className="w13-extra-form" onSubmit={submit} noValidate>
    <label className="w13-extra-field">Name<input name="name" value={values.name} onChange={update} aria-invalid={Boolean(errors.name)}/>{errors.name&&<small className="w13-error" role="alert">{errors.name}</small>}</label>
    <label className="w13-extra-field">Email<input name="email" type="email" value={values.email} onChange={update} aria-invalid={Boolean(errors.email)}/>{errors.email&&<small className="w13-error" role="alert">{errors.email}</small>}</label>
    <label className="w13-extra-field">Message<textarea name="message" rows="3" value={values.message} onChange={update} aria-invalid={Boolean(errors.message)}/>{errors.message&&<small className="w13-error" role="alert">{errors.message}</small>}</label>
    <button className="w13-primary" type="submit">Preview message</button>
  </form>}</article>;
}

function SkillLimitExercise() {
  const [selected, setSelected] = useState([]);
  const [warning, setWarning] = useState("");
  const skills = ["HTML", "CSS", "JavaScript", "React", "Git & GitHub", "Accessibility"];
  function toggle(skill) {
    setWarning("");
    if (selected.includes(skill)) setSelected((current) => current.filter((item) => item !== skill));
    else if (selected.length >= 3) setWarning("Choose no more than three skills.");
    else setSelected((current) => [...current, skill]);
  }
  return <article className="w13-extra-card"><span className="w13-extra-kicker">EXERCISE 03</span><h3>Skill picker with a limit</h3><p>Choose up to three skills. The count updates with controlled checkbox state.</p><div className="w13-topic-grid">{skills.map((skill) => <label key={skill}><input type="checkbox" checked={selected.includes(skill)} onChange={() => toggle(skill)}/>{skill}</label>)}</div><p className="w13-counter" aria-live="polite">{selected.length} / 3 selected</p>{warning&&<p className="w13-error" role="alert">{warning}</p>}</article>;
}

ReactDOM.createRoot(document.getElementById("course-evaluation-app")).render(<CourseEvaluation/>);
ReactDOM.createRoot(document.getElementById("week13-practice-app")).render(<div className="w13-extra-grid"><BioFieldExercise/><ContactFormExercise/><SkillLimitExercise/></div>);
})();
