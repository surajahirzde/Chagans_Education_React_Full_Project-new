import { destinations } from "./Institutes.jsx";
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useData } from "../utils/context.jsx";
import { request } from "../utils/api.js";
export const Brand = () => (
  <Link className="brand" to="/" aria-label="Chagan's Education home">
    <span className="brandmark">
      C<span>✦</span>
    </span>
    <span className="brandtext">
      Chagan's<span>EDUCATION</span>
    </span>
  </Link>
);
export function Header() {
  const { catalog, user } = useData();
  const [open, setOpen] = useState(false),
    [menu, setMenu] = useState("");
  const loc = useLocation();
  useEffect(() => {
    setOpen(false);
    setMenu("");
  }, [loc.pathname, loc.search]);
  const nav = [
    ["/college", "Colleges"],
    ["/course", "Courses"],
    ["/cities", "Explore cities"],
    ["/exam", "Exams"],
    ["/scholarship", "Scholarships"],
  ];
  return (
    <header className="header">
      <div className="topbar">
        <div className="wrap top-inner">
          <div>
            <span className="small-dot" /> Education discovery & counselling
          </div>
          <div>
            <Link to="/ai">✦ Smart advisor</Link>
            <Link to="/common-application-form">Common application</Link>
            <Link to="/contact">Contact us</Link>
          </div>
        </div>
      </div>
      <div className="wrap nav">
        <Brand />
        {user && <Link className="mobile-account account-name" to={user.role === "admin" ? "/admin" : "/user-dashboard/dashboard"}>{user.name}</Link>}
        <button
          className="mobile-toggle"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "×" : "☰"}
        </button>
        <nav
          className={"navlinks " + (open ? "open" : "")}
          aria-label="Primary"
        >
          {nav.map(([to, label]) => (
            <Link
              key={to}
              className={loc.pathname === to ? "active" : ""}
              to={to}
            >
              {label}
            </Link>
          ))}
          <div className="menu-wrap">
            <button
              className="nav-menu-button"
              aria-expanded={menu === "courses"}
              onClick={() => setMenu(menu === "courses" ? "" : "courses")}
            >
              All subjects <span>⌄</span>
            </button>
            {menu === "courses" && (
              <div className="mega-menu">
                <h3>Explore subject areas</h3>
                <div className="mega-grid">
                  {catalog.categories.map((x) => (
                    <Link key={x.id} to={"/course/" + x.id}>
                      {x.name}
                      <span>↗</span>
                    </Link>
                  ))}
                </div>
                <Link className="text-link" to="/course">
                  All course guides →
                </Link>
              </div>
            )}
          </div>
          <div className="menu-wrap">
            <button
              className="nav-menu-button"
              aria-expanded={menu === "more"}
              onClick={() => setMenu(menu === "more" ? "" : "more")}
            >
              More ⌄
            </button>
            {menu === "more" && (
              <div className="more-menu">
                {[
                  ["/online-courses", "Online programmes"],
                  ["/dual-degree", "Dual degree"],
                  ["/free-courses", "Free courses"],
                  ["/blogs", "Blogs"],
                  ["/videos", "Videos"],
                  ["/help", "Help centre"],
                  ["/about", "About us"],
                  ["/direct-admission", "Direct admission"],
                  ["/report", "Report an issue"],
                  ["/sitemap", "Sitemap"],
                ].map(([to, n]) => (
                  <Link key={to} to={to}>
                    {n}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>
        <div className={"navactions " + (open ? "open" : "")}>
          <Link className="icon-link" to="/compare" title="Compare colleges">
            ⇄
          </Link>
          {user ? (
            <Link
              className="btn secondary small"
              to={
                user.role === "admin" ? "/admin" : "/user-dashboard/dashboard"
              }
            >
              {user.avatar && <img className="nav-photo" src={user.avatar} alt="" />}
              <span className="account-name" title={user.name}>{user.name}</span>
            </Link>
          ) : (
            <Link className="text-link" to="/login">
              Sign in
            </Link>
          )}
          <Link className="btn small" to="/common-application-form">
            Practice form <span>→</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
export function Footer() {
  const [msg, setMsg] = useState(""),
    [busy, setBusy] = useState(false);
  const { catalog } = useData();
  async function form(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const r = await request("/api/newsletter", {
        email: new FormData(e.target).get("email"),
      });
      setMsg(r.message);
      e.target.reset();
    } catch (err) {
      setMsg(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <section className="footer-cta">
        <div className="wrap">
          <div>
            <span className="eyebrow light">Make your next move</span>
            <h2>Education begins with a good choice.</h2>
            <p>Get clarity on programmes, colleges and admission steps.</p>
          </div>
          <Link className="btn white" to="/ai">
            Find my options →
          </Link>
        </div>
      </section>
      <footer>
        <div className="wrap footer-grid">
          <div>
            <Brand />
            <p>
              Explore, compare and plan your next educational step with
              confidence.
            </p>
            <p className="sample-note">
              Visit institute websites to apply. Practice forms and payments stay in this demo.
            </p>
          </div>
          <div>
            <h3>Discover</h3>
            {[
              ["/college", "Top universities"],
              ["/colleges", "All colleges"],
              ["/course", "Course guides"],
              ["/cities", "Explore cities"],
              ["/exam", "Entrance exams"],
              ["/online-courses", "Online courses"],
              ["/free-courses", "Free learning"],
            ].map(([to, n]) => (
              <Link key={to} to={to}>
                {n}
              </Link>
            ))}
          </div>
          <div>
            <h3>Admissions</h3>
            {[
              ["/common-application-form", "Common application"],
              ["/direct-admission", "Direct admission"],
              ["/caf-details", "Track application"],
              ["/scholarship", "Scholarships"],
              ["/compare", "Compare colleges"],
              ["/ai", "Smart advisor"],
              ["/register", "Create account"],
            ].map(([to, n]) => (
              <Link key={to} to={to}>
                {n}
              </Link>
            ))}
          </div>
          <div>
            <h3>Support</h3>
            {[
              ["/about", "About us"],
              ["/contact", "Contact us"],
              ["/blogs", "Blog"],
              ["/videos", "Videos"],
              ["/help", "Help centre"],
              ["/report", "Report a problem"],
              ["/sitemap", "Sitemap"],
            ].map(([to, n]) => (
              <Link key={to} to={to}>
                {n}
              </Link>
            ))}
          </div>
          <div>
            <h3>Get student updates</h3>
            <p>Manage your newsletter preference. No emails are sent.</p>
            <form className="newsletter" onSubmit={form}>
              <input
                type="email"
                name="email"
                aria-label="Email for newsletter"
                placeholder="Email address"
                required
              />
              <button className="btn" disabled={busy}>
                Join
              </button>
              {msg && (
                <p className="form-message" role="status">
                  {msg}
                </p>
              )}
            </form>
            <p><Link to="/help">Help centre</Link> &middot; <Link to="/report">Report a problem</Link></p>
          </div>
        </div>
        <div className="wrap footer-popular">
          <div>
            <h3>Popular programmes</h3>
            <div className="footer-tags">
              {catalog.courses.slice(0, 12).map((c) => (
                <Link key={c.id} to={"/courses/" + c.id}>
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3>Explore locations</h3>
            <div className="footer-tags">
              {destinations.slice(0, 10).map((c) => (
                <Link key={c.id} to={"/destination/" + c.id}>
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>
            © {new Date().getFullYear()} Chagan's Education · Local demo
          </span>
          <div>
            {[
              ["/privacy-policy", "Privacy"],
              ["/terms-and-conditions", "Terms"],
              ["/refund-policy", "Refunds"],
              ["/copyright", "Copyright"],
              ["/image-credits", "Image credits"],
            ].map(([to, n]) => (
              <Link key={to} to={to}>
                {n}
              </Link>
            ))}
          </div>
        </div>
      </footer>
      <Link className="floating-help" to="/contact">
        <span>✦</span> Need help?
      </Link>
    </>
  );
}
export default function Layout({ children }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
