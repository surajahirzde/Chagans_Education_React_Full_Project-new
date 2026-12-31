import { DirectoryAdvisor } from "../components/Institutes.jsx";
import { rememberStudent, rememberedName } from "../utils/studentProfiles.js";
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useData } from "../utils/context.jsx";
import { fields, request, money, date } from "../utils/api.js";
import {
  Btn,
  Intro,
  ContactFields,
  Consent,
  FormMessage,
  useForm,
  Empty,
} from "../components/UI.jsx";
export function Apply({ route }) {
  const { catalog: c, user } = useData(),
    [params] = useSearchParams(),
    kind = route.path.startsWith("/direct-admission")
      ? "direct"
      : route.path.startsWith("/admission")
        ? "enquiry"
        : "common",
    max = kind === "common" ? 5 : 1,
    f = useForm(),
    [choices, setChoices] = useState([
      { college: route.college?.id || "", course: params.get("course") || "" },
    ]),
    [receipt, setReceipt] = useState(null);
  function change(i, k, v) {
    setChoices((old) =>
      old.map((x, j) =>
        j === i
          ? { ...x, [k]: v, ...(k === "college" ? { course: "" } : {}) }
          : x,
      ),
    );
  }
  return (
    <>
      <Intro title={route.title} description={route.description} />
      <section className="wrap section detail-layout">
        <div>
          {receipt ? (
            <div className="panel success-panel">
              <span className="success-icon">✓</span>
              <h2>Application submitted</h2>
              <p>Saved locally. Keep this reference:</p>
              <strong className="reference">{receipt.reference}</strong>
              {receipt.payment && (
                <p>
                  Demo receipt {receipt.payment.reference} ·{" "}
                  {money(receipt.payment.amount)} · No money charged
                </p>
              )}
              <div className="intro-actions">
                <Btn to={"/caf-details/" + receipt.reference}>
                  Track application →
                </Btn>
                <Btn to="/college" variant="secondary">
                  Explore colleges
                </Btn>
              </div>
            </div>
          ) : (
            <form
              className="panel form-panel"
              onSubmit={async (e) => {
                e.preventDefault();
                const values = fields(e.target);
                let r = await f.submit("/api/applications", {
                  ...values,
                  consent: true,
                  kind,
                  choices,
                  simulatePayment:
                    kind === "direct" && values.simulatePayment === "on",
                });
                if (r) setReceipt(r);
              }}
            >
              <h2>Your details</h2>
              <ContactFields user={user} />
              <h2>
                {kind === "common"
                  ? "Choose up to five colleges"
                  : "Choose an institution"}
              </h2>
              {choices.map((x, i) => (
                <div className="choice-row" key={i}>
                  <div className="form-row">
                    <label>
                      College {i + 1}
                      <select
                        value={x.college}
                        onChange={(e) => change(i, "college", e.target.value)}
                        required
                      >
                        <option value="">Choose college</option>
                        {c.colleges
                          .filter(
                            (y) =>
                              !choices.some(
                                (z, j) => j !== i && z.college === y.id,
                              ),
                          )
                          .map((y) => (
                            <option value={y.id} key={y.id}>
                              {y.name} — {y.city}
                            </option>
                          ))}
                      </select>
                    </label>
                    <label>
                      Programme
                      <select
                        value={x.course}
                        onChange={(e) => change(i, "course", e.target.value)}
                        required
                        disabled={!x.college}
                      >
                        <option value="">Choose programme</option>
                        {(
                          c.colleges.find((y) => y.id === x.college)?.courses ||
                          []
                        ).map((y) => (
                          <option value={y.id} key={y.id}>
                            {c.courses.find((z) => z.id === y.id)?.name} —{" "}
                            {money(y.fee)}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                  {i > 0 && (
                    <button
                      type="button"
                      className="text-link"
                      onClick={() =>
                        setChoices((a) => a.filter((_, j) => i !== j))
                      }
                    >
                      Remove college
                    </button>
                  )}
                </div>
              ))}
              {choices.length < max && (
                <Btn
                  type="button"
                  variant="secondary"
                  onClick={() =>
                    setChoices((a) => [...a, { college: "", course: "" }])
                  }
                >
                  + Add another college
                </Btn>
              )}
              {kind === "direct" && (
                <label className="check-line">
                  <input name="simulatePayment" type="checkbox" /> Generate
                  simulated ₹500 receipt — no actual payment
                </label>
              )}
              <Consent />
              <Btn disabled={f.busy}>
                {f.busy ? "Submitting…" : "Submit application →"}
              </Btn>
              <FormMessage state={f} />
            </form>
          )}
        </div>
        <aside className="panel">
          <h2>How it works</h2>
          <ol className="steps">
            <li>Enter test contact details.</li>
            <li>Select college and programme.</li>
            <li>Submit and save the reference.</li>
            <li>Track progress from the portal.</li>
          </ol>
          <p className="notice">
            No real admissions or payments. Use fictional information only.
          </p>
          <Link className="text-link" to="/caf-details">
            Track existing application →
          </Link>
        </aside>
      </section>
    </>
  );
}
export function ApplicationView({ app }) {
  const { catalog: c } = useData();
  return (
    <div className="panel">
      <span className="status-pill">{app.status}</span>
      <h2>{app.reference}</h2>
      <p>
        {app.kind} · {date(app.created)}
      </p>
      <h3>Selected programmes</h3>
      <ul>
        {app.choices.map((x) => (
          <li key={x.college}>
            {c.colleges.find((y) => y.id === x.college)?.name || x.college} —{" "}
            {c.courses.find((y) => y.id === x.course)?.name || x.course}
          </li>
        ))}
      </ul>
      <h3>Status history</h3>
      <ol className="steps">
        {app.history.map((x, i) => (
          <li key={i}>
            {x.status} · {date(x.date)}
          </li>
        ))}
      </ol>
      {app.payment && <p>Simulated receipt: {app.payment}</p>}
    </div>
  );
}
export function Lookup({ route }) {
  const { user } = useData(),
    f = useForm(),
    [app, setApp] = useState(null);
  useEffect(() => {
    if (user && route.reference)
      request("/api/application?ref=" + route.reference)
        .then((r) => setApp(r.application))
        .catch(() => {});
  }, [user, route.reference]);
  return (
    <>
      <Intro title={route.title} description={route.description} />
      <section className="wrap section detail-layout">
        <form
          className="panel form-panel"
          onSubmit={async (e) => {
            e.preventDefault();
            const r = await f.submit("/api/lookup", fields(e.target));
            if (r) setApp(r.application);
            else setApp(null);
          }}
        >
          <h2>Find your application</h2>
          <label>
            Reference
            <input
              name="reference"
              defaultValue={route.reference || ""}
              required
              placeholder="CE-XXXXXXXX"
            />
          </label>
          <label>
            Email
            <input
              name="email"
              defaultValue={user?.email || ""}
              type="email"
              required
            />
          </label>
          <Btn disabled={f.busy}>Track application</Btn>
          <FormMessage state={f} />
        </form>
        {app ? (
          <ApplicationView app={app} />
        ) : (
          <aside className="panel">
            <h2>Where is the reference?</h2>
            <p>
              Your reference appears after application submission. No external
              email is sent.
            </p>
            <Btn to="/user-dashboard/my-college" variant="secondary">
              My applications
            </Btn>
          </aside>
        )}
      </section>
    </>
  );
}
export function Auth({ route }) {
  const { setUser, setSaved } = useData(),
    nav = useNavigate(),
    f = useForm(),
    register = route.kind === "register",
    createdPhone = useLocation().state?.createdPhone,
    [phone, setPhone] = useState(register ? "" : createdPhone || ""),
    [emailLogin, setEmailLogin] = useState(false),
    [verified, setVerified] = useState(null);
  const ready = register || emailLogin || phone.length === 10;
  const name = !register && !emailLogin ? rememberedName(phone) : "";
  useEffect(() => {
    if (!verified) return;
    const timer = setTimeout(() => nav(verified.redirect, { replace: true }), 950);
    return () => clearTimeout(timer);
  }, [verified, nav]);
  return (
    <section className="auth-section">
      <div className="wrap auth-grid">
        <div className="auth-image">
          <img src="/assets/campus.webp" alt="Illustrative campus" />
          <div>
            <h2>Your education journey starts here.</h2>
            <p>Discover, compare and keep track of your next steps.</p>
          </div>
        </div>
        <form
          className="panel auth-form"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!ready || f.busy || verified) return;
            const { confirm, ...values } = fields(e.currentTarget);
            if (register && values.password !== confirm) {
              f.setMessage("Passwords do not match.");
              return;
            }
            const r = await f.submit(
              register ? "/api/register" : "/api/login",
              { ...values, consent: register },
            );
            if (r && register) {
              rememberStudent(r.profile);
              setUser(null);
              setSaved([]);
              nav("/login", { replace: true, state: { createdPhone: r.profile.phone } });
              return;
            }
            if (r) {
              setUser(r.user);
              setSaved([]);
              request("/api/me").then((x) => setSaved(x.saved || [])).catch(() => {});
              setVerified(r);
            }
          }}
        >
          {verified ? (
            <div className="auth-verified" role="status">
              <span aria-hidden="true">&#10003;</span>
              <h2>Password verified</h2>
              <p>Welcome, {verified.user.name}</p>
            </div>
          ) : <>
          <span className="eyebrow">CHAGAN'S EDUCATION</span>
          <h1>{register ? "Create an account" : createdPhone ? "Sign in" : "Welcome back"}</h1>
          <p>
            {register
              ? "Your name and mobile number will be remembered on this browser."
              : createdPhone && !emailLogin && phone === createdPhone ? "Account created. Enter your password to sign in."
              : emailLogin ? "Sign in with your registered email." : "Enter your registered mobile number."}
          </p>
          {register && (
            <label>
              Full name
              <input name="name" required minLength="2" />
            </label>
          )}
          {(register || emailLogin) && (
            <label>
              Email address
              <input type="email" name="email" required autoComplete={register ? "email" : "username"} />
            </label>
          )}
          {!emailLogin && (
            <label>
              Mobile number
              <input type="tel" name="phone" inputMode="numeric" required pattern="[0-9]{10}" title="Enter your 10-digit mobile number"
                placeholder="10-digit mobile number" autoComplete={register ? "tel-national" : "username"}
                readOnly={f.busy} value={phone}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
                  setPhone(digits);
                  f.setMessage("");
                }} />
            </label>
          )}
          {name && <div className="auth-welcome" role="status">Welcome, <strong>{name}</strong></div>}
          {ready && (
            <label key={register ? "signup" : emailLogin ? "email" : phone}>
              Password {register && "(minimum 6 characters)"}
              <input name="password" type="password" minLength={6} maxLength={128}
                required autoComplete={register ? "new-password" : "current-password"} />
            </label>
          )}
          {register && (
            <>
              <label>
                Confirm password
                <input name="confirm" type="password" autoComplete="new-password" required minLength={6} maxLength={128} />
              </label>
              <Consent />
            </>
          )}
          <Btn disabled={f.busy || !ready}>
            {f.busy ? "Please wait..." : register ? "Create account" : "Sign in"} &rarr;
          </Btn>
          <FormMessage state={f} />
          {!register && <button type="button" className="text-link" disabled={f.busy}
            onClick={() => { setEmailLogin(!emailLogin); f.setMessage(""); }}>
            {emailLogin ? "Use mobile number" : "Use email instead"}
          </button>}
          {register ? (
            <p>
              Already registered? <Link to="/login">Sign in</Link>
            </p>
          ) : (
            <>
              <Link className="text-link" to="/forgot-password">
                Forgot password?
              </Link>
              <p>
                New here? <Link to="/register">Create account</Link>
              </p>
            </>
          )}
          </>}
        </form>
      </div>
    </section>
  );
}
export function Advisor() {
  const [params] = useSearchParams();
  return params.get("demo") === "1" ? <DemoAdvisor /> : <DirectoryAdvisor />;
}
function DemoAdvisor() {
  const { catalog: c } = useData(),
    f = useForm(),
    [step, setStep] = useState(0),
    [v, setV] = useState({
      level: "",
      category: "",
      city: "",
      mode: "",
      max: "",
    }),
    [rows, setRows] = useState(null);
  const change = (k, x) => setV((a) => ({ ...a, [k]: x }));
  return (
    <>
      <Intro
        tag="Guided discovery"
        title="Smart college advisor"
        description="Get transparent, rule-based recommendations from the fictional catalogue."
      />
      <section className="wrap section detail-layout">
        <div className="panel form-panel">
          <div className="progress-track">
            <div style={{ width: ((step + 1) / 3) * 100 + "%" }} />
          </div>
          <span className="eyebrow">Step {step + 1} of 3</span>
          {step === 0 ? (
            <>
              <h2>What would you like to study?</h2>
              <label>
                Study level
                <select
                  value={v.level}
                  onChange={(e) => change("level", e.target.value)}
                >
                  <option value="">Any level</option>
                  {["UG", "PG", "Diploma", "Doctorate"].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label>
                Subject
                <select
                  value={v.category}
                  onChange={(e) => change("category", e.target.value)}
                >
                  <option value="">Any subject</option>
                  {c.categories.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.name}
                    </option>
                  ))}
                </select>
              </label>
            </>
          ) : step === 1 ? (
            <>
              <h2>Where would you like to study?</h2>
              <label>
                Preferred city
                <select
                  value={v.city}
                  onChange={(e) => change("city", e.target.value)}
                >
                  <option value="">Any city</option>
                  {c.cities.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Study mode
                <select
                  value={v.mode}
                  onChange={(e) => change("mode", e.target.value)}
                >
                  <option value="">Any mode</option>
                  <option>Regular</option>
                  <option>Online</option>
                </select>
              </label>
            </>
          ) : (
            <>
              <h2>What is your annual budget?</h2>
              <label>
                Maximum fees (₹)
                <select
                  value={v.max}
                  onChange={(e) => change("max", e.target.value)}
                >
                  <option value="">Any budget</option>
                  {[50000, 100000, 200000, 500000, 1000000].map((x) => (
                    <option value={x} key={x}>
                      {money(x)}
                    </option>
                  ))}
                </select>
              </label>
              <p>
                Recommendations match your selected preferences and sample fees;
                they are not admission predictions.
              </p>
            </>
          )}
          <div className="intro-actions">
            {step > 0 && (
              <Btn variant="secondary" onClick={() => setStep(step - 1)}>
                Back
              </Btn>
            )}
            {step < 2 ? (
              <Btn onClick={() => setStep(step + 1)}>Continue →</Btn>
            ) : (
              <Btn
                disabled={f.busy}
                onClick={async () => {
                  let r = await f.submit("/api/advisor", v);
                  if (r) setRows(r.matches);
                }}
              >
                Find matches →
              </Btn>
            )}
          </div>
          <FormMessage state={f} />
        </div>
        <aside className="panel">
          <h2>How matches are selected</h2>
          <p>
            The advisor filters by study level, subject, city, mode and fee. It
            then orders matching programme options by illustrative rating and
            fees.
          </p>
          <Btn to="/colleges" variant="secondary">
            Search independently
          </Btn>
        </aside>
      </section>
      {rows && (
        <section className="wrap section">
          <h2>{rows.length} matching programme options</h2>
          {rows.length ? (
            <div className="course-grid">
              {rows.map((x, i) => (
                <div className="panel" key={i}>
                  <h3>
                    <Link to={"/college-info/" + x.id}>{x.college}</Link>
                  </h3>
                  <p>
                    {x.course} · {x.city}
                  </p>
                  <strong>{money(x.fee)}</strong>
                  <p>
                    <Btn to={"/admission/" + x.id + "?course=" + x.courseId}>
                      Apply →
                    </Btn>
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <Empty
              title="No exact matches"
              description="Go back and broaden your preferences."
            />
          )}
        </section>
      )}
    </>
  );
}
