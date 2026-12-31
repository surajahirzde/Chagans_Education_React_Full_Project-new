import { lessons } from "../utils/lessons.js";
import { Checklist } from "../components/StudyTools.jsx";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useData } from "../utils/context.jsx";
import { fields, request } from "../utils/api.js";
import { allPublicPaths, resolveRoute } from "../utils/routes.js";
import {
  Btn,
  Intro,
  SectionTitle,
  ArticleCard,
  FAQ,
  ContactFields,
  Consent,
  FormMessage,
  useForm,
  Empty,
} from "../components/UI.jsx";
export function Blogs({ route }) {
  const { catalog: c } = useData(),
    a = route.article,
    [q, setQ] = useState(""),
    [cat, setCat] = useState("");
  const rows = c.articles.filter(
    (x) =>
      (!cat || x.category === cat) &&
      (x.title + " " + x.intro).toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <Intro
        title={route.title}
        description={route.description}
        crumbs={a ? [["Blog", "/blogs"], [a.title]] : undefined}
      />
      <section className="wrap section">
        {a ? (
          <div className="detail-layout">
            <article className="panel article-detail">
              <span className="eyebrow">
                {a.category} · {a.read}
              </span>
              {a.sections.map(([h, p]) => (
                <section key={h}>
                  <h2>{h}</h2>
                  <p>{p}</p>
                </section>
              ))}
              <Btn to="/blogs" variant="secondary">
                More articles
              </Btn>
            </article>
            <aside className="panel">
              <h2>Related guides</h2>
              <div className="resource-list"><Link to="/course">Explore degree guides</Link><Link to="/exam">Plan an entrance exam</Link><Link to="/compare">Compare colleges</Link></div>
              {c.articles
                .filter((x) => x.id !== a.id)
                .sort((x,y) => Number(y.category === a.category) - Number(x.category === a.category))
                .slice(0, 4)
                .map((x) => (
                  <p key={x.id}>
                    <Link className="text-link" to={"/blogs/" + x.id}>
                      {x.title} →
                    </Link>
                  </p>
                ))}
            </aside>
          </div>
        ) : (
          <>
            <div className="form-row toolbar">
              <label>
                Search articles
                <input
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search guidance"
                />
              </label>
              <label>
                Category
                <select value={cat} onChange={(e) => setCat(e.target.value)}>
                  <option value="">All categories</option>
                  {[...new Set(c.articles.map((x) => x.category))].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
            </div>
            {rows.length ? (
              <div className="article-grid">
                {rows.map((x, i) => (
                  <ArticleCard article={x} index={i} key={x.id} />
                ))}
              </div>
            ) : (
              <Empty to="/blogs" />
            )}
          </>
        )}
      </section>
    </>
  );
}
export function Videos({ route }) {
  const { catalog: c } = useData(),
    v = route.video,
    [playing, setPlaying] = useState(null);
  return (
    <>
      <Intro title={route.title} description={route.description} />
      <section className="wrap section">
        {v ? (
          <div className="detail-layout">
            <article className="panel">
              <video
                controls
                playsInline
                preload="metadata"
                poster={"/assets/covers/" + v.id + ".jpg"}
                src={"/assets/videos/" + v.id + ".mp4"}
                aria-label={v.title}
              />
              <h2>Key takeaways</h2>
              <ol className="steps">
                {v.steps.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </article>
            <aside className="panel">
              <h2>Try it yourself</h2>
              <div className="resource-list"><Link to={v.id === "compare-colleges" ? "/compare" : v.id === "application-guide" ? "/blogs/admission-checklist" : "/colleges"}>Open the matching tool &rarr;</Link></div>
              <h2>Other video guides</h2>
              {c.videos
                .filter((x) => x.id !== v.id)
                .map((x) => (
                  <p key={x.id}>
                    <Link to={"/videos/" + x.id}>{x.title} →</Link>
                  </p>
                ))}
            </aside>
          </div>
        ) : (
          <div className="article-grid">
            {c.videos.map((x) => (
              <article className="article-card" key={x.id}>
                <div className="video-preview">
                  {playing === x.id ? (
                    <video controls playsInline autoPlay
                      aria-label={x.title}
                      src={"/assets/videos/" + x.id + ".mp4"}
                      onEnded={() => setPlaying(null)} />
                  ) : (
                    <button type="button" onClick={() => setPlaying(x.id)} aria-label={"Play " + x.title}>
                      <img src={"/assets/covers/" + x.id + ".jpg"} alt="" width="960" height="540" />
                      <span className="preview-play" aria-hidden="true">&#9654;</span>
                      <span className="preview-time">0:15</span>
                    </button>
                  )}
                </div>
                <div className="article-body">
                  <h3>{x.title}</h3>
                  <p>{x.description}</p>
                  <Btn to={"/videos/" + x.id} variant="secondary">
                    View guide →
                  </Btn>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
export function Learning({ route }) {
  const { catalog: c, user, notify } = useData(),
    l = route.learning,
    i = route.lesson,
    material = lessons[l?.id],
    [completed, setCompleted] = useState([]),
    f = useForm();
  useEffect(() => {
    if (!l || !user) return;
    let active = true;
    request("/api/portal").then(data => {
      if (active) setCompleted(data.learning.find(row => row.course === l.id)?.completed || []);
    }).catch(() => notify("Unable to load lesson progress."));
    return () => { active = false; };
  }, [l, user, notify]);
  const kind =
    route.path === "/dual-degree"
      ? "dual"
      : route.path === "/free-courses"
        ? "free"
        : "online";
  return (
    <>
      <Intro title={route.title} description={route.description} />
      <section className="wrap section">
        {l ? (
          <div className="detail-layout">
            <div className="panel">
              {i !== null ? (
                <>
                  <span className="eyebrow">
                    Lesson {i + 1} of {l.lessons.length}
                  </span>
                  <h2>{l.lessons[i]}</h2>
                  <p>{material?.[i] || l.description}</p>
                  {i === 3 && material && <details className="notice"><summary>Check your answer</summary><p>{material[4]}</p></details>}
                  {i > 0 && <Link className="text-link" to={"/learning/" + l.id + "/lesson/" + (i-1)}>&larr; Previous lesson</Link>}
                  <div className="intro-actions">
                    {user ? (
                      <Btn
                        disabled={f.busy || completed.includes(i)}
                        onClick={async () => {
                          const result = await f.submit("/api/learning", { id: l.id, lesson: i });
                          if (result) setCompleted(result.completed);
                        }}
                      >
                        {completed.includes(i) ? "Completed" : "Mark complete"}
                      </Btn>
                    ) : (
                      <Btn to="/login">Sign in to save progress</Btn>
                    )}
                    {i + 1 < l.lessons.length && (
                      <Btn
                        to={"/learning/" + l.id + "/lesson/" + (i + 1)}
                        variant="secondary"
                      >
                        Next lesson →
                      </Btn>
                    )}
                    <FormMessage state={f} />
                  </div>
                </>
              ) : (
                <>
                  <h2>Learning pathway</h2>
                  <p>
                    {l.description} · {l.duration}
                  </p>
                  <p>
                    This is an illustrative introductory module, not an
                    accredited course.
                  </p>
                  <Btn to={"/learning/" + l.id + "/lesson/0"}>
                    Start learning →
                  </Btn>
                </>
              )}
              <h3>Lessons</h3>
              <div className="lesson-list">
                {l.lessons.map((x, k) => (
                  <Link key={k} to={"/learning/" + l.id + "/lesson/" + k}>
                    <span>
                      {k + 1}. {x} {completed.includes(k) && " (complete)"}
                    </span>{" "}
                    →
                  </Link>
                ))}
              </div>
            </div>
            <aside className="panel">
              <h2>Your progress</h2>
              {user ? <div className="study-plan">
                <progress value={completed.length} max={l.lessons.length} aria-label="Lessons completed" />
                <p>{completed.length} of {l.lessons.length} complete</p>
                {completed.length === l.lessons.length && <Link to="/free-courses">Explore another pathway</Link>}
              </div> : <p>Sign in to keep track of completed lessons.</p>}
              <Btn to="/user-dashboard/learning" variant="secondary">
                My learning
              </Btn>
            </aside>
          </div>
        ) : (
          <>
            <div className="tab-strip">
              <div>
                {[
                  ["/online-courses", "Online"],
                  ["/dual-degree", "Dual degree"],
                  ["/free-courses", "Free courses"],
                ].map(([to, t]) => (
                  <Link
                    className={route.path === to ? "active" : ""}
                    to={to}
                    key={to}
                  >
                    {t}
                  </Link>
                ))}
              </div>
            </div>
            <div className="guide-grid learning-cards">
              {c.learning
                .filter((x) => x.kind === kind)
                .map((x) => (
                  <article className="guide-card" key={x.id}>
                    <Link className="guide-photo" to={"/learning/" + x.id} aria-label={"Explore " + x.name}>
                      <img loading="lazy" src={"/assets/covers/" + x.id + ".jpg"} alt="" width="960" height="540" />
                      <span>{x.kind === "dual" ? "Dual degree" : x.kind}</span>
                    </Link>
                    <h3>{x.name}</h3>
                    <p>{x.description}</p>
                    <p className="muted">
                      {x.lessons.length} introductory lessons
                    </p>
                    <Btn to={"/learning/" + x.id}>Explore pathway →</Btn>
                  </article>
                ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
export function ContactForm({ route, topic, endpoint = "/api/inquiries" }) {
  const { user } = useData(),
    f = useForm();
  return (
    <form
      className="panel form-panel"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.target,
          r = await f.submit(endpoint, {
            ...fields(form),
            consent: true,
            topic: topic || fields(form).topic,
          });
        if (r) form.reset();
      }}
    >
      <h2>
        {route.kind === "report" ? "Report details" : "Send a demo request"}
      </h2>
      <ContactFields user={user} />
      {!topic && (
        <label>
          Topic
          <select required name="topic">
            <option value="">Choose a topic</option>
            {[
              "Admissions",
              "Course guidance",
              "College information",
              "Account support",
              "Technical issue",
              "Other",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      )}
      <label>
        Message
        <textarea
          name="message"
          minLength="10"
          maxLength="1200"
          required
          placeholder="Tell us what you need help with."
        />
      </label>
      <Consent />
      <Btn disabled={f.busy}>{f.busy ? "Saving…" : "Submit request →"}</Btn>
      <FormMessage state={f} />
    </form>
  );
}
export function Scholarships({ route }) {
  const { catalog: c } = useData(),
    s = route.scholarship;
  return (
    <>
      <Intro
        title={route.title}
        description={route.description}
        tag="Illustrative funding options"
      />
      <section className="wrap section">
        <div className="panel funding-links"><div><h2>National Scholarship Portal</h2><p>Check available schemes, student registration and renewal on the government portal. The grants below are practice examples.</p></div><a className="btn" href="https://scholarships.gov.in/Students" target="_blank" rel="noreferrer">Visit official portal &nearr;</a></div>
        {s ? (
          <div className="detail-layout">
            <div className="panel">
              <img className="guide-cover" alt="" src={"/assets/guides/" + s.id + ".jpg"} />
              <h2>{s.name}</h2>
              <p>{s.description}</p>
              <h3>Sample award</h3>
              <p>{s.amount}</p>
              <h3>Eligibility</h3>
              <p>{s.eligibility}</p>
              <h3>Suggested documents</h3>
              <Checklist id={s.id} items={s.documents} />
              {route.kind !== "scholarship-apply" && (
                <Btn to={"/scholarship/" + s.id + "/apply"}>
                  Request details →
                </Btn>
              )}
            </div>
            {route.kind === "scholarship-apply" ? (
              <ContactForm
                route={route}
                topic={s.name}
                endpoint="/api/scholarship-apply"
              />
            ) : (
              <aside className="panel">
                <h2>Before applying</h2>
                <p>
                  No grants are offered through this local demo. Verify actual
                  eligibility and funding from official sources.
                </p>
                <Btn to="/scholarship" variant="secondary">
                  All scholarships
                </Btn>
              </aside>
            )}
          </div>
        ) : (
          <div className="guide-grid scholarships">
            {c.scholarships.map((x) => (
              <article className="guide-card" key={x.id}>
                <div className="guide-photo">
                  <img src={"/assets/guides/" + x.id + ".jpg"} width="960" height="540" loading="lazy" alt="" />
                  <span>Sample grant</span>
                </div>
                <h3>{x.name}</h3>
                <strong>{x.amount}</strong>
                <p>{x.description}</p>
                <Btn to={"/scholarship/" + x.id}>
                  View details →
                </Btn>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
const helpFaq = [
  [
    "How do I find a college?",
    "Open Colleges, choose a city or programme, and adjust search filters.",
  ],
  [
    "Can I submit applications to multiple colleges?",
    "Yes. The common application form stores up to five demo college choices.",
  ],
  [
    "How can I track a request?",
    "Use Track application with the reference and email, or sign in to your dashboard.",
  ],
  [
    "Are the institutions and fees real?",
    "The directory links to real institutions. Practice applications and sample fees are fictional. Confirm fees on the official website.",
  ],
  [
    "Will my money be charged?",
    "No. Direct admission uses a simulated local receipt only.",
  ],
  [
    "How do I update my account?",
    "Open the student dashboard and select Update profile or Change password.",
  ],
];
const policies = {
  "/privacy-policy": [
    [
      "Local data",
      "Account details, application and enquiry records are stored in a local JSON database on the server. Passwords are salted and hashed. Do not use real personal data in this demo.",
    ],
    [
      "Sessions",
      "A local HTTP-only cookie records authentication. This browser remembers student names and mobile numbers for sign-in, plus comparisons and checklist progress. Clear site data to remove these local details.",
    ],
    [
      "External services",
      "No analytics, email delivery or external payment system is configured.",
    ],
  ],
  "/terms-and-conditions": [
    [
      "Demo use",
      "The catalogue and records are for development and demonstration only. Nothing here constitutes an actual admission offer or accredited course.",
    ],
    [
      "Verification",
      "Check actual institution websites before making educational decisions.",
    ],
    [
      "Deployment",
      "Configure secure hosting, privacy and support systems before production use.",
    ],
  ],
  "/refund-policy": [
    [
      "No charges",
      "The direct admission flow generates a simulated receipt only; no real funds are collected.",
    ],
    [
      "Support",
      "Questions about a demo receipt can be sent through the contact form.",
    ],
  ],
  "/copyright": [
    [
      "Original content",
      "The interface, articles, fictional catalogue and brand treatment are original to this project. External exam links are provided for reference.",
    ],
  ],
  "/image-credits": [
    [
      "Image sources",
      "Institution profiles link to their original photographs on institute websites. Course and guide photos from Unsplash illustrate subjects. Demo imagery does not identify specific campuses.",
    ],
  ],
};
export function Info({ route }) {
  const { catalog: c } = useData(),
    [q, setQ] = useState("");
  return (
    <>
      <Intro title={route.title} description={route.description} />
      <section className="wrap section">
        {["contact", "report", "forgot"].includes(route.kind) ? (
          <div className="detail-layout">
            <ContactForm
              route={route}
              topic={
                route.kind === "report"
                  ? "Technical problem"
                  : route.kind === "forgot"
                    ? "Account recovery"
                    : undefined
              }
              endpoint={
                route.kind === "report" ? "/api/reports" : "/api/inquiries"
              }
            />
            <aside className="panel">
              <h2>Support information</h2>
              <div className="resource-list"><Link to="/user-dashboard/update">Edit your profile</Link><Link to="/user-dashboard/change-password">Change password</Link><Link to="/user-dashboard/enquiry">My enquiries</Link></div>
              <p>
                Requests are saved in the local admin panel. No message is sent
                externally.
              </p>
              <Btn to="/help" variant="secondary">
                Help centre
              </Btn>
            </aside>
          </div>
        ) : route.kind === "about" ? (
          <>
            <div className="about-grid">
              <div className="panel">
                <span className="eyebrow">Our purpose</span>
                <h2>Make education discovery easier.</h2>
                <p>
                  Chagan's Education is an original education-discovery
                  demonstration. Explore programmes, compare institutions, learn
                  about admission paths and discover tools that support informed
                  decisions.
                </p>
                <Btn to="/college">Explore colleges →</Btn>
              </div>
              <img
                src="/assets/campus.webp"
                alt="Illustrative university campus"
              />
            </div>
            <div className="feature-grid">
              {[
                ["Explore", "Find programmes and cities."],
                ["Compare", "Evaluate options side by side."],
                ["Plan", "Keep track of applications."],
                ["Learn", "Explore guidance and resources."],
              ].map(([t, p]) => (
                <div className="panel" key={t}>
                  <h3>{t}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </>
        ) : route.kind === "help" ? (
          <div className="detail-layout">
            <div className="panel">
              <h2>Frequently asked questions</h2>
              <FAQ items={helpFaq} />
            </div>
            <aside className="panel">
              <h2>Need more help?</h2>
              <Btn to="/contact">Contact support</Btn>
              <p>
                <Link to="/report">Report a problem →</Link>
              </p>
            </aside>
          </div>
        ) : route.kind === "sitemap" ? (
          <div className="panel">
            <label>
              Find a page
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search all public routes"
              />
            </label>
            <p>{allPublicPaths(c).length} catalogued public URLs</p>
            <div className="sitemap-grid">
              {allPublicPaths(c)
                .filter((x) =>
                  (x + " " + resolveRoute(x, c).title)
                    .toLowerCase()
                    .includes(q.toLowerCase()),
                )
                .map((x) => (
                  <Link key={x} to={x}>
                    {resolveRoute(x, c).title}
                    <small>{x}</small>
                  </Link>
                ))}
            </div>
          </div>
        ) : (
          <article className="panel policy">
            {(policies[route.path] || policies["/privacy-policy"]).map(
              ([h, p]) => (
                <section key={h}>
                  <h2>{h}</h2>
                  <p>{p}</p>
                </section>
              ),
            )}
            <Btn to="/contact" variant="secondary">
              Contact support
            </Btn>
          </article>
        )}
      </section>
    </>
  );
}
