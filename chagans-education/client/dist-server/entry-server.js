import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import React, { createContext, useState, useEffect, useCallback, useContext } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { useLocation, Link, useNavigate, useSearchParams } from "react-router-dom";
async function request(path, body) {
  const options = body === void 0 ? {} : {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  };
  const res = await fetch(path, { ...options, credentials: "same-origin" });
  let data;
  try {
    data = await res.json();
  } catch {
    throw Error("Unexpected server response. Please retry.");
  }
  if (!res.ok || !data.ok)
    throw Object.assign(Error(data.message || "Something went wrong."), {
      status: res.status
    });
  return data;
}
const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
const date = (x) => x ? new Date(x).toISOString().slice(0, 10) : "—";
const fields = (form) => Object.fromEntries(new FormData(form));
const C = createContext();
function DataProvider({ initial, children }) {
  const [catalog, setCatalog] = useState(initial?.catalog || null), [user, setUser] = useState(initial?.user || null), [saved, setSaved] = useState(initial?.saved || []), [compared, setCompared] = useState([]), [toast, setToast] = useState("");
  useEffect(() => {
    if (!catalog)
      request("/api/catalog").then((r) => setCatalog(r.catalog)).catch(() => setToast("Unable to load catalogue."));
    request("/api/me").then((r) => {
      setUser(r.user);
      setSaved(r.saved || []);
    }).catch(() => {
    });
    try {
      setCompared(
        JSON.parse(localStorage.getItem("chagans-compare") || "[]").slice(0, 3)
      );
    } catch {
    }
  }, []);
  const notify = useCallback((text) => {
    setToast(text);
  }, []);
  useEffect(() => {
    if (!toast) return;
    const k = setTimeout(() => setToast(""), 4e3);
    return () => clearTimeout(k);
  }, [toast]);
  function compare(id) {
    setCompared((old) => {
      let next = old.includes(id) ? old.filter((x) => x !== id) : old.length >= 3 ? old : [...old, id];
      try {
        localStorage.setItem("chagans-compare", JSON.stringify(next));
      } catch {
      }
      return next;
    });
  }
  function setComparison(ids) {
    setCompared(ids);
    try {
      localStorage.setItem("chagans-compare", JSON.stringify(ids));
    } catch {
    }
  }
  async function save(id) {
    try {
      const r = await request("/api/save", { college: id });
      setSaved(
        (old) => r.saved ? [.../* @__PURE__ */ new Set([...old, id])] : old.filter((x) => x !== id)
      );
      notify(r.message);
    } catch (e) {
      notify(e.message);
      throw e;
    }
  }
  async function refreshCatalog() {
    const r = await request("/api/catalog");
    setCatalog(r.catalog);
  }
  return /* @__PURE__ */ jsxs(
    C.Provider,
    {
      value: {
        catalog,
        user,
        setUser,
        saved,
        setSaved,
        compared,
        compare,
        setComparison,
        save,
        notify,
        refreshCatalog
      },
      children: [
        children,
        toast && /* @__PURE__ */ jsxs("div", { className: "toast", role: "status", children: [
          toast,
          /* @__PURE__ */ jsx("button", { onClick: () => setToast(""), "aria-label": "Dismiss", children: "×" })
        ] })
      ]
    }
  );
}
const useData = () => useContext(C);
const Brand = () => /* @__PURE__ */ jsxs(Link, { className: "brand", to: "/", "aria-label": "Chagan's Education home", children: [
  /* @__PURE__ */ jsxs("span", { className: "brandmark", children: [
    "C",
    /* @__PURE__ */ jsx("span", { children: "✦" })
  ] }),
  /* @__PURE__ */ jsxs("span", { className: "brandtext", children: [
    "Chagan's",
    /* @__PURE__ */ jsx("span", { children: "EDUCATION" })
  ] })
] });
function Header() {
  const { catalog, user } = useData();
  const [open, setOpen] = useState(false), [menu, setMenu] = useState("");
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
    ["/scholarship", "Scholarships"]
  ];
  return /* @__PURE__ */ jsxs("header", { className: "header", children: [
    /* @__PURE__ */ jsx("div", { className: "topbar", children: /* @__PURE__ */ jsxs("div", { className: "wrap top-inner", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "small-dot" }),
        " Education discovery & counselling"
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Link, { to: "/ai", children: "✦ Smart advisor" }),
        /* @__PURE__ */ jsx(Link, { to: "/common-application-form", children: "Common application" }),
        /* @__PURE__ */ jsx(Link, { to: "/contact", children: "Contact us" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "wrap nav", children: [
      /* @__PURE__ */ jsx(Brand, {}),
      /* @__PURE__ */ jsx(
        "button",
        {
          className: "mobile-toggle",
          "aria-expanded": open,
          "aria-label": "Toggle navigation",
          onClick: () => setOpen(!open),
          children: open ? "×" : "☰"
        }
      ),
      /* @__PURE__ */ jsxs(
        "nav",
        {
          className: "navlinks " + (open ? "open" : ""),
          "aria-label": "Primary",
          children: [
            nav.map(([to, label]) => /* @__PURE__ */ jsx(
              Link,
              {
                className: loc.pathname === to ? "active" : "",
                to,
                children: label
              },
              to
            )),
            /* @__PURE__ */ jsxs("div", { className: "menu-wrap", children: [
              /* @__PURE__ */ jsxs(
                "button",
                {
                  className: "nav-menu-button",
                  "aria-expanded": menu === "courses",
                  onClick: () => setMenu(menu === "courses" ? "" : "courses"),
                  children: [
                    "All subjects ",
                    /* @__PURE__ */ jsx("span", { children: "⌄" })
                  ]
                }
              ),
              menu === "courses" && /* @__PURE__ */ jsxs("div", { className: "mega-menu", children: [
                /* @__PURE__ */ jsx("h3", { children: "Explore subject areas" }),
                /* @__PURE__ */ jsx("div", { className: "mega-grid", children: catalog.categories.map((x) => /* @__PURE__ */ jsxs(Link, { to: "/course/" + x.id, children: [
                  x.name,
                  /* @__PURE__ */ jsx("span", { children: "↗" })
                ] }, x.id)) }),
                /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/course", children: "All course guides →" })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "menu-wrap", children: [
              /* @__PURE__ */ jsx(
                "button",
                {
                  className: "nav-menu-button",
                  "aria-expanded": menu === "more",
                  onClick: () => setMenu(menu === "more" ? "" : "more"),
                  children: "More ⌄"
                }
              ),
              menu === "more" && /* @__PURE__ */ jsx("div", { className: "more-menu", children: [
                ["/online-courses", "Online programmes"],
                ["/dual-degree", "Dual degree"],
                ["/free-courses", "Free courses"],
                ["/blogs", "Blogs"],
                ["/videos", "Videos"],
                ["/help", "Help centre"],
                ["/about", "About us"],
                ["/direct-admission", "Direct admission"],
                ["/report", "Report an issue"],
                ["/sitemap", "Sitemap"]
              ].map(([to, n]) => /* @__PURE__ */ jsx(Link, { to, children: n }, to)) })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "navactions " + (open ? "open" : ""), children: [
        /* @__PURE__ */ jsx(Link, { className: "icon-link", to: "/compare", title: "Compare colleges", children: "⇄" }),
        user ? /* @__PURE__ */ jsx(
          Link,
          {
            className: "btn secondary small",
            to: user.role === "admin" ? "/admin" : "/user-dashboard/dashboard",
            children: "Dashboard"
          }
        ) : /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/login", children: "Sign in" }),
        /* @__PURE__ */ jsxs(Link, { className: "btn small", to: "/common-application-form", children: [
          "Apply now ",
          /* @__PURE__ */ jsx("span", { children: "→" })
        ] })
      ] })
    ] })
  ] });
}
function Footer() {
  const [msg, setMsg] = useState(""), [busy, setBusy] = useState(false);
  const { catalog } = useData();
  async function form(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const r = await request("/api/newsletter", {
        email: new FormData(e.target).get("email")
      });
      setMsg(r.message);
      e.target.reset();
    } catch (err) {
      setMsg(err.message);
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "footer-cta", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "eyebrow light", children: "Make your next move" }),
        /* @__PURE__ */ jsx("h2", { children: "Education begins with a good choice." }),
        /* @__PURE__ */ jsx("p", { children: "Get clarity on programmes, colleges and admission steps." })
      ] }),
      /* @__PURE__ */ jsx(Link, { className: "btn white", to: "/ai", children: "Find my options →" })
    ] }) }),
    /* @__PURE__ */ jsxs("footer", { children: [
      /* @__PURE__ */ jsxs("div", { className: "wrap footer-grid", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(Brand, {}),
          /* @__PURE__ */ jsx("p", { children: "Explore, compare and plan your next educational step with confidence." }),
          /* @__PURE__ */ jsx("p", { className: "sample-note", children: "Fictional demo catalog. No real college applications, messages or payments." })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: "Discover" }),
          [
            ["/college", "Top universities"],
            ["/colleges", "All colleges"],
            ["/course", "Course guides"],
            ["/cities", "Explore cities"],
            ["/exam", "Entrance exams"],
            ["/online-courses", "Online courses"],
            ["/free-courses", "Free learning"]
          ].map(([to, n]) => /* @__PURE__ */ jsx(Link, { to, children: n }, to))
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: "Admissions" }),
          [
            ["/common-application-form", "Common application"],
            ["/direct-admission", "Direct admission"],
            ["/caf-details", "Track application"],
            ["/scholarship", "Scholarships"],
            ["/compare", "Compare colleges"],
            ["/ai", "Smart advisor"],
            ["/register", "Create account"]
          ].map(([to, n]) => /* @__PURE__ */ jsx(Link, { to, children: n }, to))
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: "Support" }),
          [
            ["/about", "About us"],
            ["/contact", "Contact us"],
            ["/blogs", "Blog"],
            ["/videos", "Videos"],
            ["/help", "Help centre"],
            ["/report", "Report a problem"],
            ["/sitemap", "Sitemap"]
          ].map(([to, n]) => /* @__PURE__ */ jsx(Link, { to, children: n }, to))
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: "Get student updates" }),
          /* @__PURE__ */ jsx("p", { children: "Save a newsletter preference in this demo." }),
          /* @__PURE__ */ jsxs("form", { className: "newsletter", onSubmit: form, children: [
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "email",
                name: "email",
                "aria-label": "Email for newsletter",
                placeholder: "Email address",
                required: true
              }
            ),
            /* @__PURE__ */ jsx("button", { className: "btn", disabled: busy, children: "Join" }),
            msg && /* @__PURE__ */ jsx("p", { className: "form-message", role: "status", children: msg })
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            "hello@chagans-education.example",
            /* @__PURE__ */ jsx("br", {}),
            "+91 00000 00000 (dummy)"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "wrap footer-popular", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: "Popular programmes" }),
          /* @__PURE__ */ jsx("div", { className: "footer-tags", children: catalog.courses.map((c) => /* @__PURE__ */ jsx(Link, { to: "/college/" + c.id, children: c.name }, c.id)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: "Explore locations" }),
          /* @__PURE__ */ jsx("div", { className: "footer-tags", children: catalog.cities.map((c) => /* @__PURE__ */ jsx(Link, { to: "/college-search-by-location/" + c.id, children: c.name }, c.id)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "wrap footer-bottom", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " Chagan's Education · Local demo"
        ] }),
        /* @__PURE__ */ jsx("div", { children: [
          ["/privacy-policy", "Privacy"],
          ["/terms-and-conditions", "Terms"],
          ["/refund-policy", "Refunds"],
          ["/copyright", "Copyright"],
          ["/image-credits", "Image credits"]
        ].map(([to, n]) => /* @__PURE__ */ jsx(Link, { to, children: n }, to)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs(Link, { className: "floating-help", to: "/contact", children: [
      /* @__PURE__ */ jsx("span", { children: "✦" }),
      " Need help?"
    ] })
  ] });
}
function Layout({ children }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("a", { className: "skip-link", href: "#main", children: "Skip to content" }),
    /* @__PURE__ */ jsx(Header, {}),
    /* @__PURE__ */ jsx("main", { id: "main", children }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
const brand = "Chagan's Education";
const slug = (x) => String(x || "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const compact = (x) => String(x || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const decoded = (x) => {
  try {
    return decodeURIComponent(x);
  } catch {
    return x;
  }
};
const cityAliases = {
  allahabad: "prayagraj",
  bangalore: "bengaluru",
  gurgaon: "gurugram"
};
const categoryAliases = {
  it: "computer",
  hotel: "hotel-management",
  computers: "computer",
  medical: "medical",
  engineering: "engineering"
};
const courseAliases = {
  btechbe: "btech",
  bebtech: "btech",
  be: "btech",
  mbapgdm: "mba",
  bballb: "bballb",
  bpharma: "bpharm",
  mpharma: "mpharm",
  mph: "mph",
  bscmsc: "bsc-msc",
  btechmtech: "btech-mtech"
};
const findCity = (data, key) => {
  const s = cityAliases[slug(key)] || slug(key);
  return data.cities.find((x) => x.id === s);
};
const findCategory = (data, key) => {
  const s = categoryAliases[slug(key)] || slug(key);
  return data.categories.find((x) => x.id === s);
};
const findCourse = (data, key) => {
  const s = courseAliases[compact(key)] || compact(key);
  return data.courses.find(
    (x) => compact(x.id) === compact(s) || compact(x.name) === compact(s)
  );
};
const portalPages = [
  ["dashboard", "Overview"],
  ["my-college", "My applications"],
  ["enquiry", "Enquiries"],
  ["update", "Update profile"],
  ["change-password", "Change password"],
  ["popular-college", "Popular & saved colleges"],
  ["news-letter", "Newsletter"],
  ["payments", "Demo receipts"],
  ["learning", "My learning"],
  ["scholarships", "Scholarship requests"],
  ["logout", "Sign out"]
];
const adminPages = [
  ["overview", "Overview"],
  ["applications", "Applications"],
  ["inquiries", "Enquiries"],
  ["students", "Students"],
  ["colleges", "Colleges"],
  ["courses", "Courses"],
  ["scholarships", "Scholarships"],
  ["reports", "Reports"],
  ["payments", "Demo receipts"],
  ["newsletters", "Newsletter"]
];
const staticPages = {
  "/": [
    "home",
    "Find your future",
    "Discover colleges, compare programmes and plan your next step."
  ],
  "/college": [
    "directory",
    "Explore colleges",
    "Explore college collections, courses, cities and application options."
  ],
  "/colleges": [
    "listing",
    "Find colleges",
    "Filter colleges by location, course, fees and study mode."
  ],
  "/cities": [
    "cities",
    "Explore cities",
    "Find sample institutions across India."
  ],
  "/course": [
    "courses",
    "Explore courses",
    "Browse subject areas and degree programmes."
  ],
  "/courses": [
    "courses",
    "Explore courses",
    "Browse subject areas and degree programmes."
  ],
  "/exam": [
    "exams",
    "Entrance exams",
    "Plan your entrance examination journey."
  ],
  "/exams": [
    "exams",
    "Entrance exams",
    "Plan your entrance examination journey."
  ],
  "/scholarship": [
    "scholarships",
    "Scholarships",
    "Explore fictional examples of education funding."
  ],
  "/scholarships": [
    "scholarships",
    "Scholarships",
    "Explore fictional examples of education funding."
  ],
  "/blogs": [
    "blogs",
    "Insights & guides",
    "Read original student resources and career guidance."
  ],
  "/blog": [
    "blogs",
    "Insights & guides",
    "Read original student resources and career guidance."
  ],
  "/videos": [
    "videos",
    "Video guides",
    "Watch original silent walkthroughs of the demo platform."
  ],
  "/online-courses": [
    "learning",
    "Online programmes",
    "Explore online, dual and free learning pathways."
  ],
  "/dual-degree": [
    "learning",
    "Dual degree pathways",
    "Explore additional learning options."
  ],
  "/free-courses": [
    "learning",
    "Free learning",
    "Explore sample self-paced introductions."
  ],
  "/ai": [
    "advisor",
    "Smart college advisor",
    "Get transparent rule-based college recommendations."
  ],
  "/advisor": [
    "advisor",
    "Smart college advisor",
    "Get transparent rule-based college recommendations."
  ],
  "/common-application-form": [
    "apply",
    "Common Application Form",
    "Select up to five colleges and choose a programme at each."
  ],
  "/apply": [
    "apply",
    "Common Application Form",
    "Select up to five colleges and choose a programme at each."
  ],
  "/admission": [
    "apply",
    "Admission enquiry",
    "Submit a local demo admission enquiry."
  ],
  "/direct-admission": [
    "apply",
    "Direct admission",
    "Create a demo admission application and simulated receipt."
  ],
  "/caf-details": [
    "lookup",
    "Track application",
    "Look up a demo application using its reference and email."
  ],
  "/compare": [
    "compare",
    "Compare colleges",
    "Compare up to three sample colleges."
  ],
  "/contact": [
    "contact",
    "Contact & counselling",
    "Send a local demo question to the admissions team."
  ],
  "/about": [
    "about",
    "About Chagan’s Education",
    "Learn about the original demo platform."
  ],
  "/help": [
    "help",
    "Help centre",
    "Find answers and support for using the platform."
  ],
  "/report": [
    "report",
    "Report a problem",
    "Report a demo issue to the support team."
  ],
  "/privacy-policy": [
    "policy",
    "Privacy policy",
    "Understand local demo data and privacy."
  ],
  "/privacy": [
    "policy",
    "Privacy policy",
    "Understand local demo data and privacy."
  ],
  "/terms-and-conditions": [
    "policy",
    "Terms & conditions",
    "Demo usage terms and limitations."
  ],
  "/refund-policy": [
    "policy",
    "Refund policy",
    "No money is charged by this demonstration."
  ],
  "/copyright": [
    "policy",
    "Copyright",
    "Original assets and content information."
  ],
  "/image-credits": [
    "policy",
    "Image credits",
    "Information about generated and original site assets."
  ],
  "/sitemap": [
    "sitemap",
    "Sitemap",
    "Explore all public pages and directory URLs."
  ],
  "/login": [
    "login",
    "Sign in",
    "Sign in to the student or administrator portal."
  ],
  "/register": [
    "register",
    "Create an account",
    "Create a test student account."
  ],
  "/forgot-password": [
    "forgot",
    "Account recovery",
    "Request local demo support for account recovery."
  ],
  "/user-dashboard": [
    "portal",
    "Student dashboard",
    "Manage your demo education journey."
  ],
  "/dashboard": [
    "portal",
    "Student dashboard",
    "Manage your demo education journey."
  ],
  "/admin": [
    "admin",
    "Administrator dashboard",
    "Manage demo catalogue and admission records."
  ]
};
function resolveRoute(path, data) {
  const p = path.replace(/\/+$/, "") || "/", parts = p.split("/").filter(Boolean).map(decoded), [a, b, d, e] = parts;
  const make = (kind, title, description, extra = {}) => ({
    kind,
    title,
    description,
    path: p,
    status: 200,
    ...extra
  });
  if (staticPages[p]) {
    let [kind, title, description] = staticPages[p];
    return make(
      kind,
      title,
      description,
      kind === "portal" ? { tab: "dashboard", private: true } : kind === "admin" ? { tab: "overview", private: true } : ["login", "register", "forgot"].includes(kind) ? { private: true } : {}
    );
  }
  if (a === "college-search-by-location" && parts.length === 2) {
    const city = findCity(data, b);
    if (city)
      return make("city", "Colleges in " + city.name, city.description, {
        city
      });
  }
  if (a === "college" && parts.length === 2) {
    const city = findCity(data, b), course = findCourse(data, b), category = findCategory(data, b);
    if (city)
      return make("city", "Colleges in " + city.name, city.description, {
        city
      });
    if (course)
      return make(
        "listing",
        "Colleges offering " + course.name,
        course.description,
        { preset: { course: course.id } }
      );
    if (category)
      return make(
        "listing",
        "Top " + category.name + " colleges",
        category.description,
        { preset: { category: category.id } }
      );
  }
  if (["college-info", "college-details", "colleges"].includes(a) && parts.length >= 2 && parts.length <= 3) {
    let college = data.colleges.find((x) => x.id === slug(b));
    if (college && (!d || [
      "overview",
      "courses",
      "gallery",
      "reviews",
      "faqs",
      "admission",
      "brochure",
      "placements"
    ].includes(d)))
      return make(
        "college",
        college.name + (d ? " — " + d : ""),
        college.description,
        { college, tab: d || "overview" }
      );
  }
  if (a === "course" && parts.length === 2) {
    const category = findCategory(data, b);
    if (category)
      return make(
        "category",
        category.name + " courses",
        category.description,
        { category }
      );
    const course = findCourse(data, b);
    if (course)
      return make("course", course.name, course.description, { course });
  }
  if (a === "course" && parts.length === 3 || a === "courses" && parts.length === 2) {
    let course = findCourse(data, a === "course" ? d : b);
    if (course && (a === "courses" || findCategory(data, b)?.id === course.category))
      return make(
        "course",
        course.name + " — " + course.stream,
        course.description,
        { course }
      );
  }
  if (["exam", "exams"].includes(a) && parts.length === 2) {
    const exam = data.exams.find((x) => x.id === slug(b));
    if (exam)
      return make("exam", exam.name + " — exam guide", exam.description, {
        exam
      });
  }
  if (["scholarship", "scholarships"].includes(a) && parts.length >= 2 && parts.length <= 3) {
    let scholarship = data.scholarships.find((x) => x.id === slug(b));
    if (scholarship && (!d || d === "apply"))
      return make(
        d ? "scholarship-apply" : "scholarship",
        scholarship.name,
        scholarship.description,
        { scholarship }
      );
  }
  if (["blog", "blogs"].includes(a) && parts.length === 2) {
    let article = data.articles.find((x) => x.id === slug(b));
    if (article)
      return make("article", article.title, article.intro, { article });
  }
  if (a === "videos" && parts.length === 2) {
    let video = data.videos.find((x) => x.id === slug(b));
    if (video) return make("video", video.title, video.description, { video });
  }
  if (a === "learning" && parts.length >= 2 && parts.length <= 4) {
    let learning = data.learning.find((x) => x.id === slug(b));
    if (learning && (!d || d === "lesson" && Number.isInteger(Number(e)) && Number(e) >= 0 && Number(e) < learning.lessons.length))
      return make(
        d ? "lesson" : "learning-detail",
        learning.name,
        learning.description,
        { learning, lesson: d ? Number(e) : null }
      );
  }
  if (["admission", "direct-admission"].includes(a) && parts.length === 2) {
    let college = data.colleges.find((x) => x.id === slug(b));
    if (college)
      return make(
        "apply",
        a === "admission" ? "Admission enquiry" : "Direct admission",
        college.description,
        { college }
      );
  }
  if (a === "caf-details" && parts.length === 2)
    return make(
      "lookup",
      "Application " + b,
      "Track a local demo application.",
      { reference: b, private: true }
    );
  if (a === "user-dashboard" && parts.length === 2 && portalPages.some((x) => x[0] === b))
    return make(
      "portal",
      portalPages.find((x) => x[0] === b)[1],
      "Manage your demo student account.",
      { tab: b, private: true }
    );
  if (a === "admin" && parts.length >= 2 && parts.length <= 3 && adminPages.some((x) => x[0] === b) && (!d || ["colleges", "courses"].includes(b)))
    return make(
      "admin",
      adminPages.find((x) => x[0] === b)[1],
      "Manage local demo records.",
      { tab: b, edit: d, private: true }
    );
  return {
    kind: "not-found",
    title: "Page not found",
    description: "The requested page does not exist.",
    path: p,
    status: 404,
    private: true
  };
}
function allPublicPaths(data) {
  return [
    .../* @__PURE__ */ new Set([
      ...Object.entries(staticPages).filter(
        ([p, [type]]) => !["admin", "portal", "login", "register", "forgot"].includes(type)
      ).map(([p]) => p),
      ...data.cities.map((x) => "/college-search-by-location/" + x.id),
      ...data.categories.flatMap((x) => [
        "/course/" + x.id,
        "/college/" + x.id
      ]),
      ...data.courses.flatMap((x) => [
        "/courses/" + x.id,
        "/college/" + x.id,
        "/course/" + x.category + "/" + x.id
      ]),
      ...data.colleges.flatMap((x) => [
        "/college-info/" + x.id,
        "/admission/" + x.id,
        "/direct-admission/" + x.id,
        ...[
          "courses",
          "gallery",
          "reviews",
          "faqs",
          "admission",
          "brochure",
          "placements"
        ].map((t) => "/college-info/" + x.id + "/" + t)
      ]),
      ...data.exams.map((x) => "/exam/" + x.id),
      ...data.scholarships.flatMap((x) => [
        "/scholarship/" + x.id,
        "/scholarship/" + x.id + "/apply"
      ]),
      ...data.articles.map((x) => "/blogs/" + x.id),
      ...data.videos.map((x) => "/videos/" + x.id),
      ...data.learning.flatMap((x) => [
        "/learning/" + x.id,
        ...x.lessons.map((_, i) => "/learning/" + x.id + "/lesson/" + i)
      ])
    ])
  ];
}
const Btn = ({ to, children, variant = "", ...props }) => to ? /* @__PURE__ */ jsx(Link, { className: "btn " + variant, to, ...props, children }) : /* @__PURE__ */ jsx("button", { className: "btn " + variant, ...props, children });
function Breadcrumb({ items = [] }) {
  return /* @__PURE__ */ jsxs("nav", { className: "breadcrumb", "aria-label": "Breadcrumb", children: [
    /* @__PURE__ */ jsx(Link, { to: "/", children: "Home" }),
    items.map(([label, to], i) => /* @__PURE__ */ jsxs(React.Fragment, { children: [
      /* @__PURE__ */ jsx("span", { children: "/" }),
      to ? /* @__PURE__ */ jsx(Link, { to, children: label }) : /* @__PURE__ */ jsx("span", { children: label })
    ] }, i))
  ] });
}
function Intro({ tag, title, description, crumbs, children }) {
  return /* @__PURE__ */ jsx("section", { className: "page-intro", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
    /* @__PURE__ */ jsx(Breadcrumb, { items: crumbs || [[title]] }),
    tag && /* @__PURE__ */ jsx("span", { className: "eyebrow", children: tag }),
    /* @__PURE__ */ jsx("h1", { children: title }),
    /* @__PURE__ */ jsx("p", { children: description }),
    children && /* @__PURE__ */ jsx("div", { className: "intro-actions", children })
  ] }) });
}
function SectionTitle({ tag, title, description, action }) {
  return /* @__PURE__ */ jsxs("div", { className: "section-head", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      tag && /* @__PURE__ */ jsx("span", { className: "eyebrow", children: tag }),
      /* @__PURE__ */ jsx("h2", { children: title }),
      description && /* @__PURE__ */ jsx("p", { children: description })
    ] }),
    action
  ] });
}
function Empty({
  title = "No results found",
  description = "Try changing the filters or exploring more options.",
  to = "/colleges"
}) {
  return /* @__PURE__ */ jsxs("div", { className: "empty", children: [
    /* @__PURE__ */ jsx("span", { children: "⌕" }),
    /* @__PURE__ */ jsx("h2", { children: title }),
    /* @__PURE__ */ jsx("p", { children: description }),
    /* @__PURE__ */ jsx(Btn, { to, variant: "secondary", children: "Explore options →" })
  ] });
}
function CollegeCard({ college: c }) {
  const { catalog, user, saved, save, compared, compare, notify } = useData();
  const navigate = useNavigate();
  const fee = Math.min(...c.courses.map((x) => x.fee));
  const isSaved = saved.includes(c.id), isCompared = compared.includes(c.id);
  return /* @__PURE__ */ jsxs("article", { className: "college-card", children: [
    /* @__PURE__ */ jsxs("div", { className: "college-banner", style: { "--college-color": c.color }, children: [
      /* @__PURE__ */ jsx("div", { className: "college-symbol", children: c.name.split(" ").slice(0, 2).map((x) => x[0]).join("") }),
      /* @__PURE__ */ jsxs("span", { className: "college-type", children: [
        c.type === "government" ? "Government" : "Private",
        " · ",
        c.mode
      ] }),
      /* @__PURE__ */ jsx(
        "button",
        {
          className: "save-icon " + (isSaved ? "saved" : ""),
          "aria-label": (isSaved ? "Remove " : "Save ") + c.name,
          "aria-pressed": isSaved,
          onClick: async () => {
            if (!user) {
              notify("Sign in to save colleges.");
              navigate("/login");
              return;
            }
            try {
              await save(c.id);
            } catch {
            }
          },
          children: isSaved ? "♥" : "♡"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "college-body", children: [
      /* @__PURE__ */ jsxs("span", { className: "card-location", children: [
        "⌖ ",
        c.city,
        ", ",
        c.state
      ] }),
      /* @__PURE__ */ jsx("h3", { children: /* @__PURE__ */ jsx(Link, { to: "/college-info/" + c.id, children: c.name }) }),
      /* @__PURE__ */ jsxs("div", { className: "rating", children: [
        "★ ",
        c.rating.toFixed(1),
        " ",
        /* @__PURE__ */ jsx("span", { className: "muted", children: "· Sample rating" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "chips", children: [
        c.courses.slice(0, 3).map((x) => /* @__PURE__ */ jsx("span", { children: catalog.courses.find((z) => z.id === x.id)?.name || x.id }, x.id)),
        c.courses.length > 3 && /* @__PURE__ */ jsxs("span", { children: [
          "+",
          c.courses.length - 3
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "fee", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { children: "Annual fee from" }),
          /* @__PURE__ */ jsx("strong", { children: money(fee) })
        ] }),
        /* @__PURE__ */ jsxs("label", { className: "compare-check", children: [
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "checkbox",
              checked: isCompared,
              onChange: () => {
                if (!isCompared && compared.length >= 3) {
                  notify("Compare up to three colleges.");
                  return;
                }
                compare(c.id);
              }
            }
          ),
          " ",
          "Compare"
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "card-actions", children: [
        /* @__PURE__ */ jsx(Btn, { to: "/college-info/" + c.id, variant: "secondary", children: "View profile" }),
        /* @__PURE__ */ jsx(Btn, { to: "/admission/" + c.id, children: "Apply now →" })
      ] })
    ] })
  ] });
}
function CollegeGrid({ rows }) {
  return rows.length ? /* @__PURE__ */ jsx("div", { className: "college-grid", children: rows.map((c) => /* @__PURE__ */ jsx(CollegeCard, { college: c }, c.id)) }) : /* @__PURE__ */ jsx(Empty, {});
}
const categoryIcons = [
  "✚",
  "⚙",
  "▤",
  "⌘",
  "§",
  "↗",
  "✧",
  "✳",
  "▧",
  "⌂",
  "⚗",
  "❋",
  "♨",
  "◉",
  "✎",
  "✚",
  "✈",
  "♻",
  "▣",
  "◈",
  "✚",
  "⌖",
  "◉",
  "+"
];
function CategoryCard({ category: c, index = 0 }) {
  const { catalog } = useData();
  return /* @__PURE__ */ jsxs(Link, { className: "category-card", to: "/course/" + c.id, children: [
    /* @__PURE__ */ jsx("span", { className: "category-icon tint-" + index % 5, children: categoryIcons[index % categoryIcons.length] }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h3", { children: c.name }),
      /* @__PURE__ */ jsxs("p", { children: [
        catalog.courses.filter((x) => x.category === c.id).length,
        " programmes"
      ] })
    ] }),
    /* @__PURE__ */ jsx("span", { className: "arrow", children: "↗" })
  ] });
}
function CourseCard({ course: c }) {
  return /* @__PURE__ */ jsxs("article", { className: "panel course-card", children: [
    /* @__PURE__ */ jsxs("div", { className: "chips", children: [
      /* @__PURE__ */ jsx("span", { children: c.level }),
      /* @__PURE__ */ jsxs("span", { children: [
        c.duration,
        " years"
      ] })
    ] }),
    /* @__PURE__ */ jsx("h3", { children: c.name }),
    /* @__PURE__ */ jsx("p", { className: "muted", children: c.stream }),
    /* @__PURE__ */ jsx("p", { children: c.description }),
    /* @__PURE__ */ jsxs("div", { className: "card-actions", children: [
      /* @__PURE__ */ jsx(Btn, { to: "/courses/" + c.id, variant: "secondary", children: "Course guide" }),
      /* @__PURE__ */ jsx(Btn, { to: "/college/" + c.id, children: "Find colleges →" })
    ] })
  ] });
}
function ArticleCard({ article: a, index = 0 }) {
  return /* @__PURE__ */ jsxs("article", { className: "article-card", children: [
    /* @__PURE__ */ jsxs("div", { className: "article-art tint-" + index % 5, children: [
      /* @__PURE__ */ jsx("span", { className: "article-icon", children: "✳" }),
      /* @__PURE__ */ jsx("span", { children: a.category })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "article-body", children: [
      /* @__PURE__ */ jsx("span", { className: "eyebrow", children: a.read }),
      /* @__PURE__ */ jsx("h3", { children: /* @__PURE__ */ jsx(Link, { to: "/blogs/" + a.id, children: a.title }) }),
      /* @__PURE__ */ jsx("p", { children: a.intro }),
      /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/blogs/" + a.id, children: "Read article →" })
    ] })
  ] });
}
function FAQ({ items }) {
  return /* @__PURE__ */ jsx("div", { className: "faq-list", children: items.map(([q, a]) => /* @__PURE__ */ jsxs("details", { children: [
    /* @__PURE__ */ jsx("summary", { children: q }),
    /* @__PURE__ */ jsx("p", { children: a })
  ] }, q)) });
}
function useForm() {
  const [busy, setBusy] = useState(false), [message, setMessage] = useState(""), [error, setError] = useState(false);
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
function FormMessage({ state }) {
  return state.message ? /* @__PURE__ */ jsx(
    "div",
    {
      className: "form-message " + (state.error ? "error" : ""),
      role: "status",
      children: state.message
    }
  ) : null;
}
function ContactFields({ user, phone = true }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("div", { className: "form-row", children: [
      /* @__PURE__ */ jsxs("label", { children: [
        "Full name",
        /* @__PURE__ */ jsx(
          "input",
          {
            name: "name",
            defaultValue: user?.name || "",
            placeholder: "Test name",
            required: true,
            minLength: "2",
            maxLength: "100"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        "Email",
        /* @__PURE__ */ jsx(
          "input",
          {
            name: "email",
            type: "email",
            defaultValue: user?.email || "",
            placeholder: "you@example.test",
            required: true
          }
        )
      ] })
    ] }),
    phone && /* @__PURE__ */ jsxs("label", { children: [
      "Mobile number",
      /* @__PURE__ */ jsx(
        "input",
        {
          name: "phone",
          type: "tel",
          defaultValue: user?.phone || "",
          required: true,
          placeholder: "Test phone number"
        }
      )
    ] })
  ] });
}
function Consent() {
  return /* @__PURE__ */ jsxs("label", { className: "check-line", children: [
    /* @__PURE__ */ jsx("input", { type: "checkbox", name: "consent", required: true }),
    " I understand this is a fictional demo and no real data, payment or college admission will be sent."
  ] });
}
function Home() {
  const { catalog: c } = useData(), navigate = useNavigate(), [q, setQ] = useState(""), [city, setCity] = useState("");
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "hero", children: /* @__PURE__ */ jsxs("div", { className: "wrap hero-grid", children: [
      /* @__PURE__ */ jsxs("div", { className: "hero-copy", children: [
        /* @__PURE__ */ jsxs("span", { className: "eyebrow hero-eyebrow", children: [
          /* @__PURE__ */ jsx("span", { children: "✦" }),
          " YOUR EDUCATION, YOUR WAY"
        ] }),
        /* @__PURE__ */ jsxs("h1", { children: [
          "Find the right college.",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("em", { children: "Build your future." })
        ] }),
        /* @__PURE__ */ jsx("p", { children: "Discover programmes, compare colleges and navigate admissions with a little more clarity." }),
        /* @__PURE__ */ jsxs(
          "form",
          {
            className: "hero-search",
            onSubmit: (e) => {
              e.preventDefault();
              navigate("/colleges?" + new URLSearchParams({ q, city }));
            },
            children: [
              /* @__PURE__ */ jsxs("label", { className: "search-input", children: [
                /* @__PURE__ */ jsx("span", { children: "⌕" }),
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    "aria-label": "Search colleges and courses",
                    value: q,
                    onChange: (e) => setQ(e.target.value),
                    placeholder: "College, course or keyword"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  "aria-label": "Location",
                  value: city,
                  onChange: (e) => setCity(e.target.value),
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "", children: "All cities" }),
                    c.cities.map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id))
                  ]
                }
              ),
              /* @__PURE__ */ jsx("button", { className: "btn", children: "Search →" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "hero-links", children: [
          /* @__PURE__ */ jsx("span", { children: "Popular:" }),
          ["btech", "mba", "bca", "bba"].map((id) => /* @__PURE__ */ jsx(Link, { to: "/college/" + id, children: c.courses.find((x) => x.id === id)?.name }, id))
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hero-trust", children: [
          /* @__PURE__ */ jsx("span", { children: "✓ Explore for free" }),
          /* @__PURE__ */ jsx("span", { children: "✓ Compare side by side" }),
          /* @__PURE__ */ jsx("span", { children: "✓ Get guidance" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "hero-visual", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            className: "hero-image",
            src: "/assets/hero.webp",
            alt: "Students enjoying an open campus"
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "hero-float", children: [
          /* @__PURE__ */ jsx("span", { className: "hero-float-icon", children: "↗" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Make informed choices" }),
            /* @__PURE__ */ jsx("p", { children: "One step closer to your goals." })
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "wrap home-stats", children: [
      [c.colleges.length, "Sample colleges"],
      [c.courses.length, "Degree programmes"],
      [c.cities.length, "Cities to explore"],
      [c.categories.length, "Study areas"]
    ].map(([n, t]) => /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("strong", { children: n }),
      /* @__PURE__ */ jsx("span", { children: t })
    ] }, t)) }),
    /* @__PURE__ */ jsxs("section", { className: "section wrap", children: [
      /* @__PURE__ */ jsx(
        SectionTitle,
        {
          tag: "Discover your interests",
          title: "What would you like to study?",
          description: "Explore degree pathways by subject.",
          action: /* @__PURE__ */ jsx(Btn, { to: "/course", variant: "secondary", children: "All courses →" })
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "category-grid", children: c.categories.slice(0, 12).map((x, i) => /* @__PURE__ */ jsx(CategoryCard, { category: x, index: i }, x.id)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "section section-tint", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx(
        SectionTitle,
        {
          tag: "Find your fit",
          title: "Explore featured institutions",
          description: "Illustrative college profiles to help you discover the tools.",
          action: /* @__PURE__ */ jsx(Btn, { to: "/colleges", variant: "secondary", children: "View all colleges →" })
        }
      ),
      /* @__PURE__ */ jsx(
        CollegeGrid,
        {
          rows: c.colleges.filter((x) => x.featured).slice(0, 6)
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "section wrap", children: [
      /* @__PURE__ */ jsx(
        SectionTitle,
        {
          tag: "Find colleges near you",
          title: "Choose your study destination",
          action: /* @__PURE__ */ jsx(Btn, { to: "/cities", variant: "secondary", children: "All cities →" })
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "city-grid", children: c.cities.slice(0, 12).map((x, i) => /* @__PURE__ */ jsxs(
        Link,
        {
          className: "city-card",
          to: "/college-search-by-location/" + x.id,
          children: [
            /* @__PURE__ */ jsx("span", { className: "city-icon tint-" + i % 5, children: "⌖" }),
            /* @__PURE__ */ jsx("h3", { children: x.name }),
            /* @__PURE__ */ jsxs("p", { children: [
              c.colleges.filter((y) => y.city === x.name).length,
              " sample colleges"
            ] }),
            /* @__PURE__ */ jsx("span", { className: "text-link", children: "Explore →" })
          ]
        },
        x.id
      )) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "wrap section advisor-banner", children: [
      /* @__PURE__ */ jsxs("div", { className: "advisor-copy", children: [
        /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "A smarter start" }),
        /* @__PURE__ */ jsx("h2", { children: "Not sure where to begin?" }),
        /* @__PURE__ */ jsx("p", { children: "Tell us what you want to study, your preferences and budget. Our guided advisor will show matching options." }),
        /* @__PURE__ */ jsx(Btn, { to: "/ai", children: "Try the smart advisor →" })
      ] }),
      /* @__PURE__ */ jsx(
        "img",
        {
          src: "/assets/campus.webp",
          alt: "Modern university campus",
          loading: "lazy"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "section wrap", children: [
      /* @__PURE__ */ jsx(
        SectionTitle,
        {
          title: "Your next steps",
          description: "Tools for every stage of the education journey."
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "feature-grid", children: [
        [
          "/common-application-form",
          "One application, multiple options",
          "Choose up to five sample colleges in one form.",
          "▤"
        ],
        [
          "/compare",
          "Compare with confidence",
          "See programmes, fees and study modes together.",
          "⇄"
        ],
        [
          "/scholarship",
          "Explore funding options",
          "Discover illustrative scholarship opportunities.",
          "✦"
        ],
        [
          "/online-courses",
          "Study on your terms",
          "Explore online programmes and free learning.",
          "⌘"
        ]
      ].map(([to, t, p, i]) => /* @__PURE__ */ jsxs(Link, { className: "panel feature-card", to, children: [
        /* @__PURE__ */ jsx("span", { className: "category-icon tint-1", children: i }),
        /* @__PURE__ */ jsx("h3", { children: t }),
        /* @__PURE__ */ jsx("p", { children: p }),
        /* @__PURE__ */ jsx("span", { className: "text-link", children: "Explore →" })
      ] }, to)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "section section-tint", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx(
        SectionTitle,
        {
          title: "Guidance for your journey",
          description: "Practical tips for planning your education.",
          action: /* @__PURE__ */ jsx(Btn, { to: "/blogs", variant: "secondary", children: "All articles →" })
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "article-grid", children: c.articles.slice(0, 3).map((a, i) => /* @__PURE__ */ jsx(ArticleCard, { article: a, index: i }, a.id)) })
    ] }) })
  ] });
}
function Directory() {
  const { catalog: c } = useData();
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      Intro,
      {
        title: "Explore colleges",
        description: "Find your ideal institution by programme, city or subject. All data is fictional.",
        children: [
          /* @__PURE__ */ jsx(Btn, { to: "/colleges", children: "Browse all colleges →" }),
          /* @__PURE__ */ jsx(Btn, { to: "/compare", variant: "secondary", children: "Compare colleges" })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsx(SectionTitle, { title: "Explore by subject" }),
      /* @__PURE__ */ jsx("div", { className: "category-grid", children: c.categories.map((x, i) => /* @__PURE__ */ jsxs(Link, { className: "category-card", to: "/college/" + x.id, children: [
        /* @__PURE__ */ jsx("span", { className: "category-icon tint-" + i % 5, children: "⌘" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: x.name }),
          /* @__PURE__ */ jsx("p", { children: "Find colleges" })
        ] }),
        /* @__PURE__ */ jsx("span", { children: "↗" })
      ] }, x.id)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "section section-tint", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx(SectionTitle, { title: "Popular programmes" }),
      /* @__PURE__ */ jsx("div", { className: "tag-grid", children: c.courses.map((x) => /* @__PURE__ */ jsxs(Link, { to: "/college/" + x.id, children: [
        x.name,
        " →"
      ] }, x.id)) })
    ] }) }),
    /* @__PURE__ */ jsx(Cities, { inline: true }),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsx(SectionTitle, { title: "Featured colleges" }),
      /* @__PURE__ */ jsx(CollegeGrid, { rows: c.colleges.filter((x) => x.featured) })
    ] })
  ] });
}
function Cities({ inline = false }) {
  const { catalog: c } = useData();
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    !inline && /* @__PURE__ */ jsx(
      Intro,
      {
        title: "Explore colleges by location",
        description: "Browse all study destinations in the demo catalogue."
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "section wrap", children: [
      /* @__PURE__ */ jsx(SectionTitle, { title: "Cities across India" }),
      /* @__PURE__ */ jsx("div", { className: "city-grid", children: c.cities.map((x, i) => /* @__PURE__ */ jsxs(
        Link,
        {
          className: "city-card",
          to: "/college-search-by-location/" + x.id,
          children: [
            /* @__PURE__ */ jsx("span", { className: "city-icon tint-" + i % 5, children: "⌖" }),
            /* @__PURE__ */ jsx("h3", { children: x.name }),
            /* @__PURE__ */ jsxs("p", { children: [
              x.state,
              " · ",
              c.colleges.filter((y) => y.city === x.name).length,
              " ",
              "colleges"
            ] }),
            /* @__PURE__ */ jsx("span", { className: "text-link", children: "Explore →" })
          ]
        },
        x.id
      )) })
    ] })
  ] });
}
const filters = [
  ["q", "Search", "search"],
  ["city", "Location"],
  ["category", "Subject"],
  ["course", "Programme"],
  ["type", "Institution type"],
  ["mode", "Study mode"],
  ["level", "Degree level"],
  ["duration", "Duration"],
  ["max", "Maximum annual fee"],
  ["sort", "Sort by"]
];
function Listing({ route }) {
  const { catalog: c, compared } = useData();
  const [params, setParams] = useSearchParams(), [limit, setLimit] = useState(12);
  let p = {
    ...Object.fromEntries(params),
    ...route.preset,
    ...route.city ? { city: route.city.id } : {}
  };
  const options = {
    city: c.cities.map((x) => [x.id, x.name]),
    category: c.categories.map((x) => [x.id, x.name]),
    course: c.courses.filter((x) => !p.category || x.category === p.category).map((x) => [x.id, x.name]),
    type: [
      ["private", "Private"],
      ["government", "Government"]
    ],
    mode: [
      ["Regular", "Regular"],
      ["Online", "Online"]
    ],
    level: [
      ["UG", "Undergraduate"],
      ["PG", "Postgraduate"],
      ["Diploma", "Diploma"],
      ["Doctorate", "Doctorate"]
    ],
    duration: [
      ["1", "1 year"],
      ["2", "2 years"],
      ["3", "3 years"],
      ["4", "4 years"],
      ["5", "5 years"]
    ],
    max: [
      ["50000", "₹50,000"],
      ["100000", "₹1 lakh"],
      ["200000", "₹2 lakh"],
      ["500000", "₹5 lakh"],
      ["1000000", "₹10 lakh"]
    ],
    sort: [
      ["rating", "Highest sample rating"],
      ["fee-asc", "Fee: low to high"],
      ["fee-desc", "Fee: high to low"],
      ["name", "Name A–Z"]
    ]
  };
  function update(k, v) {
    const next = new URLSearchParams(params);
    v ? next.set(k, v) : next.delete(k);
    if (k === "category") next.delete("course");
    setLimit(12);
    setParams(next, { replace: true });
  }
  let rows = c.colleges.filter((x) => {
    const city = c.cities.find((z) => z.name === x.city);
    const courses = x.courses.map((y) => ({
      ...y,
      details: c.courses.find((z) => z.id === y.id)
    }));
    const query = (p.q || "").toLowerCase().trim();
    return (!p.city || p.city === city?.id) && (!p.type || p.type === x.type) && (!p.mode || p.mode === x.mode) && (!query || [
      x.name,
      x.city,
      x.state,
      ...courses.flatMap((z) => [z.details?.name, z.details?.stream])
    ].join(" ").toLowerCase().includes(query)) && courses.some(
      (y) => (!p.course || y.id === p.course) && (!p.category || y.details?.category === p.category) && (!p.level || y.details?.level === p.level) && (!p.duration || y.details?.duration === Number(p.duration)) && (!p.max || y.fee <= Number(p.max))
    );
  });
  const low = (x) => Math.min(...x.courses.map((y) => y.fee));
  rows.sort(
    (a, b) => p.sort === "fee-asc" ? low(a) - low(b) : p.sort === "fee-desc" ? low(b) - low(a) : p.sort === "name" ? a.name.localeCompare(b.name) : b.rating - a.rating
  );
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      Intro,
      {
        title: route.title,
        description: route.description,
        crumbs: [["Colleges", "/college"], [route.title]],
        children: [
          route.city && /* @__PURE__ */ jsx(Btn, { to: "/cities", variant: "secondary", children: "Change location" }),
          /* @__PURE__ */ jsxs(Btn, { to: "/compare", variant: "secondary", children: [
            "Compare (",
            compared.length,
            ")"
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap discovery-layout section", children: [
      /* @__PURE__ */ jsxs("aside", { className: "filter-panel panel", children: [
        /* @__PURE__ */ jsxs("div", { className: "filter-heading", children: [
          /* @__PURE__ */ jsx("h2", { children: "Filters" }),
          /* @__PURE__ */ jsx(
            "button",
            {
              className: "text-link",
              onClick: () => {
                setParams({});
                setLimit(12);
              },
              children: "Reset"
            }
          )
        ] }),
        filters.map(([k, label, type]) => /* @__PURE__ */ jsxs("label", { children: [
          label,
          type ? /* @__PURE__ */ jsx(
            "input",
            {
              type: "search",
              value: p[k] || "",
              placeholder: "College or course",
              onChange: (e) => update(k, e.target.value)
            }
          ) : /* @__PURE__ */ jsxs(
            "select",
            {
              value: p[k] || "",
              disabled: Boolean(
                route.preset?.[k] || route.city && k === "city"
              ),
              onChange: (e) => update(k, e.target.value),
              children: [
                /* @__PURE__ */ jsx("option", { value: "", children: k === "sort" ? "Recommended" : "All" }),
                (options[k] || []).map(([v, t]) => /* @__PURE__ */ jsx("option", { value: v, children: t }, v))
              ]
            }
          )
        ] }, k))
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "results", children: [
        /* @__PURE__ */ jsxs("div", { className: "result-heading", children: [
          /* @__PURE__ */ jsxs("h2", { children: [
            rows.length,
            " colleges found"
          ] }),
          /* @__PURE__ */ jsx("span", { children: "Illustrative catalogue" })
        ] }),
        /* @__PURE__ */ jsx(CollegeGrid, { rows: rows.slice(0, limit) }),
        rows.length > limit && /* @__PURE__ */ jsx("div", { className: "center", children: /* @__PURE__ */ jsxs(Btn, { onClick: () => setLimit(limit + 12), variant: "secondary", children: [
          "Load more (",
          rows.length - limit,
          " remaining)"
        ] }) }),
        compared.length > 0 && /* @__PURE__ */ jsxs("div", { className: "compare-bar", children: [
          /* @__PURE__ */ jsxs("span", { children: [
            compared.length,
            " selected for comparison"
          ] }),
          /* @__PURE__ */ jsx(Btn, { to: "/compare", children: "Compare now →" })
        ] })
      ] })
    ] })
  ] });
}
const tabs = [
  ["overview", "Overview"],
  ["courses", "Courses & fees"],
  ["placements", "Career support"],
  ["gallery", "Gallery"],
  ["reviews", "Reviews"],
  ["faqs", "FAQs"],
  ["admission", "Admission"],
  ["brochure", "Brochure"]
];
function CollegeProfile({ route }) {
  const { catalog, user, saved, save, compared, compare } = useData(), c = route.college, t = route.tab, base = "/college-info/" + c.id, [reviews, setReviews] = useState([]), f = useForm();
  useEffect(() => {
    if (t === "reviews")
      request("/api/reviews?college=" + encodeURIComponent(c.id)).then((r) => setReviews(r.reviews)).catch(() => {
      });
  }, [t, c.id]);
  const fees = c.courses.map((x) => x.fee), courseName = (id) => catalog.courses.find((x) => x.id === id)?.name || id;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "profile-hero", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "breadcrumb", children: [
        /* @__PURE__ */ jsx(Link, { to: "/", children: "Home" }),
        " / ",
        /* @__PURE__ */ jsx(Link, { to: "/college", children: "Colleges" }),
        " /",
        " ",
        /* @__PURE__ */ jsx(
          Link,
          {
            to: "/college-search-by-location/" + catalog.cities.find((x) => x.name === c.city)?.id,
            children: c.city
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "profile-main", children: [
        /* @__PURE__ */ jsx("div", { className: "profile-symbol", style: { background: c.color }, children: c.name.split(" ").slice(0, 2).map((x) => x[0]).join("") }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("span", { className: "eyebrow", children: [
            "Fictional institution · ",
            c.type
          ] }),
          /* @__PURE__ */ jsx("h1", { children: c.name }),
          /* @__PURE__ */ jsxs("p", { children: [
            "⌖ ",
            c.city,
            ", ",
            c.state,
            " · ★ ",
            c.rating.toFixed(1),
            " sample rating · Established ",
            c.established
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "chips", children: [
            /* @__PURE__ */ jsx("span", { children: c.mode }),
            /* @__PURE__ */ jsxs("span", { children: [
              c.courses.length,
              " programmes"
            ] }),
            /* @__PURE__ */ jsx("span", { children: "Demo catalogue" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "profile-actions", children: [
          /* @__PURE__ */ jsx(Btn, { to: "/admission/" + c.id, children: "Apply now →" }),
          /* @__PURE__ */ jsx(Btn, { to: base + "/brochure", variant: "secondary", children: "View brochure" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("nav", { className: "tab-strip", "aria-label": "College sections", children: /* @__PURE__ */ jsx("div", { className: "wrap", children: tabs.map(([id, label]) => /* @__PURE__ */ jsx(
      Link,
      {
        className: t === id ? "active" : "",
        to: base + (id === "overview" ? "" : "/" + id),
        children: label
      },
      id
    )) }) }),
    /* @__PURE__ */ jsxs("section", { className: "wrap section detail-layout", children: [
      /* @__PURE__ */ jsxs("div", { className: "detail-main", children: [
        t === "overview" && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsxs("div", { className: "panel", children: [
            /* @__PURE__ */ jsx("h2", { children: "About this institution" }),
            /* @__PURE__ */ jsx("p", { children: c.description }),
            /* @__PURE__ */ jsxs("div", { className: "stats-grid", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("strong", { children: c.established }),
                /* @__PURE__ */ jsx("span", { children: "Established" })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("strong", { children: money(Math.min(...fees)) }),
                /* @__PURE__ */ jsx("span", { children: "Annual fee from" })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("strong", { children: c.courses.length }),
                /* @__PURE__ */ jsx("span", { children: "Programmes" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "panel", children: [
            /* @__PURE__ */ jsx("h2", { children: "Study programmes" }),
            /* @__PURE__ */ jsx("div", { className: "tag-grid", children: c.courses.map((x) => /* @__PURE__ */ jsxs(Link, { to: "/courses/" + x.id, children: [
              courseName(x.id),
              " →"
            ] }, x.id)) }),
            /* @__PURE__ */ jsx(Btn, { to: base + "/courses", variant: "secondary", children: "View courses & fees" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "panel", children: [
            /* @__PURE__ */ jsx("h2", { children: "Campus facilities" }),
            /* @__PURE__ */ jsx("div", { className: "tag-grid", children: c.facilities.map((x) => /* @__PURE__ */ jsxs("span", { children: [
              "✓ ",
              x
            ] }, x)) }),
            /* @__PURE__ */ jsx(
              "img",
              {
                className: "detail-image",
                src: "/assets/campus.webp",
                alt: "Illustrative campus photograph"
              }
            )
          ] })
        ] }),
        t === "courses" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Courses and annual fee estimates" }),
          /* @__PURE__ */ jsx("p", { children: "All amounts and seats are illustrative, not official college data." }),
          /* @__PURE__ */ jsx("div", { className: "table-wrap", children: /* @__PURE__ */ jsxs("table", { children: [
            /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { children: "Programme" }),
              /* @__PURE__ */ jsx("th", { children: "Annual fee" }),
              /* @__PURE__ */ jsx("th", { children: "Seats" }),
              /* @__PURE__ */ jsx("th", { children: "Admission" })
            ] }) }),
            /* @__PURE__ */ jsx("tbody", { children: c.courses.map((x) => /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/courses/" + x.id, children: courseName(x.id) }) }),
              /* @__PURE__ */ jsx("td", { children: money(x.fee) }),
              /* @__PURE__ */ jsx("td", { children: x.seats }),
              /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(Link, { to: "/admission/" + c.id + "?course=" + x.id, children: "Apply →" }) })
            ] }, x.id)) })
          ] }) })
        ] }),
        t === "placements" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Career development" }),
          /* @__PURE__ */ jsx("p", { children: "Use these questions to assess real placement support. No salaries, job offers or employers are represented by this demo." }),
          /* @__PURE__ */ jsx(
            FAQ,
            {
              items: [
                "Internships and projects",
                "Career counselling",
                "Alumni support",
                "Recruitment transparency"
              ].map((x) => [
                x,
                "Ask the actual institution for current, verifiable details and student outcomes before making a decision."
              ])
            }
          )
        ] }),
        t === "gallery" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Campus gallery" }),
          /* @__PURE__ */ jsx("p", { children: "Generated illustrative images, not photographs of this fictional institution." }),
          /* @__PURE__ */ jsx("div", { className: "gallery-grid", children: c.gallery.map((x, i) => /* @__PURE__ */ jsx("a", { href: x, target: "_blank", rel: "noreferrer", children: /* @__PURE__ */ jsx("img", { src: x, alt: "Illustrative campus image " + (i + 1) }) }, x)) })
        ] }),
        t === "reviews" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Student reviews" }),
          /* @__PURE__ */ jsx("p", { children: "Only reviews submitted to this local demo appear below." }),
          reviews.length ? reviews.map((r, i) => /* @__PURE__ */ jsxs("article", { className: "review", children: [
            /* @__PURE__ */ jsx("strong", { children: r.name }),
            /* @__PURE__ */ jsx("span", { className: "rating", children: "★".repeat(r.rating) }),
            /* @__PURE__ */ jsx("p", { children: r.comment }),
            /* @__PURE__ */ jsx("small", { children: date(r.created) })
          ] }, i)) : /* @__PURE__ */ jsx("p", { className: "notice", children: "No demo reviews yet." }),
          user ? /* @__PURE__ */ jsxs(
            "form",
            {
              onSubmit: async (e) => {
                e.preventDefault();
                const form = e.target, r = await f.submit("/api/reviews", {
                  ...fields(form),
                  college: c.id
                });
                if (r) {
                  form.reset();
                  request("/api/reviews?college=" + c.id).then(
                    (r2) => setReviews(r2.reviews)
                  );
                }
              },
              children: [
                /* @__PURE__ */ jsx("h3", { children: "Write a demo review" }),
                /* @__PURE__ */ jsxs("label", { children: [
                  "Rating",
                  /* @__PURE__ */ jsx("select", { name: "rating", required: true, children: [5, 4, 3, 2, 1].map((x) => /* @__PURE__ */ jsx("option", { children: x }, x)) })
                ] }),
                /* @__PURE__ */ jsxs("label", { children: [
                  "Review",
                  /* @__PURE__ */ jsx(
                    "textarea",
                    {
                      required: true,
                      minLength: "10",
                      maxLength: "500",
                      name: "comment"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx(Btn, { disabled: f.busy, children: "Submit review" }),
                /* @__PURE__ */ jsx(FormMessage, { state: f })
              ]
            }
          ) : /* @__PURE__ */ jsx(Btn, { to: "/login", children: "Sign in to review" })
        ] }),
        t === "faqs" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Frequently asked questions" }),
          /* @__PURE__ */ jsx(
            FAQ,
            {
              items: [
                [
                  "How do I apply?",
                  "Use the admission enquiry or common application form to create a local demo record."
                ],
                [
                  "Are the fees official?",
                  "No. All fees and institution details are illustrative."
                ],
                [
                  "Can I compare this college?",
                  "Select Compare on the profile or listing, then open the comparison page."
                ],
                [
                  "Is admission guaranteed?",
                  "No. No real college application is sent."
                ]
              ]
            }
          )
        ] }),
        t === "admission" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Admission process" }),
          /* @__PURE__ */ jsxs("ol", { className: "steps", children: [
            /* @__PURE__ */ jsx("li", { children: "Review programmes and eligibility." }),
            /* @__PURE__ */ jsx("li", { children: "Select a programme and enter test details." }),
            /* @__PURE__ */ jsx("li", { children: "Submit and track your reference." })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "intro-actions", children: [
            /* @__PURE__ */ jsx(Btn, { to: "/admission/" + c.id, children: "Admission enquiry" }),
            /* @__PURE__ */ jsx(Btn, { to: "/direct-admission/" + c.id, variant: "secondary", children: "Direct admission" })
          ] })
        ] }),
        t === "brochure" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsxs("h2", { children: [
            c.name,
            " — sample brochure"
          ] }),
          /* @__PURE__ */ jsx("p", { children: c.description }),
          /* @__PURE__ */ jsx(
            "img",
            {
              className: "detail-image",
              src: "/assets/campus.webp",
              alt: "Campus illustration"
            }
          ),
          /* @__PURE__ */ jsxs("p", { children: [
            c.city,
            ", ",
            c.state,
            " · ",
            c.mode
          ] }),
          /* @__PURE__ */ jsx("ul", { children: c.courses.map((x) => /* @__PURE__ */ jsxs("li", { children: [
            courseName(x.id),
            " — ",
            money(x.fee),
            " / year"
          ] }, x.id)) }),
          /* @__PURE__ */ jsxs("div", { className: "intro-actions", children: [
            /* @__PURE__ */ jsx("a", { href: "/brochure/" + c.id, className: "btn", download: true, children: "Download brochure" }),
            /* @__PURE__ */ jsx(Btn, { variant: "secondary", onClick: () => window.print(), children: "Print / save PDF" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("aside", { children: /* @__PURE__ */ jsxs("div", { className: "panel sticky-panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Plan your next step" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Annual fee from ",
          /* @__PURE__ */ jsx("strong", { children: money(Math.min(...fees)) })
        ] }),
        /* @__PURE__ */ jsx(Btn, { to: "/admission/" + c.id, children: "Apply now →" }),
        /* @__PURE__ */ jsx(Btn, { to: "/common-application-form", variant: "secondary", children: "Common application" }),
        /* @__PURE__ */ jsx(
          Btn,
          {
            variant: "secondary",
            to: user ? void 0 : "/login",
            onClick: user ? () => save(c.id).catch(() => {
            }) : void 0,
            children: saved.includes(c.id) ? "♥ Remove from saved" : "♡ Save college"
          }
        ),
        /* @__PURE__ */ jsx(Btn, { variant: "secondary", onClick: () => compare(c.id), children: compared.includes(c.id) ? "✓ Remove from compare" : "⇄ Add to compare" }),
        /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/compare", children: "Open comparison →" }),
        /* @__PURE__ */ jsx("p", { className: "sample-note", children: "All institution information is fictional." })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsx(SectionTitle, { title: "More institutions to explore" }),
      /* @__PURE__ */ jsx(
        CollegeGrid,
        {
          rows: catalog.colleges.filter((x) => x.id !== c.id && x.city === c.city).slice(0, 3)
        }
      )
    ] })
  ] });
}
function Courses({ route }) {
  const { catalog: c } = useData();
  let cat = route.category;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: route.title,
        description: route.description,
        crumbs: cat ? [["Courses", "/course"], [cat.name]] : void 0
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      !cat && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(SectionTitle, { title: "Subject areas" }),
        /* @__PURE__ */ jsx("div", { className: "category-grid", children: c.categories.map((x, i) => /* @__PURE__ */ jsx(CategoryCard, { category: x, index: i }, x.id)) })
      ] }),
      /* @__PURE__ */ jsx(
        SectionTitle,
        {
          title: cat ? cat.name + " programmes" : "All degree programmes"
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "course-grid", children: c.courses.filter((x) => !cat || x.category === cat.id).map((x) => /* @__PURE__ */ jsx(CourseCard, { course: x }, x.id)) })
    ] })
  ] });
}
function CourseDetail({ route }) {
  const { catalog: c } = useData(), p = route.course;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: p.name,
        tag: p.stream + " · " + p.level,
        description: p.description,
        crumbs: [
          ["Courses", "/course"],
          [p.stream, "/course/" + p.category],
          [p.name]
        ],
        children: /* @__PURE__ */ jsx(Btn, { to: "/college/" + p.id, children: "Find colleges →" })
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap section detail-layout", children: [
      /* @__PURE__ */ jsxs("div", { className: "detail-main", children: [
        /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Programme overview" }),
          /* @__PURE__ */ jsxs("div", { className: "stats-grid", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("strong", { children: [
                p.duration,
                " years"
              ] }),
              /* @__PURE__ */ jsx("span", { children: "Typical duration (sample)" })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: p.level }),
              /* @__PURE__ */ jsx("span", { children: "Study level" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { children: p.description }),
          /* @__PURE__ */ jsx("h3", { children: "Eligibility" }),
          /* @__PURE__ */ jsxs("p", { children: [
            p.eligibility,
            ". Verify requirements with the actual institution."
          ] }),
          /* @__PURE__ */ jsx("h3", { children: "Entrance examinations" }),
          /* @__PURE__ */ jsx("p", { children: p.exam }),
          /* @__PURE__ */ jsx(Btn, { to: "/exam", variant: "secondary", children: "Browse exam guides" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "How to choose a programme" }),
          /* @__PURE__ */ jsx(
            FAQ,
            {
              items: [
                [
                  "What should I check?",
                  "Curriculum, recognition, eligibility, full cost and student support."
                ],
                [
                  "How can I find colleges?",
                  "Use the Find colleges link and narrow the results by city, mode or fee."
                ]
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Explore options" }),
        /* @__PURE__ */ jsx(Btn, { to: "/college/" + p.id, children: "Find colleges" }),
        /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsxs(Link, { to: "/course/" + p.category, children: [
          "More ",
          p.stream,
          " programmes →"
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsx(SectionTitle, { title: "Sample colleges offering " + p.name }),
      /* @__PURE__ */ jsx(
        CollegeGrid,
        {
          rows: c.colleges.filter((x) => x.courses.some((y) => y.id === p.id)).slice(0, 6)
        }
      )
    ] })
  ] });
}
function Compare() {
  const { catalog: c, compared, setComparison } = useData(), rows = compared.map((id) => c.colleges.find((x) => x.id === id)).filter(Boolean);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: "Compare colleges",
        description: "Select up to three sample institutions. Compare tuition, programmes and study options side by side."
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsxs("div", { className: "panel compare-select", children: [
        /* @__PURE__ */ jsx("h2", { children: "Choose your colleges" }),
        /* @__PURE__ */ jsx("div", { className: "form-row", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxs("label", { children: [
          "College ",
          i + 1,
          /* @__PURE__ */ jsxs(
            "select",
            {
              value: compared[i] || "",
              onChange: (e) => {
                let a = [...compared];
                if (e.target.value) a[i] = e.target.value;
                else a.splice(i, 1);
                setComparison(a.filter(Boolean));
              },
              children: [
                /* @__PURE__ */ jsx("option", { value: "", children: "Select a college" }),
                c.colleges.filter(
                  (x) => !compared.includes(x.id) || compared[i] === x.id
                ).map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id))
              ]
            }
          )
        ] }, i)) })
      ] }),
      rows.length ? /* @__PURE__ */ jsx("div", { className: "panel table-wrap", children: /* @__PURE__ */ jsxs("table", { className: "compare-table", children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { children: "Details" }),
          rows.map((x) => /* @__PURE__ */ jsx("th", { children: /* @__PURE__ */ jsx(Link, { to: "/college-info/" + x.id, children: x.name }) }, x.id))
        ] }) }),
        /* @__PURE__ */ jsxs("tbody", { children: [
          [
            ["Location", (x) => x.city],
            ["Type", (x) => x.type],
            ["Study mode", (x) => x.mode],
            [
              "Starting fee",
              (x) => money(Math.min(...x.courses.map((y) => y.fee)))
            ],
            ["Illustrative rating", (x) => x.rating],
            [
              "Programmes",
              (x) => x.courses.map((y) => c.courses.find((z) => z.id === y.id)?.name).join(", ")
            ],
            ["Facilities", (x) => x.facilities.join(", ")]
          ].map(([l, fn]) => /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { children: l }),
            rows.map((x) => /* @__PURE__ */ jsx("td", { children: fn(x) }, x.id))
          ] }, l)),
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { children: "Next step" }),
            rows.map((x) => /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(Btn, { to: "/admission/" + x.id, children: "Apply" }) }, x.id))
          ] })
        ] })
      ] }) }) : /* @__PURE__ */ jsx(
        Empty,
        {
          title: "Select colleges to compare",
          description: "Choose above or add colleges from search results."
        }
      )
    ] })
  ] });
}
function Exams({ route }) {
  const { catalog: c } = useData(), e = route.exam;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Intro, { title: route.title, description: route.description }),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: e ? /* @__PURE__ */ jsxs("div", { className: "detail-layout", children: [
      /* @__PURE__ */ jsxs("div", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Exam overview" }),
        /* @__PURE__ */ jsx("p", { children: e.description }),
        /* @__PURE__ */ jsx("h3", { children: "Eligibility" }),
        /* @__PURE__ */ jsx("p", { children: e.eligibility }),
        /* @__PURE__ */ jsx("h3", { children: "Exam pattern" }),
        /* @__PURE__ */ jsx("p", { children: e.pattern }),
        /* @__PURE__ */ jsx("h3", { children: "Preparation checklist" }),
        /* @__PURE__ */ jsx("ul", { children: e.preparation.map((x) => /* @__PURE__ */ jsx("li", { children: x }, x)) }),
        /* @__PURE__ */ jsx("a", { className: "btn", href: e.site, target: "_blank", rel: "noreferrer", children: "Official exam website ↗" })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Next steps" }),
        /* @__PURE__ */ jsx(Btn, { to: "/exam", variant: "secondary", children: "Browse other exams" }),
        /* @__PURE__ */ jsx("p", { children: "Check official dates and requirements before applying." })
      ] })
    ] }) : /* @__PURE__ */ jsx("div", { className: "course-grid", children: c.exams.map((x) => /* @__PURE__ */ jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ jsx("span", { className: "eyebrow", children: x.stream }),
      /* @__PURE__ */ jsx("h3", { children: x.name }),
      /* @__PURE__ */ jsx("p", { children: x.description }),
      /* @__PURE__ */ jsx(Btn, { to: "/exam/" + x.id, variant: "secondary", children: "Exam guide →" })
    ] }, x.id)) }) })
  ] });
}
function Blogs({ route }) {
  const { catalog: c } = useData(), a = route.article, [q, setQ] = useState(""), [cat, setCat] = useState("");
  const rows = c.articles.filter(
    (x) => (!cat || x.category === cat) && (x.title + " " + x.intro).toLowerCase().includes(q.toLowerCase())
  );
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: route.title,
        description: route.description,
        crumbs: a ? [["Blog", "/blogs"], [a.title]] : void 0
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: a ? /* @__PURE__ */ jsxs("div", { className: "detail-layout", children: [
      /* @__PURE__ */ jsxs("article", { className: "panel article-detail", children: [
        /* @__PURE__ */ jsxs("span", { className: "eyebrow", children: [
          a.category,
          " · ",
          a.read
        ] }),
        a.sections.map(([h, p]) => /* @__PURE__ */ jsxs("section", { children: [
          /* @__PURE__ */ jsx("h2", { children: h }),
          /* @__PURE__ */ jsx("p", { children: p })
        ] }, h)),
        /* @__PURE__ */ jsx(Btn, { to: "/blogs", variant: "secondary", children: "More articles" })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Related guides" }),
        c.articles.filter((x) => x.id !== a.id).slice(0, 4).map((x) => /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsxs(Link, { className: "text-link", to: "/blogs/" + x.id, children: [
          x.title,
          " →"
        ] }) }, x.id))
      ] })
    ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs("div", { className: "form-row toolbar", children: [
        /* @__PURE__ */ jsxs("label", { children: [
          "Search articles",
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "search",
              value: q,
              onChange: (e) => setQ(e.target.value),
              placeholder: "Search guidance"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          "Category",
          /* @__PURE__ */ jsxs("select", { value: cat, onChange: (e) => setCat(e.target.value), children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "All categories" }),
            [...new Set(c.articles.map((x) => x.category))].map((x) => /* @__PURE__ */ jsx("option", { children: x }, x))
          ] })
        ] })
      ] }),
      rows.length ? /* @__PURE__ */ jsx("div", { className: "article-grid", children: rows.map((x, i) => /* @__PURE__ */ jsx(ArticleCard, { article: x, index: i }, x.id)) }) : /* @__PURE__ */ jsx(Empty, { to: "/blogs" })
    ] }) })
  ] });
}
function Videos({ route }) {
  const { catalog: c } = useData(), v = route.video;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Intro, { title: route.title, description: route.description }),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: v ? /* @__PURE__ */ jsxs("div", { className: "detail-layout", children: [
      /* @__PURE__ */ jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ jsx(
          "video",
          {
            controls: true,
            playsInline: true,
            preload: "metadata",
            poster: "/assets/campus.webp",
            src: "/assets/videos/" + v.id + ".mp4",
            "aria-label": v.title
          }
        ),
        /* @__PURE__ */ jsx("h2", { children: "Key takeaways" }),
        /* @__PURE__ */ jsx("ol", { className: "steps", children: v.steps.map((x) => /* @__PURE__ */ jsx("li", { children: x }, x)) })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Other video guides" }),
        c.videos.filter((x) => x.id !== v.id).map((x) => /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsxs(Link, { to: "/videos/" + x.id, children: [
          x.title,
          " →"
        ] }) }, x.id))
      ] })
    ] }) : /* @__PURE__ */ jsx("div", { className: "article-grid", children: c.videos.map((x, i) => /* @__PURE__ */ jsxs("article", { className: "article-card", children: [
      /* @__PURE__ */ jsxs(
        Link,
        {
          className: "article-art tint-" + i,
          to: "/videos/" + x.id,
          children: [
            /* @__PURE__ */ jsx("span", { className: "play-symbol", children: "▶" }),
            /* @__PURE__ */ jsx("span", { children: "Video guide" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "article-body", children: [
        /* @__PURE__ */ jsx("h3", { children: x.title }),
        /* @__PURE__ */ jsx("p", { children: x.description }),
        /* @__PURE__ */ jsx(Btn, { to: "/videos/" + x.id, variant: "secondary", children: "Watch guide →" })
      ] })
    ] }, x.id)) }) })
  ] });
}
function Learning({ route }) {
  const { catalog: c, user, notify } = useData(), l = route.learning, i = route.lesson, f = useForm();
  const kind = route.path === "/dual-degree" ? "dual" : route.path === "/free-courses" ? "free" : "online";
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Intro, { title: route.title, description: route.description }),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: l ? /* @__PURE__ */ jsxs("div", { className: "detail-layout", children: [
      /* @__PURE__ */ jsxs("div", { className: "panel", children: [
        i !== null ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsxs("span", { className: "eyebrow", children: [
            "Lesson ",
            i + 1,
            " of ",
            l.lessons.length
          ] }),
          /* @__PURE__ */ jsx("h2", { children: l.lessons[i] }),
          /* @__PURE__ */ jsxs("p", { children: [
            "Explore the fundamentals of ",
            l.name.toLowerCase(),
            ".",
            " ",
            l.description,
            "."
          ] }),
          /* @__PURE__ */ jsx("h3", { children: "Practice activity" }),
          /* @__PURE__ */ jsx("p", { children: "Write down three concepts you want to investigate, look for reputable learning material, and describe how each concept applies to your goals." }),
          /* @__PURE__ */ jsxs("div", { className: "intro-actions", children: [
            user ? /* @__PURE__ */ jsx(
              Btn,
              {
                disabled: f.busy,
                onClick: () => f.submit("/api/learning", { id: l.id, lesson: i }),
                children: "Mark complete"
              }
            ) : /* @__PURE__ */ jsx(Btn, { to: "/login", children: "Sign in to save progress" }),
            i + 1 < l.lessons.length && /* @__PURE__ */ jsx(
              Btn,
              {
                to: "/learning/" + l.id + "/lesson/" + (i + 1),
                variant: "secondary",
                children: "Next lesson →"
              }
            ),
            /* @__PURE__ */ jsx(FormMessage, { state: f })
          ] })
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("h2", { children: "Learning pathway" }),
          /* @__PURE__ */ jsxs("p", { children: [
            l.description,
            " · ",
            l.duration
          ] }),
          /* @__PURE__ */ jsx("p", { children: "This is an illustrative introductory module, not an accredited course." }),
          /* @__PURE__ */ jsx(Btn, { to: "/learning/" + l.id + "/lesson/0", children: "Start learning →" })
        ] }),
        /* @__PURE__ */ jsx("h3", { children: "Lessons" }),
        /* @__PURE__ */ jsx("div", { className: "lesson-list", children: l.lessons.map((x, k) => /* @__PURE__ */ jsxs(Link, { to: "/learning/" + l.id + "/lesson/" + k, children: [
          /* @__PURE__ */ jsxs("span", { children: [
            k + 1,
            ". ",
            x
          ] }),
          " ",
          "→"
        ] }, k)) })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Your progress" }),
        /* @__PURE__ */ jsx("p", { children: "Sign in to keep track of completed demo lessons." }),
        /* @__PURE__ */ jsx(Btn, { to: "/user-dashboard/learning", variant: "secondary", children: "My learning" })
      ] })
    ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("div", { className: "tab-strip", children: /* @__PURE__ */ jsx("div", { children: [
        ["/online-courses", "Online"],
        ["/dual-degree", "Dual degree"],
        ["/free-courses", "Free courses"]
      ].map(([to, t]) => /* @__PURE__ */ jsx(
        Link,
        {
          className: route.path === to ? "active" : "",
          to,
          children: t
        },
        to
      )) }) }),
      /* @__PURE__ */ jsx("div", { className: "course-grid", children: c.learning.filter((x) => x.kind === kind).map((x) => /* @__PURE__ */ jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ jsx("span", { className: "eyebrow", children: x.kind }),
        /* @__PURE__ */ jsx("h3", { children: x.name }),
        /* @__PURE__ */ jsx("p", { children: x.description }),
        /* @__PURE__ */ jsxs("p", { className: "muted", children: [
          x.lessons.length,
          " introductory lessons"
        ] }),
        /* @__PURE__ */ jsx(Btn, { to: "/learning/" + x.id, children: "Explore pathway →" })
      ] }, x.id)) })
    ] }) })
  ] });
}
function ContactForm({ route, topic, endpoint = "/api/inquiries" }) {
  const { user } = useData(), f = useForm();
  return /* @__PURE__ */ jsxs(
    "form",
    {
      className: "panel form-panel",
      onSubmit: async (e) => {
        e.preventDefault();
        const form = e.target, r = await f.submit(endpoint, {
          ...fields(form),
          consent: true,
          topic: topic || fields(form).topic
        });
        if (r) form.reset();
      },
      children: [
        /* @__PURE__ */ jsx("h2", { children: route.kind === "report" ? "Report details" : "Send a demo request" }),
        /* @__PURE__ */ jsx(ContactFields, { user }),
        !topic && /* @__PURE__ */ jsxs("label", { children: [
          "Topic",
          /* @__PURE__ */ jsxs("select", { required: true, name: "topic", children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "Choose a topic" }),
            [
              "Admissions",
              "Course guidance",
              "College information",
              "Account support",
              "Technical issue",
              "Other"
            ].map((x) => /* @__PURE__ */ jsx("option", { children: x }, x))
          ] })
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          "Message",
          /* @__PURE__ */ jsx(
            "textarea",
            {
              name: "message",
              minLength: "10",
              maxLength: "1200",
              required: true,
              placeholder: "Tell us what you need help with."
            }
          )
        ] }),
        /* @__PURE__ */ jsx(Consent, {}),
        /* @__PURE__ */ jsx(Btn, { disabled: f.busy, children: f.busy ? "Saving…" : "Submit request →" }),
        /* @__PURE__ */ jsx(FormMessage, { state: f })
      ]
    }
  );
}
function Scholarships({ route }) {
  const { catalog: c } = useData(), s = route.scholarship;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: route.title,
        description: route.description,
        tag: "Illustrative funding options"
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: s ? /* @__PURE__ */ jsxs("div", { className: "detail-layout", children: [
      /* @__PURE__ */ jsxs("div", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: s.name }),
        /* @__PURE__ */ jsx("p", { children: s.description }),
        /* @__PURE__ */ jsx("h3", { children: "Sample award" }),
        /* @__PURE__ */ jsx("p", { children: s.amount }),
        /* @__PURE__ */ jsx("h3", { children: "Eligibility" }),
        /* @__PURE__ */ jsx("p", { children: s.eligibility }),
        /* @__PURE__ */ jsx("h3", { children: "Suggested documents" }),
        /* @__PURE__ */ jsx("ul", { children: s.documents.map((x) => /* @__PURE__ */ jsx("li", { children: x }, x)) }),
        route.kind !== "scholarship-apply" && /* @__PURE__ */ jsx(Btn, { to: "/scholarship/" + s.id + "/apply", children: "Request details →" })
      ] }),
      route.kind === "scholarship-apply" ? /* @__PURE__ */ jsx(
        ContactForm,
        {
          route,
          topic: s.name,
          endpoint: "/api/scholarship-apply"
        }
      ) : /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Before applying" }),
        /* @__PURE__ */ jsx("p", { children: "No grants are offered through this local demo. Verify actual eligibility and funding from official sources." }),
        /* @__PURE__ */ jsx(Btn, { to: "/scholarship", variant: "secondary", children: "All scholarships" })
      ] })
    ] }) : /* @__PURE__ */ jsx("div", { className: "course-grid", children: c.scholarships.map((x) => /* @__PURE__ */ jsxs("article", { className: "panel scholarship-card", children: [
      /* @__PURE__ */ jsx("span", { className: "category-icon tint-2", children: "✦" }),
      /* @__PURE__ */ jsx("h3", { children: x.name }),
      /* @__PURE__ */ jsx("strong", { children: x.amount }),
      /* @__PURE__ */ jsx("p", { children: x.description }),
      /* @__PURE__ */ jsx(Btn, { to: "/scholarship/" + x.id, variant: "secondary", children: "View details →" })
    ] }, x.id)) }) })
  ] });
}
const helpFaq = [
  [
    "How do I find a college?",
    "Open Colleges, choose a city or programme, and adjust search filters."
  ],
  [
    "Can I submit applications to multiple colleges?",
    "Yes. The common application form stores up to five demo college choices."
  ],
  [
    "How can I track a request?",
    "Use Track application with the reference and email, or sign in to your dashboard."
  ],
  [
    "Are the institutions and fees real?",
    "No, the catalogue is fictional. Verify actual admission information with official institutions."
  ],
  [
    "Will my money be charged?",
    "No. Direct admission uses a simulated local receipt only."
  ],
  [
    "How do I update my account?",
    "Open the student dashboard and select Update profile or Change password."
  ]
];
const policies = {
  "/privacy-policy": [
    [
      "Local data",
      "Account details, application and enquiry records are stored in a local JSON database on the server. Passwords are salted and hashed. Do not use real personal data in this demo."
    ],
    [
      "Sessions",
      "A local HTTP-only cookie records authentication. The comparison list is stored in browser local storage."
    ],
    [
      "External services",
      "No analytics, email delivery or external payment system is configured."
    ]
  ],
  "/terms-and-conditions": [
    [
      "Demo use",
      "The catalogue and records are for development and demonstration only. Nothing here constitutes an actual admission offer or accredited course."
    ],
    [
      "Verification",
      "Check actual institution websites before making educational decisions."
    ],
    [
      "Deployment",
      "Configure secure hosting, privacy and support systems before production use."
    ]
  ],
  "/refund-policy": [
    [
      "No charges",
      "The direct admission flow generates a simulated receipt only; no real funds are collected."
    ],
    [
      "Support",
      "Questions about a demo receipt can be sent through the contact form."
    ]
  ],
  "/copyright": [
    [
      "Original content",
      "The interface, articles, fictional catalogue and brand treatment are original to this project. External exam links are provided for reference."
    ]
  ],
  "/image-credits": [
    [
      "Image sources",
      "Campus and student imagery is generated for this project, not documentation of a real listed institution. Video guides use original text and silent visuals."
    ]
  ]
};
function Info({ route }) {
  const { catalog: c } = useData(), [q, setQ] = useState("");
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Intro, { title: route.title, description: route.description }),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: ["contact", "report", "forgot"].includes(route.kind) ? /* @__PURE__ */ jsxs("div", { className: "detail-layout", children: [
      /* @__PURE__ */ jsx(
        ContactForm,
        {
          route,
          topic: route.kind === "report" ? "Technical problem" : route.kind === "forgot" ? "Account recovery" : void 0,
          endpoint: route.kind === "report" ? "/api/reports" : "/api/inquiries"
        }
      ),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Support information" }),
        /* @__PURE__ */ jsx("p", { children: "hello@chagans-education.example" }),
        /* @__PURE__ */ jsx("p", { children: "+91 00000 00000 (dummy)" }),
        /* @__PURE__ */ jsx("p", { children: "Requests are saved in the local admin panel. No message is sent externally." }),
        /* @__PURE__ */ jsx(Btn, { to: "/help", variant: "secondary", children: "Help centre" })
      ] })
    ] }) : route.kind === "about" ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs("div", { className: "about-grid", children: [
        /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "Our purpose" }),
          /* @__PURE__ */ jsx("h2", { children: "Make education discovery easier." }),
          /* @__PURE__ */ jsx("p", { children: "Chagan's Education is an original education-discovery demonstration. Explore programmes, compare institutions, learn about admission paths and discover tools that support informed decisions." }),
          /* @__PURE__ */ jsx(Btn, { to: "/college", children: "Explore colleges →" })
        ] }),
        /* @__PURE__ */ jsx(
          "img",
          {
            src: "/assets/campus.webp",
            alt: "Illustrative university campus"
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "feature-grid", children: [
        ["Explore", "Find programmes and cities."],
        ["Compare", "Evaluate options side by side."],
        ["Plan", "Keep track of applications."],
        ["Learn", "Explore guidance and resources."]
      ].map(([t, p]) => /* @__PURE__ */ jsxs("div", { className: "panel", children: [
        /* @__PURE__ */ jsx("h3", { children: t }),
        /* @__PURE__ */ jsx("p", { children: p })
      ] }, t)) })
    ] }) : route.kind === "help" ? /* @__PURE__ */ jsxs("div", { className: "detail-layout", children: [
      /* @__PURE__ */ jsxs("div", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Frequently asked questions" }),
        /* @__PURE__ */ jsx(FAQ, { items: helpFaq })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Need more help?" }),
        /* @__PURE__ */ jsx(Btn, { to: "/contact", children: "Contact support" }),
        /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Link, { to: "/report", children: "Report a problem →" }) })
      ] })
    ] }) : route.kind === "sitemap" ? /* @__PURE__ */ jsxs("div", { className: "panel", children: [
      /* @__PURE__ */ jsxs("label", { children: [
        "Find a page",
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "search",
            value: q,
            onChange: (e) => setQ(e.target.value),
            placeholder: "Search all public routes"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("p", { children: [
        allPublicPaths(c).length,
        " catalogued public URLs"
      ] }),
      /* @__PURE__ */ jsx("div", { className: "sitemap-grid", children: allPublicPaths(c).filter(
        (x) => (x + " " + resolveRoute(x, c).title).toLowerCase().includes(q.toLowerCase())
      ).map((x) => /* @__PURE__ */ jsxs(Link, { to: x, children: [
        resolveRoute(x, c).title,
        /* @__PURE__ */ jsx("small", { children: x })
      ] }, x)) })
    ] }) : /* @__PURE__ */ jsxs("article", { className: "panel policy", children: [
      (policies[route.path] || policies["/privacy-policy"]).map(
        ([h, p]) => /* @__PURE__ */ jsxs("section", { children: [
          /* @__PURE__ */ jsx("h2", { children: h }),
          /* @__PURE__ */ jsx("p", { children: p })
        ] }, h)
      ),
      /* @__PURE__ */ jsx(Btn, { to: "/contact", variant: "secondary", children: "Contact support" })
    ] }) })
  ] });
}
function Apply({ route }) {
  const { catalog: c, user } = useData(), [params] = useSearchParams(), kind = route.path.startsWith("/direct-admission") ? "direct" : route.path.startsWith("/admission") ? "enquiry" : "common", max = kind === "common" ? 5 : 1, f = useForm(), [choices, setChoices] = useState([
    { college: route.college?.id || "", course: params.get("course") || "" }
  ]), [receipt, setReceipt] = useState(null);
  function change(i, k, v) {
    setChoices(
      (old) => old.map(
        (x, j) => j === i ? { ...x, [k]: v, ...k === "college" ? { course: "" } : {} } : x
      )
    );
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Intro, { title: route.title, description: route.description }),
    /* @__PURE__ */ jsxs("section", { className: "wrap section detail-layout", children: [
      /* @__PURE__ */ jsx("div", { children: receipt ? /* @__PURE__ */ jsxs("div", { className: "panel success-panel", children: [
        /* @__PURE__ */ jsx("span", { className: "success-icon", children: "✓" }),
        /* @__PURE__ */ jsx("h2", { children: "Application submitted" }),
        /* @__PURE__ */ jsx("p", { children: "Saved locally. Keep this reference:" }),
        /* @__PURE__ */ jsx("strong", { className: "reference", children: receipt.reference }),
        receipt.payment && /* @__PURE__ */ jsxs("p", { children: [
          "Demo receipt ",
          receipt.payment.reference,
          " ·",
          " ",
          money(receipt.payment.amount),
          " · No money charged"
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "intro-actions", children: [
          /* @__PURE__ */ jsx(Btn, { to: "/caf-details/" + receipt.reference, children: "Track application →" }),
          /* @__PURE__ */ jsx(Btn, { to: "/college", variant: "secondary", children: "Explore colleges" })
        ] })
      ] }) : /* @__PURE__ */ jsxs(
        "form",
        {
          className: "panel form-panel",
          onSubmit: async (e) => {
            e.preventDefault();
            const values = fields(e.target);
            let r = await f.submit("/api/applications", {
              ...values,
              consent: true,
              kind,
              choices,
              simulatePayment: kind === "direct" && values.simulatePayment === "on"
            });
            if (r) setReceipt(r);
          },
          children: [
            /* @__PURE__ */ jsx("h2", { children: "Your details" }),
            /* @__PURE__ */ jsx(ContactFields, { user }),
            /* @__PURE__ */ jsx("h2", { children: kind === "common" ? "Choose up to five colleges" : "Choose an institution" }),
            choices.map((x, i) => /* @__PURE__ */ jsxs("div", { className: "choice-row", children: [
              /* @__PURE__ */ jsxs("div", { className: "form-row", children: [
                /* @__PURE__ */ jsxs("label", { children: [
                  "College ",
                  i + 1,
                  /* @__PURE__ */ jsxs(
                    "select",
                    {
                      value: x.college,
                      onChange: (e) => change(i, "college", e.target.value),
                      required: true,
                      children: [
                        /* @__PURE__ */ jsx("option", { value: "", children: "Choose college" }),
                        c.colleges.filter(
                          (y) => !choices.some(
                            (z, j) => j !== i && z.college === y.id
                          )
                        ).map((y) => /* @__PURE__ */ jsxs("option", { value: y.id, children: [
                          y.name,
                          " — ",
                          y.city
                        ] }, y.id))
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("label", { children: [
                  "Programme",
                  /* @__PURE__ */ jsxs(
                    "select",
                    {
                      value: x.course,
                      onChange: (e) => change(i, "course", e.target.value),
                      required: true,
                      disabled: !x.college,
                      children: [
                        /* @__PURE__ */ jsx("option", { value: "", children: "Choose programme" }),
                        (c.colleges.find((y) => y.id === x.college)?.courses || []).map((y) => /* @__PURE__ */ jsxs("option", { value: y.id, children: [
                          c.courses.find((z) => z.id === y.id)?.name,
                          " —",
                          " ",
                          money(y.fee)
                        ] }, y.id))
                      ]
                    }
                  )
                ] })
              ] }),
              i > 0 && /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  className: "text-link",
                  onClick: () => setChoices((a) => a.filter((_, j) => i !== j)),
                  children: "Remove college"
                }
              )
            ] }, i)),
            choices.length < max && /* @__PURE__ */ jsx(
              Btn,
              {
                type: "button",
                variant: "secondary",
                onClick: () => setChoices((a) => [...a, { college: "", course: "" }]),
                children: "+ Add another college"
              }
            ),
            kind === "direct" && /* @__PURE__ */ jsxs("label", { className: "check-line", children: [
              /* @__PURE__ */ jsx("input", { name: "simulatePayment", type: "checkbox" }),
              " Generate simulated ₹500 receipt — no actual payment"
            ] }),
            /* @__PURE__ */ jsx(Consent, {}),
            /* @__PURE__ */ jsx(Btn, { disabled: f.busy, children: f.busy ? "Submitting…" : "Submit application →" }),
            /* @__PURE__ */ jsx(FormMessage, { state: f })
          ]
        }
      ) }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "How it works" }),
        /* @__PURE__ */ jsxs("ol", { className: "steps", children: [
          /* @__PURE__ */ jsx("li", { children: "Enter test contact details." }),
          /* @__PURE__ */ jsx("li", { children: "Select college and programme." }),
          /* @__PURE__ */ jsx("li", { children: "Submit and save the reference." }),
          /* @__PURE__ */ jsx("li", { children: "Track progress from the portal." })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "notice", children: "No real admissions or payments. Use fictional information only." }),
        /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/caf-details", children: "Track existing application →" })
      ] })
    ] })
  ] });
}
function ApplicationView({ app }) {
  const { catalog: c } = useData();
  return /* @__PURE__ */ jsxs("div", { className: "panel", children: [
    /* @__PURE__ */ jsx("span", { className: "status-pill", children: app.status }),
    /* @__PURE__ */ jsx("h2", { children: app.reference }),
    /* @__PURE__ */ jsxs("p", { children: [
      app.kind,
      " · ",
      date(app.created)
    ] }),
    /* @__PURE__ */ jsx("h3", { children: "Selected programmes" }),
    /* @__PURE__ */ jsx("ul", { children: app.choices.map((x) => /* @__PURE__ */ jsxs("li", { children: [
      c.colleges.find((y) => y.id === x.college)?.name || x.college,
      " —",
      " ",
      c.courses.find((y) => y.id === x.course)?.name || x.course
    ] }, x.college)) }),
    /* @__PURE__ */ jsx("h3", { children: "Status history" }),
    /* @__PURE__ */ jsx("ol", { className: "steps", children: app.history.map((x, i) => /* @__PURE__ */ jsxs("li", { children: [
      x.status,
      " · ",
      date(x.date)
    ] }, i)) }),
    app.payment && /* @__PURE__ */ jsxs("p", { children: [
      "Simulated receipt: ",
      app.payment
    ] })
  ] });
}
function Lookup({ route }) {
  const { user } = useData(), f = useForm(), [app, setApp] = useState(null);
  useEffect(() => {
    if (user && route.reference)
      request("/api/application?ref=" + route.reference).then((r) => setApp(r.application)).catch(() => {
      });
  }, [user, route.reference]);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Intro, { title: route.title, description: route.description }),
    /* @__PURE__ */ jsxs("section", { className: "wrap section detail-layout", children: [
      /* @__PURE__ */ jsxs(
        "form",
        {
          className: "panel form-panel",
          onSubmit: async (e) => {
            e.preventDefault();
            const r = await f.submit("/api/lookup", fields(e.target));
            if (r) setApp(r.application);
            else setApp(null);
          },
          children: [
            /* @__PURE__ */ jsx("h2", { children: "Find your application" }),
            /* @__PURE__ */ jsxs("label", { children: [
              "Reference",
              /* @__PURE__ */ jsx(
                "input",
                {
                  name: "reference",
                  defaultValue: route.reference || "",
                  required: true,
                  placeholder: "CE-XXXXXXXX"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { children: [
              "Email",
              /* @__PURE__ */ jsx(
                "input",
                {
                  name: "email",
                  defaultValue: user?.email || "",
                  type: "email",
                  required: true
                }
              )
            ] }),
            /* @__PURE__ */ jsx(Btn, { disabled: f.busy, children: "Track application" }),
            /* @__PURE__ */ jsx(FormMessage, { state: f })
          ]
        }
      ),
      app ? /* @__PURE__ */ jsx(ApplicationView, { app }) : /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Where is the reference?" }),
        /* @__PURE__ */ jsx("p", { children: "Your reference appears after application submission. No external email is sent." }),
        /* @__PURE__ */ jsx(Btn, { to: "/user-dashboard/my-college", variant: "secondary", children: "My applications" })
      ] })
    ] })
  ] });
}
function Auth({ route }) {
  const { setUser, setSaved } = useData(), nav = useNavigate(), f = useForm(), register = route.kind === "register";
  return /* @__PURE__ */ jsx("section", { className: "auth-section", children: /* @__PURE__ */ jsxs("div", { className: "wrap auth-grid", children: [
    /* @__PURE__ */ jsxs("div", { className: "auth-image", children: [
      /* @__PURE__ */ jsx("img", { src: "/assets/campus.webp", alt: "Illustrative campus" }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { children: "Your education journey starts here." }),
        /* @__PURE__ */ jsx("p", { children: "Discover, compare and keep track of your next steps." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs(
      "form",
      {
        className: "panel auth-form",
        onSubmit: async (e) => {
          e.preventDefault();
          let values = fields(e.target);
          if (register && values.password !== values.confirm) {
            f.setMessage("Passwords do not match.");
            return;
          }
          const r = await f.submit(
            register ? "/api/register" : "/api/login",
            { ...values, consent: register }
          );
          if (r) {
            setUser(r.user);
            request("/api/me").then((x) => setSaved(x.saved || []));
            nav(r.redirect);
          }
        },
        children: [
          /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "CHAGAN'S EDUCATION" }),
          /* @__PURE__ */ jsx("h1", { children: register ? "Create an account" : "Welcome back" }),
          /* @__PURE__ */ jsx("p", { children: register ? "Create a local test student account." : "Sign in to your student or admin account." }),
          register && /* @__PURE__ */ jsxs("label", { children: [
            "Full name",
            /* @__PURE__ */ jsx("input", { name: "name", required: true, minLength: "2" })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Email address",
            /* @__PURE__ */ jsx("input", { type: "email", name: "email", required: true, autoComplete: "email" })
          ] }),
          register && /* @__PURE__ */ jsxs("label", { children: [
            "Phone (optional)",
            /* @__PURE__ */ jsx("input", { type: "tel", name: "phone" })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Password",
            /* @__PURE__ */ jsx(
              "input",
              {
                name: "password",
                type: "password",
                minLength: register ? 10 : void 0,
                required: true,
                autoComplete: register ? "new-password" : "current-password"
              }
            )
          ] }),
          register && /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsxs("label", { children: [
              "Confirm password",
              /* @__PURE__ */ jsx("input", { name: "confirm", type: "password", required: true, minLength: "10" })
            ] }),
            /* @__PURE__ */ jsx(Consent, {})
          ] }),
          /* @__PURE__ */ jsxs(Btn, { disabled: f.busy, children: [
            register ? "Create account" : "Sign in",
            " →"
          ] }),
          /* @__PURE__ */ jsx(FormMessage, { state: f }),
          register ? /* @__PURE__ */ jsxs("p", { children: [
            "Already registered? ",
            /* @__PURE__ */ jsx(Link, { to: "/login", children: "Sign in" })
          ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/forgot-password", children: "Forgot password?" }),
            /* @__PURE__ */ jsxs("p", { children: [
              "New here? ",
              /* @__PURE__ */ jsx(Link, { to: "/register", children: "Create account" })
            ] })
          ] })
        ]
      }
    )
  ] }) });
}
function Advisor() {
  const { catalog: c } = useData(), f = useForm(), [step, setStep] = useState(0), [v, setV] = useState({
    level: "",
    category: "",
    city: "",
    mode: "",
    max: ""
  }), [rows, setRows] = useState(null);
  const change = (k, x) => setV((a) => ({ ...a, [k]: x }));
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        tag: "Guided discovery",
        title: "Smart college advisor",
        description: "Get transparent, rule-based recommendations from the fictional catalogue."
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap section detail-layout", children: [
      /* @__PURE__ */ jsxs("div", { className: "panel form-panel", children: [
        /* @__PURE__ */ jsx("div", { className: "progress-track", children: /* @__PURE__ */ jsx("div", { style: { width: (step + 1) / 3 * 100 + "%" } }) }),
        /* @__PURE__ */ jsxs("span", { className: "eyebrow", children: [
          "Step ",
          step + 1,
          " of 3"
        ] }),
        step === 0 ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("h2", { children: "What would you like to study?" }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Study level",
            /* @__PURE__ */ jsxs(
              "select",
              {
                value: v.level,
                onChange: (e) => change("level", e.target.value),
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", children: "Any level" }),
                  ["UG", "PG", "Diploma", "Doctorate"].map((x) => /* @__PURE__ */ jsx("option", { children: x }, x))
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Subject",
            /* @__PURE__ */ jsxs(
              "select",
              {
                value: v.category,
                onChange: (e) => change("category", e.target.value),
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", children: "Any subject" }),
                  c.categories.map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id))
                ]
              }
            )
          ] })
        ] }) : step === 1 ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("h2", { children: "Where would you like to study?" }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Preferred city",
            /* @__PURE__ */ jsxs(
              "select",
              {
                value: v.city,
                onChange: (e) => change("city", e.target.value),
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", children: "Any city" }),
                  c.cities.map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id))
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Study mode",
            /* @__PURE__ */ jsxs(
              "select",
              {
                value: v.mode,
                onChange: (e) => change("mode", e.target.value),
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", children: "Any mode" }),
                  /* @__PURE__ */ jsx("option", { children: "Regular" }),
                  /* @__PURE__ */ jsx("option", { children: "Online" })
                ]
              }
            )
          ] })
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("h2", { children: "What is your annual budget?" }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Maximum fees (₹)",
            /* @__PURE__ */ jsxs(
              "select",
              {
                value: v.max,
                onChange: (e) => change("max", e.target.value),
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", children: "Any budget" }),
                  [5e4, 1e5, 2e5, 5e5, 1e6].map((x) => /* @__PURE__ */ jsx("option", { value: x, children: money(x) }, x))
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Recommendations match your selected preferences and sample fees; they are not admission predictions." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "intro-actions", children: [
          step > 0 && /* @__PURE__ */ jsx(Btn, { variant: "secondary", onClick: () => setStep(step - 1), children: "Back" }),
          step < 2 ? /* @__PURE__ */ jsx(Btn, { onClick: () => setStep(step + 1), children: "Continue →" }) : /* @__PURE__ */ jsx(
            Btn,
            {
              disabled: f.busy,
              onClick: async () => {
                let r = await f.submit("/api/advisor", v);
                if (r) setRows(r.matches);
              },
              children: "Find matches →"
            }
          )
        ] }),
        /* @__PURE__ */ jsx(FormMessage, { state: f })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "How matches are selected" }),
        /* @__PURE__ */ jsx("p", { children: "The advisor filters by study level, subject, city, mode and fee. It then orders matching programme options by illustrative rating and fees." }),
        /* @__PURE__ */ jsx(Btn, { to: "/colleges", variant: "secondary", children: "Search independently" })
      ] })
    ] }),
    rows && /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsxs("h2", { children: [
        rows.length,
        " matching programme options"
      ] }),
      rows.length ? /* @__PURE__ */ jsx("div", { className: "course-grid", children: rows.map((x, i) => /* @__PURE__ */ jsxs("div", { className: "panel", children: [
        /* @__PURE__ */ jsx("h3", { children: /* @__PURE__ */ jsx(Link, { to: "/college-info/" + x.id, children: x.college }) }),
        /* @__PURE__ */ jsxs("p", { children: [
          x.course,
          " · ",
          x.city
        ] }),
        /* @__PURE__ */ jsx("strong", { children: money(x.fee) }),
        /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Btn, { to: "/admission/" + x.id + "?course=" + x.courseId, children: "Apply →" }) })
      ] }, i)) }) : /* @__PURE__ */ jsx(
        Empty,
        {
          title: "No exact matches",
          description: "Go back and broaden your preferences."
        }
      )
    ] })
  ] });
}
function useLoad(path, enabled) {
  const [data, setData] = useState(null), [error, setError] = useState("");
  function refresh() {
    if (enabled)
      request(path).then((x) => {
        setData(x);
        setError("");
      }).catch((e) => setError(e.message));
  }
  useEffect(() => {
    refresh();
  }, [path, enabled]);
  return { data, error, refresh };
}
function Records({ rows, columns, empty = "No records yet." }) {
  return rows?.length ? /* @__PURE__ */ jsx("div", { className: "table-wrap", children: /* @__PURE__ */ jsxs("table", { children: [
    /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: columns.map(([h]) => /* @__PURE__ */ jsx("th", { children: h }, h)) }) }),
    /* @__PURE__ */ jsx("tbody", { children: rows.map((r, i) => /* @__PURE__ */ jsx("tr", { children: columns.map(([h, f]) => /* @__PURE__ */ jsx("td", { children: typeof f === "function" ? f(r) : r[f] || "—" }, h)) }, r.id || r.reference || r.email || i)) })
  ] }) }) : /* @__PURE__ */ jsx("p", { className: "notice", children: empty });
}
const basic = [
  ["Reference", "reference"],
  ["Topic", "topic"],
  ["Status", (r) => /* @__PURE__ */ jsx("span", { className: "status-pill", children: r.status })],
  ["Created", (r) => date(r.created)]
];
function AccountGate({ admin }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: admin ? "Administrator access" : "Student dashboard",
        description: "Sign in to access your private demo workspace."
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: /* @__PURE__ */ jsxs("div", { className: "panel", children: [
      /* @__PURE__ */ jsx("h2", { children: "Sign in required" }),
      /* @__PURE__ */ jsx(Btn, { to: "/login", children: "Sign in →" }),
      /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Link, { to: "/register", children: "Create a student account" }) })
    ] }) })
  ] });
}
function NavPortal({ admin, tab, children }) {
  return /* @__PURE__ */ jsxs("section", { className: "wrap section portal-layout", children: [
    /* @__PURE__ */ jsxs("aside", { className: "portal-sidebar", children: [
      /* @__PURE__ */ jsx("div", { className: "sidebar-title", children: admin ? "ADMIN WORKSPACE" : "STUDENT WORKSPACE" }),
      (admin ? adminPages : portalPages).map(([id, t]) => /* @__PURE__ */ jsxs(
        Link,
        {
          className: tab === id ? "active" : "",
          to: (admin ? "/admin/" : "/user-dashboard/") + id,
          children: [
            t,
            /* @__PURE__ */ jsx("span", { children: "›" })
          ]
        },
        id
      )),
      admin && /* @__PURE__ */ jsxs(Link, { to: "/user-dashboard/logout", children: [
        "Sign out ",
        /* @__PURE__ */ jsx("span", { children: "›" })
      ] }),
      /* @__PURE__ */ jsxs(Link, { to: "/contact", children: [
        "Support ",
        /* @__PURE__ */ jsx("span", { children: "›" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "portal-content", children })
  ] });
}
function Portal({ route }) {
  const { catalog: c, user, setUser, setSaved } = useData(), nav = useNavigate(), f = useForm(), s = useLoad("/api/portal", Boolean(user)), d = s.data, t = route.tab, [avatar, setAvatar] = useState(void 0);
  if (!user) return /* @__PURE__ */ jsx(AccountGate, {});
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        tag: "Student workspace",
        title: route.title,
        description: "Welcome, " + user.name + ". Manage your education journey."
      }
    ),
    /* @__PURE__ */ jsxs(NavPortal, { tab: t, children: [
      s.error && /* @__PURE__ */ jsx("p", { className: "notice", children: s.error }),
      !d && t !== "logout" ? /* @__PURE__ */ jsx("p", { children: "Loading your workspace…" }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        t === "dashboard" && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("div", { className: "stats-grid panel", children: [
            [d.applications.length, "Applications"],
            [d.saved.length, "Saved colleges"],
            [d.inquiries.length, "Enquiries"],
            [d.learning.length, "Learning pathways"]
          ].map(([n, l]) => /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("strong", { children: n }),
            /* @__PURE__ */ jsx("span", { children: l })
          ] }, l)) }),
          /* @__PURE__ */ jsxs("div", { className: "panel", children: [
            /* @__PURE__ */ jsx("h2", { children: "Recent applications" }),
            /* @__PURE__ */ jsx(
              Records,
              {
                rows: d.applications.slice(0, 5),
                columns: [
                  [
                    "Reference",
                    (r) => /* @__PURE__ */ jsx(Link, { to: "/caf-details/" + r.reference, children: r.reference })
                  ],
                  ["Type", "kind"],
                  ["Status", "status"]
                ]
              }
            ),
            /* @__PURE__ */ jsx(Btn, { to: "/common-application-form", children: "New application" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "panel", children: [
            /* @__PURE__ */ jsx("h2", { children: "Discover your options" }),
            /* @__PURE__ */ jsx(Btn, { to: "/colleges", variant: "secondary", children: "Browse colleges" })
          ] })
        ] }),
        t === "my-college" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "My applications" }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d.applications,
              columns: [
                [
                  "Reference",
                  (r) => /* @__PURE__ */ jsx(
                    Link,
                    {
                      className: "text-link",
                      to: "/caf-details/" + r.reference,
                      children: r.reference
                    }
                  )
                ],
                ["Type", "kind"],
                ["Status", "status"],
                ["Date", (r) => date(r.created)]
              ]
            }
          ),
          /* @__PURE__ */ jsx(Btn, { to: "/common-application-form", children: "Create application" })
        ] }),
        t === "enquiry" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Enquiries" }),
          /* @__PURE__ */ jsx(Records, { rows: d.inquiries, columns: basic }),
          /* @__PURE__ */ jsx(Btn, { to: "/contact", children: "New enquiry" })
        ] }),
        t === "update" && /* @__PURE__ */ jsxs(
          "form",
          {
            className: "panel form-panel",
            onSubmit: async (e) => {
              e.preventDefault();
              let b = fields(e.target);
              delete b.avatarFile;
              if (avatar !== void 0) b.avatar = avatar;
              const r = await f.submit("/api/profile", b);
              if (r) {
                setUser(r.user);
                s.refresh();
              }
            },
            children: [
              /* @__PURE__ */ jsx("h2", { children: "Edit profile" }),
              /* @__PURE__ */ jsx("div", { className: "avatar-preview", children: avatar || user.avatar ? /* @__PURE__ */ jsx("img", { src: avatar || user.avatar, alt: "Profile avatar" }) : user.name[0] }),
              /* @__PURE__ */ jsxs("label", { children: [
                "Profile photo (PNG, JPG, WEBP; max 240 KB)",
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    name: "avatarFile",
                    type: "file",
                    accept: "image/png,image/jpeg,image/webp",
                    onChange: (e) => {
                      let file = e.target.files[0];
                      if (!file) return;
                      if (file.size > 24e4) {
                        f.setMessage("Choose an image smaller than 240 KB.");
                        return;
                      }
                      const reader = new FileReader();
                      reader.onload = () => setAvatar(reader.result);
                      reader.readAsDataURL(file);
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("label", { children: [
                "Name",
                /* @__PURE__ */ jsx("input", { name: "name", required: true, defaultValue: user.name })
              ] }),
              /* @__PURE__ */ jsxs("label", { children: [
                "Email",
                /* @__PURE__ */ jsx("input", { readOnly: true, value: user.email })
              ] }),
              /* @__PURE__ */ jsxs("label", { children: [
                "Phone",
                /* @__PURE__ */ jsx("input", { name: "phone", defaultValue: user.phone || "" })
              ] }),
              /* @__PURE__ */ jsxs("label", { children: [
                "City",
                /* @__PURE__ */ jsx("input", { name: "city", defaultValue: user.city || "" })
              ] }),
              /* @__PURE__ */ jsx(Btn, { disabled: f.busy, children: "Save changes" }),
              /* @__PURE__ */ jsx(FormMessage, { state: f })
            ]
          }
        ),
        t === "change-password" && /* @__PURE__ */ jsxs(
          "form",
          {
            className: "panel form-panel",
            onSubmit: async (e) => {
              e.preventDefault();
              let form = e.target;
              if (await f.submit("/api/change-password", fields(form)))
                form.reset();
            },
            children: [
              /* @__PURE__ */ jsx("h2", { children: "Change password" }),
              /* @__PURE__ */ jsxs("label", { children: [
                "Current password",
                /* @__PURE__ */ jsx("input", { name: "current", type: "password", required: true })
              ] }),
              /* @__PURE__ */ jsxs("label", { children: [
                "New password",
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    name: "password",
                    type: "password",
                    minLength: "10",
                    required: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("label", { children: [
                "Confirm new password",
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    name: "confirm",
                    type: "password",
                    minLength: "10",
                    required: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsx(Btn, { disabled: f.busy, children: "Update password" }),
              /* @__PURE__ */ jsx(FormMessage, { state: f })
            ]
          }
        ),
        t === "popular-college" && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("h2", { children: "Saved colleges" }),
          /* @__PURE__ */ jsx(
            CollegeGrid,
            {
              rows: c.colleges.filter((x) => d.saved.includes(x.id))
            }
          ),
          /* @__PURE__ */ jsx("h2", { children: "Popular colleges" }),
          /* @__PURE__ */ jsx(
            CollegeGrid,
            {
              rows: c.colleges.filter((x) => x.featured).slice(0, 3)
            }
          )
        ] }),
        t === "news-letter" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Newsletter preferences" }),
          /* @__PURE__ */ jsxs("p", { children: [
            "Status: ",
            d.newsletter ? "Subscribed" : "Not subscribed"
          ] }),
          /* @__PURE__ */ jsx(
            Btn,
            {
              disabled: f.busy,
              onClick: async () => {
                if (await f.submit(
                  d.newsletter ? "/api/newsletter-unsubscribe" : "/api/newsletter",
                  { email: user.email }
                ))
                  s.refresh();
              },
              children: d.newsletter ? "Unsubscribe" : "Subscribe"
            }
          ),
          /* @__PURE__ */ jsx(FormMessage, { state: f })
        ] }),
        t === "payments" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Simulated receipts" }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d.payments,
              columns: [
                ["Receipt", "reference"],
                ["Application", "application"],
                ["Amount", (r) => money(r.amount)],
                ["Status", "status"],
                ["Created", (r) => date(r.created)]
              ]
            }
          )
        ] }),
        t === "learning" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "My learning" }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d.learning,
              columns: [
                [
                  "Pathway",
                  (r) => /* @__PURE__ */ jsx(Link, { to: "/learning/" + r.course, children: c.learning.find((x) => x.id === r.course)?.name || r.course })
                ],
                ["Completed lessons", (r) => r.completed.length]
              ]
            }
          ),
          /* @__PURE__ */ jsx(Btn, { to: "/free-courses", children: "Explore learning" })
        ] }),
        t === "scholarships" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Scholarship requests" }),
          /* @__PURE__ */ jsx(Records, { rows: d.scholarships, columns: basic }),
          /* @__PURE__ */ jsx(Btn, { to: "/scholarship", children: "Explore scholarships" })
        ] }),
        t === "logout" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Sign out of your account?" }),
          /* @__PURE__ */ jsx(
            Btn,
            {
              disabled: f.busy,
              onClick: async () => {
                if (await f.submit("/api/logout", {})) {
                  setUser(null);
                  setSaved([]);
                  nav("/");
                }
              },
              children: "Sign out"
            }
          ),
          /* @__PURE__ */ jsx(FormMessage, { state: f })
        ] })
      ] })
    ] })
  ] });
}
function Admin({ route }) {
  const { catalog: c, user, refreshCatalog } = useData(), s = useLoad("/api/admin", user?.role === "admin"), d = s.data, t = route.tab, f = useForm(), nav = useNavigate();
  if (user?.role !== "admin") return /* @__PURE__ */ jsx(AccountGate, { admin: true });
  const editable = [
    "applications",
    "inquiries",
    "reports",
    "scholarships"
  ].includes(t);
  const status = (r) => /* @__PURE__ */ jsx(
    "select",
    {
      "aria-label": "Update status " + r.reference,
      value: r.status,
      onChange: async (e) => {
        if (await f.submit("/api/admin/status", {
          collection: t,
          id: r.id,
          status: e.target.value
        }))
          s.refresh();
      },
      children: (t === "applications" ? [
        "Submitted",
        "Under review",
        "Counselling scheduled",
        "Offer received",
        "Closed"
      ] : ["New", "In progress", "Resolved"]).map((x) => /* @__PURE__ */ jsx("option", { children: x }, x))
    }
  );
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        tag: "Administrator workspace",
        title: route.title,
        description: "Manage local records, moderation and educational catalogue content."
      }
    ),
    /* @__PURE__ */ jsxs(NavPortal, { admin: true, tab: t, children: [
      s.error && /* @__PURE__ */ jsx("p", { className: "notice", children: s.error }),
      !d ? /* @__PURE__ */ jsx("p", { children: "Loading administration records…" }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        t === "overview" && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("div", { className: "stats-grid panel", children: [
            [
              "Students",
              d.users.filter((x) => x.role === "student").length
            ],
            ["Applications", d.applications.length],
            ["Enquiries", d.inquiries.length],
            ["Colleges", d.catalog.colleges.length]
          ].map(([l, n]) => /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("strong", { children: n }),
            /* @__PURE__ */ jsx("span", { children: l })
          ] }, l)) }),
          /* @__PURE__ */ jsxs("div", { className: "panel", children: [
            /* @__PURE__ */ jsx("h2", { children: "Manage your platform" }),
            /* @__PURE__ */ jsx("div", { className: "tag-grid", children: adminPages.slice(1).map(([k, l]) => /* @__PURE__ */ jsxs(Link, { to: "/admin/" + k, children: [
              l,
              " →"
            ] }, k)) })
          ] })
        ] }),
        editable && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: route.title }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d[t],
              columns: [
                ["Reference", "reference"],
                ["Name", "name"],
                ["Email", "email"],
                [
                  t === "applications" ? "Type" : "Topic",
                  t === "applications" ? "kind" : "topic"
                ],
                ...t === "applications" ? [] : [["Message", "message"]],
                ["Status", status],
                ["Created", (r) => date(r.created)]
              ]
            }
          ),
          /* @__PURE__ */ jsx(FormMessage, { state: f })
        ] }),
        t === "students" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Registered accounts" }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d.users,
              columns: [
                ["Name", "name"],
                ["Email", "email"],
                ["Role", "role"],
                ["Joined", (r) => date(r.created)]
              ]
            }
          )
        ] }),
        t === "payments" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Demo receipts" }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d.payments,
              columns: [
                ["Reference", "reference"],
                ["Application", "application"],
                ["Amount", (r) => money(r.amount)],
                ["Status", "status"]
              ]
            }
          )
        ] }),
        t === "newsletters" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Newsletter subscriptions" }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d.newsletters,
              columns: [
                ["Email", "email"],
                ["Created", (r) => date(r.created)]
              ]
            }
          )
        ] }),
        ["colleges", "courses"].includes(t) && (route.edit ? /* @__PURE__ */ jsx(
          CatalogForm,
          {
            kind: t,
            id: route.edit,
            catalog: c,
            state: f,
            done: async () => {
              await refreshCatalog();
              s.refresh();
              nav("/admin/" + t);
            }
          },
          t + "/" + route.edit
        ) : /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsxs("div", { className: "section-head", children: [
            /* @__PURE__ */ jsx("h2", { children: route.title }),
            /* @__PURE__ */ jsx(Btn, { to: "/admin/" + t + "/new", children: "+ Add new" })
          ] }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d.catalog[t],
              columns: [
                ["Name", "name"],
                ["ID", "id"],
                [
                  t === "colleges" ? "City" : "Subject",
                  t === "colleges" ? "city" : "stream"
                ],
                [
                  "Edit",
                  (r) => /* @__PURE__ */ jsx(
                    Link,
                    {
                      className: "text-link",
                      to: "/admin/" + t + "/" + r.id,
                      children: "Edit →"
                    }
                  )
                ]
              ]
            }
          )
        ] }))
      ] })
    ] })
  ] });
}
function CatalogForm({ kind, id, catalog: c, state: f, done }) {
  let r = id === "new" ? null : c[kind].find((x) => x.id === id), college = kind === "colleges";
  if (id !== "new" && !r)
    return /* @__PURE__ */ jsx(Empty, { title: "Record not found", to: "/admin/" + kind });
  return /* @__PURE__ */ jsxs(
    "form",
    {
      className: "panel form-panel",
      onSubmit: async (e) => {
        e.preventDefault();
        if (await f.submit("/api/admin/catalog", {
          ...fields(e.target),
          kind,
          id: r?.id || ""
        }))
          done();
      },
      children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          r ? "Edit" : "Add",
          " ",
          college ? "college" : "course"
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          "Name",
          /* @__PURE__ */ jsx("input", { name: "name", required: true, defaultValue: r?.name || "" })
        ] }),
        college ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsxs("label", { children: [
            "City",
            /* @__PURE__ */ jsxs(
              "select",
              {
                name: "city",
                defaultValue: c.cities.find((x) => x.name === r?.city)?.id || "",
                required: true,
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", children: "Choose city" }),
                  c.cities.map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id))
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Type",
            /* @__PURE__ */ jsxs("select", { name: "type", defaultValue: r?.type || "private", children: [
              /* @__PURE__ */ jsx("option", { children: "private" }),
              /* @__PURE__ */ jsx("option", { children: "government" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Mode",
            /* @__PURE__ */ jsxs("select", { name: "mode", defaultValue: r?.mode || "Regular", children: [
              /* @__PURE__ */ jsx("option", { children: "Regular" }),
              /* @__PURE__ */ jsx("option", { children: "Online" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Programme IDs (comma separated)",
            /* @__PURE__ */ jsx(
              "input",
              {
                required: true,
                name: "programmes",
                defaultValue: r?.courses?.map((x) => x.id).join(",") || "",
                list: "programme-ids"
              }
            ),
            /* @__PURE__ */ jsx("datalist", { id: "programme-ids", children: c.courses.map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id)) })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Annual fee for selected programmes",
            /* @__PURE__ */ jsx(
              "input",
              {
                name: "fee",
                type: "number",
                min: "0",
                required: true,
                defaultValue: r?.courses?.[0]?.fee || ""
              }
            )
          ] })
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsxs("label", { children: [
            "Subject",
            /* @__PURE__ */ jsxs("select", { name: "category", defaultValue: r?.category || "", required: true, children: [
              /* @__PURE__ */ jsx("option", { value: "", children: "Choose subject" }),
              c.categories.map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id))
            ] })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Level",
            /* @__PURE__ */ jsx("select", { name: "level", defaultValue: r?.level || "UG", children: [
              "UG",
              "PG",
              "Diploma",
              "Doctorate",
              "Certificate",
              "Integrated"
            ].map((x) => /* @__PURE__ */ jsx("option", { children: x }, x)) })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Duration (years)",
            /* @__PURE__ */ jsx(
              "input",
              {
                name: "duration",
                type: "number",
                min: ".25",
                max: "10",
                step: ".25",
                required: true,
                defaultValue: r?.duration || 3
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Eligibility",
            /* @__PURE__ */ jsx("input", { name: "eligibility", defaultValue: r?.eligibility || "" })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Entrance exam",
            /* @__PURE__ */ jsx("input", { name: "exam", defaultValue: r?.exam || "" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          "Description",
          /* @__PURE__ */ jsx(
            "textarea",
            {
              name: "description",
              defaultValue: r?.description || "",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsx(Btn, { disabled: f.busy, children: "Save record" }),
        /* @__PURE__ */ jsx(FormMessage, { state: f }),
        /* @__PURE__ */ jsx(Link, { to: "/admin/" + kind, children: "Cancel" })
      ]
    }
  );
}
const mapping = {
  home: Home,
  directory: Directory,
  cities: Cities,
  listing: Listing,
  city: Listing,
  college: CollegeProfile,
  courses: Courses,
  category: Courses,
  course: CourseDetail,
  compare: Compare,
  exams: Exams,
  exam: Exams,
  blogs: Blogs,
  article: Blogs,
  videos: Videos,
  video: Videos,
  learning: Learning,
  "learning-detail": Learning,
  lesson: Learning,
  scholarships: Scholarships,
  scholarship: Scholarships,
  "scholarship-apply": Scholarships,
  apply: Apply,
  lookup: Lookup,
  login: Auth,
  register: Auth,
  advisor: Advisor,
  portal: Portal,
  admin: Admin,
  about: Info,
  help: Info,
  contact: Info,
  report: Info,
  forgot: Info,
  policy: Info,
  sitemap: Info
};
function Content() {
  const { catalog } = useData(), loc = useLocation(), route = catalog ? resolveRoute(loc.pathname, catalog) : null;
  useEffect(() => {
    if (!route) return;
    document.title = route.title + " | " + brand;
    document.querySelector('meta[name="description"]')?.setAttribute("content", route.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", location.origin + loc.pathname);
    window.scrollTo(0, 0);
  }, [loc.pathname, route?.title]);
  if (!catalog)
    return /* @__PURE__ */ jsx("main", { className: "loading", children: /* @__PURE__ */ jsx("h1", { children: "Loading Chagan's Education…" }) });
  const Page = mapping[route.kind];
  return /* @__PURE__ */ jsx(Layout, { children: Page ? /* @__PURE__ */ jsx(Page, { route }, route.path) : /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: "Page not found",
        description: "The page you are looking for is not available."
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: /* @__PURE__ */ jsx(Btn, { to: "/", children: "Back to home →" }) })
  ] }) });
}
function App({ initial }) {
  return /* @__PURE__ */ jsx(DataProvider, { initial, children: /* @__PURE__ */ jsx(Content, {}) });
}
function render(url, initial) {
  return renderToString(
    /* @__PURE__ */ jsx(StaticRouter, { location: url, children: /* @__PURE__ */ jsx(App, { initial }) })
  );
}
export {
  adminPages,
  allPublicPaths,
  portalPages,
  render,
  resolveRoute
};
