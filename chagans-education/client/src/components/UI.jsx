import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useData } from "../utils/context.jsx";
import { money, request, fields } from "../utils/api.js";
export const Btn = ({ to, children, variant = "", ...props }) =>
  to ? (
    <Link className={"btn " + variant} to={to} {...props}>
      {children}
    </Link>
  ) : (
    <button className={"btn " + variant} {...props}>
      {children}
    </button>
  );
export function Breadcrumb({ items = [] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {items.map(([label, to], i) => (
        <React.Fragment key={i}>
          <span>/</span>
          {to ? <Link to={to}>{label}</Link> : <span>{label}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}
export function Intro({ tag, title, description, crumbs, children }) {
  return (
    <section className="page-intro">
      <div className="wrap">
        <Breadcrumb items={crumbs || [[title]]} />
        {tag && <span className="eyebrow">{tag}</span>}
        <h1>{title}</h1>
        <p>{description}</p>
        {children && <div className="intro-actions">{children}</div>}
      </div>
    </section>
  );
}
export function SectionTitle({ tag, title, description, action }) {
  return (
    <div className="section-head">
      <div>
        {tag && <span className="eyebrow">{tag}</span>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}
export function Empty({
  title = "No results found",
  description = "Try changing the filters or exploring more options.",
  to = "/colleges",
}) {
  return (
    <div className="empty">
      <span>⌕</span>
      <h2>{title}</h2>
      <p>{description}</p>
      <Btn to={to} variant="secondary">
        Explore options →
      </Btn>
    </div>
  );
}
export function CollegeCard({ college: c }) {
  const photo = c.verifiedCampusPhotos?.[0];
  const { catalog, user, saved, save, compared, compare, notify } = useData();
  const navigate = useNavigate();
  const fee = Math.min(...c.courses.map((x) => x.fee));
  const isSaved = saved.includes(c.id),
    isCompared = compared.includes(c.id);
  return (
    <article className="college-card">
      <div className="college-banner" style={{ "--college-color": c.color }}>
        {photo ? (
          <img src={photo} width="840" height="420" loading="lazy" alt={c.name + " campus"} />
        ) : (
          <div className="campus-placeholder">
            <strong aria-hidden="true">{c.name.split(" ").slice(0, 2).map(word => word[0]).join("")}</strong>
            <span>Campus photo unavailable</span>
          </div>
        )}
        <span className="college-type">
          {c.type === "government" ? "Government" : "Private"} · {c.mode}
        </span>
        <button
          className={"save-icon " + (isSaved ? "saved" : "")}
          aria-label={(isSaved ? "Remove " : "Save ") + c.name}
          aria-pressed={isSaved}
          onClick={async () => {
            if (!user) {
              notify("Sign in to save colleges.");
              navigate("/login");
              return;
            }
            try {
              await save(c.id);
            } catch {}
          }}
        >
          {isSaved ? "♥" : "♡"}
        </button>
      </div>
      <div className="college-body">
        <span className="card-location">
          ⌖ {c.city}, {c.state}
        </span>
        <h3>
          <Link to={"/college-info/" + c.id}>{c.name}</Link>
        </h3>
        <div className="rating">
          ★ {c.rating.toFixed(1)} <span className="muted">· Sample rating</span>
        </div>
        <div className="chips">
          {c.courses.slice(0, 3).map((x) => (
            <span key={x.id}>
              {catalog.courses.find((z) => z.id === x.id)?.name || x.id}
            </span>
          ))}
          {c.courses.length > 3 && <span>+{c.courses.length - 3}</span>}
        </div>
        <div className="fee">
          <div>
            <span>Annual fee from</span>
            <strong>{money(fee)}</strong>
          </div>
          <label className="compare-check">
            <input
              type="checkbox"
              checked={isCompared}
              onChange={() => {
                if (!isCompared && compared.length >= 3) {
                  notify("Compare up to three colleges.");
                  return;
                }
                compare(c.id);
              }}
            />{" "}
            Compare
          </label>
        </div>
        <div className="card-actions">
          <Btn to={"/college-info/" + c.id} variant="secondary">
            View profile
          </Btn>
          <Btn to={"/admission/" + c.id}>Apply now →</Btn>
        </div>
      </div>
    </article>
  );
}
export function CollegeGrid({ rows }) {
  return rows.length ? (
    <div className="college-grid">
      {rows.map((c) => (
        <CollegeCard key={c.id} college={c} />
      ))}
    </div>
  ) : (
    <Empty />
  );
}
export function CategoryCard({ category: c }) {
  const { catalog } = useData();
  const count = catalog.courses.filter((x) => x.category === c.id).length;
  return (
    <Link className="subject-card" to={"/course/" + c.id}>
      <img src={"/assets/subjects/" + c.id + ".jpg"} alt="" loading="lazy" width="720" height="480" />
      <div>
        <h3>{c.name}</h3>
        <p>{count} {count === 1 ? "programme" : "programmes"}</p>
      </div>
      <span aria-hidden="true">↗</span>
    </Link>
  );
}
export function CourseCard({ course: c }) {
  const photo = "/assets/degrees/" + c.id + ".jpg";
  return (
    <article className="panel course-card">
      <div className="degree-cover">
        <img src={photo} loading="lazy" alt="" onError={(event) => {
            const image = event.currentTarget;
            if (image.getAttribute("src") === photo) image.src = "/assets/subjects/" + c.category + ".jpg";
          }} />
        <div className="chips">
          <span>{c.level}</span>
          <span>{c.duration} {Number(c.duration) === 1 ? "year" : "years"}</span>
        </div>
      </div>
      <h3>{c.name}</h3>
      <p className="muted">{c.stream}</p>
      <p>{c.description}</p>
      <div className="card-actions">
        <Btn to={"/courses/" + c.id} variant="secondary">
          Course guide
        </Btn>
        <Btn to={"/college/" + c.id}>Find colleges →</Btn>
      </div>
    </article>
  );
}
export function ArticleCard({ article: a, index = 0 }) {
  return (
    <article className="article-card">
      <div className={"article-art tint-" + (index % 5)}>
        <span className="article-icon">✳</span>
        <span>{a.category}</span>
      </div>
      <div className="article-body">
        <span className="eyebrow">{a.read}</span>
        <h3>
          <Link to={"/blogs/" + a.id}>{a.title}</Link>
        </h3>
        <p>{a.intro}</p>
        <Link className="text-link" to={"/blogs/" + a.id}>
          Read article →
        </Link>
      </div>
    </article>
  );
}
export function FAQ({ items }) {
  return (
    <div className="faq-list">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function useForm() {
  const [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    [error, setError] = useState(false);
  async function submit(path, data) {
    setBusy(true);
    setMessage("");
    setError(false);
    try {
      const r = await request(path, data);
      setMessage(r.message || "Saved.");
      return r;
    } catch (e) {
      setMessage(e.message);
      setError(true);
      return null;
    } finally {
      setBusy(false);
    }
  }
  return { busy, message, error, submit, setMessage };
}
export function FormMessage({ state }) {
  return state.message ? (
    <div
      className={"form-message " + (state.error ? "error" : "")}
      role="status"
    >
      {state.message}
    </div>
  ) : null;
}
export function ContactFields({ user, phone = true }) {
  return (
    <>
      <div className="form-row">
        <label>
          Full name
          <input
            name="name"
            defaultValue={user?.name || ""}
            placeholder="Test name"
            required
            minLength="2"
            maxLength="100"
          />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            defaultValue={user?.email || ""}
            placeholder="you@example.test"
            required
          />
        </label>
      </div>
      {phone && (
        <label>
          Mobile number
          <input
            name="phone"
            type="tel"
            defaultValue={user?.phone || ""}
            required
            placeholder="Test phone number"
          />
        </label>
      )}
    </>
  );
}
export function Consent() {
  return (
    <label className="check-line">
      <input type="checkbox" name="consent" required /> I understand this is a
      fictional demo and no real data, payment or college admission will be
      sent.
    </label>
  );
}
