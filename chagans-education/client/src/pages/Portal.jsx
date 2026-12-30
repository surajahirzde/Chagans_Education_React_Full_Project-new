import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useData } from "../utils/context.jsx";
import { portalPages, adminPages } from "../utils/routes.js";
import { fields, request, date, money } from "../utils/api.js";
import {
  Intro,
  Btn,
  CollegeGrid,
  FormMessage,
  useForm,
  Empty,
} from "../components/UI.jsx";
function useLoad(path, enabled) {
  const [data, setData] = useState(null),
    [error, setError] = useState("");
  function refresh() {
    if (enabled)
      request(path)
        .then((x) => {
          setData(x);
          setError("");
        })
        .catch((e) => setError(e.message));
  }
  useEffect(() => {
    refresh();
  }, [path, enabled]);
  return { data, error, refresh };
}
function Records({ rows, columns, empty = "No records yet." }) {
  return rows?.length ? (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map(([h]) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id || r.reference || r.email || i}>
              {columns.map(([h, f]) => (
                <td key={h}>{typeof f === "function" ? f(r) : r[f] || "—"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ) : (
    <p className="notice">{empty}</p>
  );
}
const basic = [
  ["Reference", "reference"],
  ["Topic", "topic"],
  ["Status", (r) => <span className="status-pill">{r.status}</span>],
  ["Created", (r) => date(r.created)],
];
function AccountGate({ admin }) {
  return (
    <>
      <Intro
        title={admin ? "Administrator access" : "Student dashboard"}
        description="Sign in to access your private demo workspace."
      />
      <section className="wrap section">
        <div className="panel">
          <h2>Sign in required</h2>
          <Btn to="/login">Sign in →</Btn>
          <p>
            <Link to="/register">Create a student account</Link>
          </p>
        </div>
      </section>
    </>
  );
}
function NavPortal({ admin, tab, children }) {
  return (
    <section className="wrap section portal-layout">
      <aside className="portal-sidebar">
        <div className="sidebar-title">
          {admin ? "ADMIN WORKSPACE" : "STUDENT WORKSPACE"}
        </div>
        {(admin ? adminPages : portalPages).map(([id, t]) => (
          <Link
            key={id}
            className={tab === id ? "active" : ""}
            to={(admin ? "/admin/" : "/user-dashboard/") + id}
          >
            {t}
            <span>›</span>
          </Link>
        ))}
        {admin && (
          <Link to="/user-dashboard/logout">
            Sign out <span>›</span>
          </Link>
        )}
        <Link to="/contact">
          Support <span>›</span>
        </Link>
      </aside>
      <div className="portal-content">{children}</div>
    </section>
  );
}
export function Portal({ route }) {
  const { catalog: c, user, setUser, setSaved } = useData(),
    nav = useNavigate(),
    f = useForm(),
    s = useLoad("/api/portal", Boolean(user)),
    d = s.data,
    t = route.tab,
    [avatar, setAvatar] = useState(undefined);
  if (!user) return <AccountGate />;
  return (
    <>
      <Intro
        tag="Student workspace"
        title={route.title}
        description={
          "Welcome, " + user.name + ". Manage your education journey."
        }
      />
      <NavPortal tab={t}>
        {s.error && <p className="notice">{s.error}</p>}
        {!d && t !== "logout" ? (
          <p>Loading your workspace…</p>
        ) : (
          <>
            {t === "dashboard" && (
              <>
                <div className="stats-grid panel">
                  {[
                    [d.applications.length, "Applications"],
                    [d.saved.length, "Saved colleges"],
                    [d.inquiries.length, "Enquiries"],
                    [d.learning.length, "Learning pathways"],
                  ].map(([n, l]) => (
                    <div key={l}>
                      <strong>{n}</strong>
                      <span>{l}</span>
                    </div>
                  ))}
                </div>
                <div className="panel">
                  <h2>Recent applications</h2>
                  <Records
                    rows={d.applications.slice(0, 5)}
                    columns={[
                      [
                        "Reference",
                        (r) => (
                          <Link to={"/caf-details/" + r.reference}>
                            {r.reference}
                          </Link>
                        ),
                      ],
                      ["Type", "kind"],
                      ["Status", "status"],
                    ]}
                  />
                  <Btn to="/common-application-form">New application</Btn>
                </div>
                <div className="panel">
                  <h2>Discover your options</h2>
                  <Btn to="/colleges" variant="secondary">
                    Browse colleges
                  </Btn>
                </div>
              </>
            )}
            {t === "my-college" && (
              <div className="panel">
                <h2>My applications</h2>
                <Records
                  rows={d.applications}
                  columns={[
                    [
                      "Reference",
                      (r) => (
                        <Link
                          className="text-link"
                          to={"/caf-details/" + r.reference}
                        >
                          {r.reference}
                        </Link>
                      ),
                    ],
                    ["Type", "kind"],
                    ["Status", "status"],
                    ["Date", (r) => date(r.created)],
                  ]}
                />
                <Btn to="/common-application-form">Create application</Btn>
              </div>
            )}
            {t === "enquiry" && (
              <div className="panel">
                <h2>Enquiries</h2>
                <Records rows={d.inquiries} columns={basic} />
                <Btn to="/contact">New enquiry</Btn>
              </div>
            )}
            {t === "update" && (
              <form
                className="panel form-panel"
                onSubmit={async (e) => {
                  e.preventDefault();
                  let b = fields(e.target);
                  delete b.avatarFile;
                  if (avatar !== undefined) b.avatar = avatar;
                  const r = await f.submit("/api/profile", b);
                  if (r) {
                    setUser(r.user);
                    s.refresh();
                  }
                }}
              >
                <h2>Edit profile</h2>
                <div className="avatar-preview">
                  {avatar || user.avatar ? (
                    <img src={avatar || user.avatar} alt="Profile avatar" />
                  ) : (
                    user.name[0]
                  )}
                </div>
                <label>
                  Profile photo (PNG, JPG, WEBP; max 240 KB)
                  <input
                    name="avatarFile"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => {
                      let file = e.target.files[0];
                      if (!file) return;
                      if (file.size > 240000) {
                        f.setMessage("Choose an image smaller than 240 KB.");
                        return;
                      }
                      const reader = new FileReader();
                      reader.onload = () => setAvatar(reader.result);
                      reader.readAsDataURL(file);
                    }}
                  />
                </label>
                <label>
                  Name
                  <input name="name" required defaultValue={user.name} />
                </label>
                <label>
                  Email
                  <input readOnly value={user.email} />
                </label>
                <label>
                  Phone
                  <input name="phone" defaultValue={user.phone || ""} />
                </label>
                <label>
                  City
                  <input name="city" defaultValue={user.city || ""} />
                </label>
                <Btn disabled={f.busy}>Save changes</Btn>
                <FormMessage state={f} />
              </form>
            )}
            {t === "change-password" && (
              <form
                className="panel form-panel"
                onSubmit={async (e) => {
                  e.preventDefault();
                  let form = e.target;
                  if (await f.submit("/api/change-password", fields(form)))
                    form.reset();
                }}
              >
                <h2>Change password</h2>
                <label>
                  Current password
                  <input name="current" type="password" required />
                </label>
                <label>
                  New password
                  <input
                    name="password"
                    type="password"
                    minLength="10"
                    required
                  />
                </label>
                <label>
                  Confirm new password
                  <input
                    name="confirm"
                    type="password"
                    minLength="10"
                    required
                  />
                </label>
                <Btn disabled={f.busy}>Update password</Btn>
                <FormMessage state={f} />
              </form>
            )}
            {t === "popular-college" && (
              <>
                <h2>Saved colleges</h2>
                <CollegeGrid
                  rows={c.colleges.filter((x) => d.saved.includes(x.id))}
                />
                <h2>Popular colleges</h2>
                <CollegeGrid
                  rows={c.colleges.filter((x) => x.featured).slice(0, 3)}
                />
              </>
            )}
            {t === "news-letter" && (
              <div className="panel">
                <h2>Newsletter preferences</h2>
                <p>Status: {d.newsletter ? "Subscribed" : "Not subscribed"}</p>
                <Btn
                  disabled={f.busy}
                  onClick={async () => {
                    if (
                      await f.submit(
                        d.newsletter
                          ? "/api/newsletter-unsubscribe"
                          : "/api/newsletter",
                        { email: user.email },
                      )
                    )
                      s.refresh();
                  }}
                >
                  {d.newsletter ? "Unsubscribe" : "Subscribe"}
                </Btn>
                <FormMessage state={f} />
              </div>
            )}
            {t === "payments" && (
              <div className="panel">
                <h2>Simulated receipts</h2>
                <Records
                  rows={d.payments}
                  columns={[
                    ["Receipt", "reference"],
                    ["Application", "application"],
                    ["Amount", (r) => money(r.amount)],
                    ["Status", "status"],
                    ["Created", (r) => date(r.created)],
                  ]}
                />
              </div>
            )}
            {t === "learning" && (
              <div className="panel">
                <h2>My learning</h2>
                <Records
                  rows={d.learning}
                  columns={[
                    [
                      "Pathway",
                      (r) => (
                        <Link to={"/learning/" + r.course}>
                          {c.learning.find((x) => x.id === r.course)?.name ||
                            r.course}
                        </Link>
                      ),
                    ],
                    ["Completed lessons", (r) => r.completed.length],
                  ]}
                />
                <Btn to="/free-courses">Explore learning</Btn>
              </div>
            )}
            {t === "scholarships" && (
              <div className="panel">
                <h2>Scholarship requests</h2>
                <Records rows={d.scholarships} columns={basic} />
                <Btn to="/scholarship">Explore scholarships</Btn>
              </div>
            )}
            {t === "logout" && (
              <div className="panel">
                <h2>Sign out of your account?</h2>
                <Btn
                  disabled={f.busy}
                  onClick={async () => {
                    if (await f.submit("/api/logout", {})) {
                      setUser(null);
                      setSaved([]);
                      nav("/");
                    }
                  }}
                >
                  Sign out
                </Btn>
                <FormMessage state={f} />
              </div>
            )}
          </>
        )}
      </NavPortal>
    </>
  );
}
export function Admin({ route }) {
  const { catalog: c, user, refreshCatalog } = useData(),
    s = useLoad("/api/admin", user?.role === "admin"),
    d = s.data,
    t = route.tab,
    f = useForm(),
    nav = useNavigate();
  if (user?.role !== "admin") return <AccountGate admin />;
  const editable = [
    "applications",
    "inquiries",
    "reports",
    "scholarships",
  ].includes(t);
  const status = (r) => (
    <select
      aria-label={"Update status " + r.reference}
      value={r.status}
      onChange={async (e) => {
        if (
          await f.submit("/api/admin/status", {
            collection: t,
            id: r.id,
            status: e.target.value,
          })
        )
          s.refresh();
      }}
    >
      {(t === "applications"
        ? [
            "Submitted",
            "Under review",
            "Counselling scheduled",
            "Offer received",
            "Closed",
          ]
        : ["New", "In progress", "Resolved"]
      ).map((x) => (
        <option key={x}>{x}</option>
      ))}
    </select>
  );
  return (
    <>
      <Intro
        tag="Administrator workspace"
        title={route.title}
        description="Manage local records, moderation and educational catalogue content."
      />
      <NavPortal admin tab={t}>
        {s.error && <p className="notice">{s.error}</p>}
        {!d ? (
          <p>Loading administration records…</p>
        ) : (
          <>
            {t === "overview" && (
              <>
                <div className="stats-grid panel">
                  {[
                    [
                      "Students",
                      d.users.filter((x) => x.role === "student").length,
                    ],
                    ["Applications", d.applications.length],
                    ["Enquiries", d.inquiries.length],
                    ["Colleges", d.catalog.colleges.length],
                  ].map(([l, n]) => (
                    <div key={l}>
                      <strong>{n}</strong>
                      <span>{l}</span>
                    </div>
                  ))}
                </div>
                <div className="panel">
                  <h2>Manage your platform</h2>
                  <div className="tag-grid">
                    {adminPages.slice(1).map(([k, l]) => (
                      <Link key={k} to={"/admin/" + k}>
                        {l} →
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            )}
            {editable && (
              <div className="panel">
                <h2>{route.title}</h2>
                <Records
                  rows={d[t]}
                  columns={[
                    ["Reference", "reference"],
                    ["Name", "name"],
                    ["Email", "email"],
                    [
                      t === "applications" ? "Type" : "Topic",
                      t === "applications" ? "kind" : "topic",
                    ],
                    ...(t === "applications" ? [] : [["Message", "message"]]),
                    ["Status", status],
                    ["Created", (r) => date(r.created)],
                  ]}
                />
                <FormMessage state={f} />
              </div>
            )}
            {t === "students" && (
              <div className="panel">
                <h2>Registered accounts</h2>
                <Records
                  rows={d.users}
                  columns={[
                    ["Name", "name"],
                    ["Email", "email"],
                    ["Role", "role"],
                    ["Joined", (r) => date(r.created)],
                  ]}
                />
              </div>
            )}
            {t === "payments" && (
              <div className="panel">
                <h2>Demo receipts</h2>
                <Records
                  rows={d.payments}
                  columns={[
                    ["Reference", "reference"],
                    ["Application", "application"],
                    ["Amount", (r) => money(r.amount)],
                    ["Status", "status"],
                  ]}
                />
              </div>
            )}
            {t === "newsletters" && (
              <div className="panel">
                <h2>Newsletter subscriptions</h2>
                <Records
                  rows={d.newsletters}
                  columns={[
                    ["Email", "email"],
                    ["Created", (r) => date(r.created)],
                  ]}
                />
              </div>
            )}
            {["colleges", "courses"].includes(t) &&
              (route.edit ? (
                <CatalogForm
                  key={t + "/" + route.edit}
                  kind={t}
                  id={route.edit}
                  catalog={c}
                  state={f}
                  done={async () => {
                    await refreshCatalog();
                    s.refresh();
                    nav("/admin/" + t);
                  }}
                />
              ) : (
                <div className="panel">
                  <div className="section-head">
                    <h2>{route.title}</h2>
                    <Btn to={"/admin/" + t + "/new"}>+ Add new</Btn>
                  </div>
                  <Records
                    rows={d.catalog[t]}
                    columns={[
                      ["Name", "name"],
                      ["ID", "id"],
                      [
                        t === "colleges" ? "City" : "Subject",
                        t === "colleges" ? "city" : "stream",
                      ],
                      [
                        "Edit",
                        (r) => (
                          <Link
                            className="text-link"
                            to={"/admin/" + t + "/" + r.id}
                          >
                            Edit →
                          </Link>
                        ),
                      ],
                    ]}
                  />
                </div>
              ))}
          </>
        )}
      </NavPortal>
    </>
  );
}
function CatalogForm({ kind, id, catalog: c, state: f, done }) {
  let r = id === "new" ? null : c[kind].find((x) => x.id === id),
    college = kind === "colleges";
  if (id !== "new" && !r)
    return <Empty title="Record not found" to={"/admin/" + kind} />;
  return (
    <form
      className="panel form-panel"
      onSubmit={async (e) => {
        e.preventDefault();
        if (
          await f.submit("/api/admin/catalog", {
            ...fields(e.target),
            kind,
            id: r?.id || "",
          })
        )
          done();
      }}
    >
      <h2>
        {r ? "Edit" : "Add"} {college ? "college" : "course"}
      </h2>
      <label>
        Name
        <input name="name" required defaultValue={r?.name || ""} />
      </label>
      {college ? (
        <>
          <label>
            City
            <select
              name="city"
              defaultValue={c.cities.find((x) => x.name === r?.city)?.id || ""}
              required
            >
              <option value="">Choose city</option>
              {c.cities.map((x) => (
                <option value={x.id} key={x.id}>
                  {x.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Type
            <select name="type" defaultValue={r?.type || "private"}>
              <option>private</option>
              <option>government</option>
            </select>
          </label>
          <label>
            Mode
            <select name="mode" defaultValue={r?.mode || "Regular"}>
              <option>Regular</option>
              <option>Online</option>
            </select>
          </label>
          <label>
            Programme IDs (comma separated)
            <input
              required
              name="programmes"
              defaultValue={r?.courses?.map((x) => x.id).join(",") || ""}
              list="programme-ids"
            />
            <datalist id="programme-ids">
              {c.courses.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name}
                </option>
              ))}
            </datalist>
          </label>
          <label>
            Annual fee for selected programmes
            <input
              name="fee"
              type="number"
              min="0"
              required
              defaultValue={r?.courses?.[0]?.fee || ""}
            />
          </label>
        </>
      ) : (
        <>
          <label>
            Subject
            <select name="category" defaultValue={r?.category || ""} required>
              <option value="">Choose subject</option>
              {c.categories.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Level
            <select name="level" defaultValue={r?.level || "UG"}>
              {[
                "UG",
                "PG",
                "Diploma",
                "Doctorate",
                "Certificate",
                "Integrated",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Duration (years)
            <input
              name="duration"
              type="number"
              min=".25"
              max="10"
              step=".25"
              required
              defaultValue={r?.duration || 3}
            />
          </label>
          <label>
            Eligibility
            <input name="eligibility" defaultValue={r?.eligibility || ""} />
          </label>
          <label>
            Entrance exam
            <input name="exam" defaultValue={r?.exam || ""} />
          </label>
        </>
      )}
      <label>
        Description
        <textarea
          name="description"
          defaultValue={r?.description || ""}
          required
        />
      </label>
      <Btn disabled={f.busy}>Save record</Btn>
      <FormMessage state={f} />
      <Link to={"/admin/" + kind}>Cancel</Link>
    </form>
  );
}
