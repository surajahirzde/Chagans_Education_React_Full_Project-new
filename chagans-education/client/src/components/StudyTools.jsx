import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useData } from "../utils/context.jsx";

export const examGuides = {
  "jee-main": ["btech barch", "Separate your target paper from the others before choosing practice material. For engineering, track maths, physics and chemistry mistakes separately."],
  "jee-advanced": ["btech btech-mtech", "Check the qualifying route and attempt limits for your entry year. Practise multi-step problems and review the marking instructions before each mock.", "https://jeeadv.ac.in/"],
  "cuet-ug": ["ba bsc bcom", "Make a table of universities and the subjects each degree requires. Check your subject combination before submitting the form."],
  "bitsat": ["btech bpharm", "Explore first-degree admission at BITS Pilani. Check subject requirements and practise short timed sets alongside longer science problems.", "https://admissions.bits-pilani.ac.in/"],
  cat: ["mba", "Start with a diagnostic test. Track accuracy for reading comprehension, data interpretation, logical reasoning and quantitative problems."],
  mat: ["mba", "Before booking a test, check which business schools accept the score. Practise reading charts and making decisions under time limits.", "https://www.aima.in/content/testing-and-assessment/mat/mat"],
  cmat: ["mba", "Check participating management institutes and their separate application windows. Add short revision sessions for business and entrepreneurship topics.", "https://cmat.nta.nic.in/"],
  clat: ["bballb llm", "Choose the undergraduate or postgraduate guide first. For passage practice, underline the rule, identify the facts and explain why each alternative fails."],
  "neet-ug": ["mbbs bds", "Use the latest syllabus as a revision tracker. After each practice paper, separate recall errors from calculation and time-management errors."],
  "nift-entrance": ["bdes mdes", "Choose your target design programme before checking the selection stages. Practise visual observation, composition and explaining your design decisions."],
  gate: ["mtech phd", "Match your proposed paper code to the departments you want to apply to. Check accepted codes before you begin subject-specific revision.", "https://gate2027.iitm.ac.in/"],
  npat: ["bba bcom", "Review the NMIMS programme and campus choices before registration. Compare the mathematics requirements for each option.", "https://nmims.edu/npat/"]
};

export function StudyLinks({ exam, course }) {
  const { catalog } = useData();
  const options = exam
    ? catalog.courses.filter(x => examGuides[exam.id]?.[0].split(" ").includes(x.id))
    : catalog.exams.filter(x => examGuides[x.id]?.[0].split(" ").includes(course.id));
  const alternatives = course ? catalog.courses.filter(x => x.category === course.category && x.id !== course.id).slice(0,4) : [];
  return <div className="resource-list">
    {options.length > 0 && <h3>{exam ? "Related degrees" : "Exam guides to review"}</h3>}
    {options.map(x => <Link key={x.id} to={(exam ? "/courses/" : "/exam/") + x.id}>{x.name} →</Link>)}
    {!!alternatives.length && <h3>Related programmes</h3>}
    {alternatives.map(x => <Link key={x.id} to={"/courses/" + x.id}>{x.name} · {x.level} →</Link>)}
    <Link to="/compare">Plan your budget →</Link>
    <Link to="/scholarships">Explore funding →</Link>
  </div>;
}

export function Checklist({ id, items }) {
  const { user } = useData();
  const key = "study-plan:" + (user?.id || "guest") + ":" + id;
  const [checked, setChecked] = useState([]);
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key) || "[]");
      setChecked(items.filter(item => Array.isArray(stored) && stored.includes(item)));
    } catch { setChecked([]); }
  }, [key, items]);
  function change(next) {
    setChecked(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
  }
  return <div className="study-plan">
    <progress aria-label="Checklist progress" max={items.length || 1} value={checked.length} />
    <p aria-live="polite">{checked.length} of {items.length} complete · This browser</p>
    {items.map(item => <label key={item}><input type="checkbox" checked={checked.includes(item)}
      onChange={() => change(checked.includes(item) ? checked.filter(x => x !== item) : [...checked, item])} />{item}</label>)}
    {checked.length > 0 && <button className="text-link" onClick={() => change([])}>Reset checklist</button>}
  </div>;
}
