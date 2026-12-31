import { Checklist, StudyLinks, examGuides } from "../components/StudyTools.jsx";
import { InstituteGrid, OfficialListing, CampusCompare, destinations } from "../components/Institutes.jsx";
import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useData } from "../utils/context.jsx";
import { money, request, fields, date } from "../utils/api.js";
import {
  Btn,
  Intro,
  SectionTitle,
  Empty,
  CollegeGrid,
  CategoryCard,
  CourseCard,
  FAQ,
  FormMessage,
  useForm,
} from "../components/UI.jsx";
export function Directory() {
  const { catalog: c } = useData();
  return (
    <>
      <Intro
        title="Explore colleges"
        description="Explore Indian institutions by location and field of study."
      >
        <Btn to="/colleges">Browse all colleges →</Btn>
        <Btn to="/compare" variant="secondary">
          Compare colleges
        </Btn>
      </Intro>
      <section className="wrap section">
        <SectionTitle title="Explore by subject" />
        <div className="category-grid">
          {c.categories.map((x) => (
            <Link className="category-card" to={"/college/" + x.id} key={x.id}>
              <img src={"/assets/subjects/" + x.id + ".jpg"} width="108" height="108" loading="lazy" alt="" />
              <div>
                <h3>{x.name}</h3>
                <p>Find colleges <span aria-hidden="true">→</span></p>
              </div>

            </Link>
          ))}
        </div>
      </section>
      <section className="section section-tint">
        <div className="wrap">
          <SectionTitle title="Popular programmes" />
          <div className="tag-grid">
            {c.courses.map((x) => (
              <Link to={"/college/" + x.id} key={x.id}>
                {x.name} →
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Cities inline />
      <section className="wrap section">
        <SectionTitle title="Featured colleges" />
        <InstituteGrid />
      </section>
    </>
  );
}
export function Cities({ inline = false }) {
  const { catalog: c } = useData();
  return (
    <>
      {!inline && (
        <Intro
          title="Explore colleges by location"
          description="Browse locations in the institution directory."
        />
      )}
      <section className="section wrap">
        <SectionTitle title="Cities across India" />
        <div className="city-grid">
          {destinations.map((x, i) => (
            <Link
              key={x.id}
              className="city-card"
              to={"/destination/" + x.id}
            >
              <img className="city-photo" loading="lazy" src={x.photo} alt="" />
              <h3>{x.name}</h3>
              <p>
                {x.count} {x.count === 1 ? "institution" : "institutions"}
              </p>
              <span className="text-link">Explore →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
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
  ["sort", "Sort by"],
];
export function Listing({ route }) {
  const [params] = useSearchParams();
  return params.get("demo") === "1" ? <DemoListing route={route} /> : <OfficialListing route={route} />;
}
function DemoListing({ route }) {
  const { catalog: c, compared } = useData();
  const [params, setParams] = useSearchParams(),
    [limit, setLimit] = useState(12);
  let p = {
    ...Object.fromEntries(params),
    ...route.preset,
    ...(route.city ? { city: route.city.id } : {}),
  };
  const options = {
    city: c.cities.map((x) => [x.id, x.name]),
    category: c.categories.map((x) => [x.id, x.name]),
    course: c.courses
      .filter((x) => !p.category || x.category === p.category)
      .map((x) => [x.id, x.name]),
    type: [
      ["private", "Private"],
      ["government", "Government"],
    ],
    mode: [
      ["Regular", "Regular"],
      ["Online", "Online"],
    ],
    level: [
      ["UG", "Undergraduate"],
      ["PG", "Postgraduate"],
      ["Diploma", "Diploma"],
      ["Doctorate", "Doctorate"],
    ],
    duration: [
      ["1", "1 year"],
      ["2", "2 years"],
      ["3", "3 years"],
      ["4", "4 years"],
      ["5", "5 years"],
    ],
    max: [
      ["50000", "₹50,000"],
      ["100000", "₹1 lakh"],
      ["200000", "₹2 lakh"],
      ["500000", "₹5 lakh"],
      ["1000000", "₹10 lakh"],
    ],
    sort: [
      ["rating", "Highest sample rating"],
      ["fee-asc", "Fee: low to high"],
      ["fee-desc", "Fee: high to low"],
      ["name", "Name A–Z"],
    ],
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
      details: c.courses.find((z) => z.id === y.id),
    }));
    const query = (p.q || "").toLowerCase().trim();
    return (
      (!p.city || p.city === city?.id) &&
      (!p.type || p.type === x.type) &&
      (!p.mode || p.mode === x.mode) &&
      (!query ||
        [
          x.name,
          x.city,
          x.state,
          ...courses.flatMap((z) => [z.details?.name, z.details?.stream]),
        ]
          .join(" ")
          .toLowerCase()
          .includes(query)) &&
      courses.some(
        (y) =>
          (!p.course || y.id === p.course) &&
          (!p.category || y.details?.category === p.category) &&
          (!p.level || y.details?.level === p.level) &&
          (!p.duration || y.details?.duration === Number(p.duration)) &&
          (!p.max || y.fee <= Number(p.max)),
      )
    );
  });
  const low = (x) => Math.min(...x.courses.map((y) => y.fee));
  rows.sort((a, b) =>
    p.sort === "fee-asc"
      ? low(a) - low(b)
      : p.sort === "fee-desc"
        ? low(b) - low(a)
        : p.sort === "name"
          ? a.name.localeCompare(b.name)
          : b.rating - a.rating,
  );
  return (
    <>
      <Intro
        title="Demo colleges"
        description="These fictional profiles are for testing filters and comparisons."
        crumbs={[["Colleges", "/college"], [route.title]]}
      >
        {route.city && (
          <Btn to="/cities" variant="secondary">
            Change location
          </Btn>
        )}
        <Btn to="/compare?demo=1" variant="secondary">
          Compare ({compared.length})
        </Btn>
      </Intro>
      <section className="wrap discovery-layout section">
        <aside className="filter-panel panel">
          <div className="filter-heading">
            <h2>Filters</h2>
            <button
              className="text-link"
              onClick={() => {
                setParams({ demo: "1" });
                setLimit(12);
              }}
            >
              Reset
            </button>
          </div>
          {filters.map(([k, label, type]) => (
            <label key={k}>
              {label}
              {type ? (
                <input
                  type="search"
                  value={p[k] || ""}
                  placeholder="College or course"
                  onChange={(e) => update(k, e.target.value)}
                />
              ) : (
                <select
                  value={p[k] || ""}
                  disabled={Boolean(
                    route.preset?.[k] || (route.city && k === "city"),
                  )}
                  onChange={(e) => update(k, e.target.value)}
                >
                  <option value="">
                    {k === "sort" ? "Recommended" : "All"}
                  </option>
                  {(options[k] || []).map(([v, t]) => (
                    <option key={v} value={v}>
                      {t}
                    </option>
                  ))}
                </select>
              )}
            </label>
          ))}
        </aside>
        <div className="results">
          <div className="result-heading">
            <h2>{rows.length} colleges found</h2>
            <span>Illustrative catalogue</span>
          </div>
          <CollegeGrid rows={rows.slice(0, limit)} />
          {rows.length > limit && (
            <div className="center">
              <Btn onClick={() => setLimit(limit + 12)} variant="secondary">
                Load more ({rows.length - limit} remaining)
              </Btn>
            </div>
          )}
          {compared.length > 0 && (
            <div className="compare-bar">
              <span>{compared.length} selected for comparison</span>
              <Btn to="/compare?demo=1">Compare now →</Btn>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
const tabs = [
  ["overview", "Overview"],
  ["courses", "Courses & fees"],
  ["placements", "Career support"],
  ["gallery", "Gallery"],
  ["reviews", "Reviews"],
  ["faqs", "FAQs"],
  ["admission", "Admission"],
  ["brochure", "Brochure"],
];
export function CollegeProfile({ route }) {
  const { catalog, user, saved, save, compared, compare } = useData(),
    c = route.college,
    photos = c.verifiedCampusPhotos || [],
    t = route.tab,
    base = "/college-info/" + c.id,
    [reviews, setReviews] = useState([]),
    f = useForm();
  useEffect(() => {
    if (t === "reviews")
      request("/api/reviews?college=" + encodeURIComponent(c.id))
        .then((r) => setReviews(r.reviews))
        .catch(() => {});
  }, [t, c.id]);
  const fees = c.courses.map((x) => x.fee),
    courseName = (id) => catalog.courses.find((x) => x.id === id)?.name || id;
  return (
    <>
      <section className="profile-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/college">Colleges</Link> /{" "}
            <Link
              to={
                "/college-search-by-location/" +
                catalog.cities.find((x) => x.name === c.city)?.id
              }
            >
              {c.city}
            </Link>
          </div>
          <div className="profile-main">
            <div className="profile-symbol" style={{ background: c.color }}>
              {c.name
                .split(" ")
                .slice(0, 2)
                .map((x) => x[0])
                .join("")}
            </div>
            <div>
              <span className="eyebrow">Fictional institution · {c.type}</span>
              <h1>{c.name}</h1>
              <p>
                ⌖ {c.city}, {c.state} · ★ {c.rating.toFixed(1)} sample rating ·
                Established {c.established}
              </p>
              <div className="chips">
                <span>{c.mode}</span>
                <span>{c.courses.length} programmes</span>
                <span>Demo catalogue</span>
              </div>
            </div>
            <div className="profile-actions">
              <Btn to={"/admission/" + c.id}>Apply now →</Btn>
              <Btn to={base + "/brochure"} variant="secondary">
                View brochure
              </Btn>
            </div>
          </div>
        </div>
      </section>
      <nav className="tab-strip" aria-label="College sections">
        <div className="wrap">
          {tabs.map(([id, label]) => (
            <Link
              key={id}
              className={t === id ? "active" : ""}
              to={base + (id === "overview" ? "" : "/" + id)}
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
      <section className="wrap section detail-layout">
        <div className="detail-main">
          {t === "overview" && (
            <>
              <div className="panel">
                <h2>About this institution</h2>
                <p>{c.description}</p>
                <div className="stats-grid">
                  <div>
                    <strong>{c.established}</strong>
                    <span>Established</span>
                  </div>
                  <div>
                    <strong>{money(Math.min(...fees))}</strong>
                    <span>Annual fee from</span>
                  </div>
                  <div>
                    <strong>{c.courses.length}</strong>
                    <span>Programmes</span>
                  </div>
                </div>
              </div>
              <div className="panel">
                <h2>Study programmes</h2>
                <div className="tag-grid">
                  {c.courses.map((x) => (
                    <Link to={"/courses/" + x.id} key={x.id}>
                      {courseName(x.id)} →
                    </Link>
                  ))}
                </div>
                <Btn to={base + "/courses"} variant="secondary">
                  View courses & fees
                </Btn>
              </div>
              <div className="panel">
                <h2>Campus facilities</h2>
                <div className="tag-grid">
                  {c.facilities.map((x) => (
                    <span key={x}>✓ {x}</span>
                  ))}
                </div>
                {photos.length > 0 && <img className="detail-image" src={photos[0]} alt={c.name + " campus"} />}
              </div>
            </>
          )}
          {t === "courses" && (
            <div className="panel">
              <h2>Courses and annual fee estimates</h2>
              <p>
                All amounts and seats are illustrative, not official college
                data.
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Programme</th>
                      <th>Annual fee</th>
                      <th>Seats</th>
                      <th>Admission</th>
                    </tr>
                  </thead>
                  <tbody>
                    {c.courses.map((x) => (
                      <tr key={x.id}>
                        <td>
                          <Link className="text-link" to={"/courses/" + x.id}>
                            {courseName(x.id)}
                          </Link>
                        </td>
                        <td>{money(x.fee)}</td>
                        <td>{x.seats}</td>
                        <td>
                          <Link to={"/admission/" + c.id + "?course=" + x.id}>
                            Apply →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {t === "placements" && (
            <div className="panel">
              <h2>Career development</h2>
              <p>
                Use these questions to assess real placement support. No
                salaries, job offers or employers are represented by this demo.
              </p>
              <FAQ
                items={[
                  "Internships and projects",
                  "Career counselling",
                  "Alumni support",
                  "Recruitment transparency",
                ].map((x) => [
                  x,
                  "Ask the actual institution for current, verifiable details and student outcomes before making a decision.",
                ])}
              />
            </div>
          )}
          {t === "gallery" && (
            <div className="panel">
              <h2>Campus gallery</h2>
              {!photos.length && <p>No verified campus photos are available for this profile.</p>}
              <div className="gallery-grid">
                {photos.map((x, i) => (
                  <a key={x} href={x} target="_blank" rel="noreferrer">
                    <img src={x} alt={c.name + " campus " + (i + 1)} />
                  </a>
                ))}
              </div>
            </div>
          )}
          {t === "reviews" && (
            <div className="panel">
              <h2>Student reviews</h2>
              <p>Only reviews submitted to this local demo appear below.</p>
              {reviews.length ? (
                reviews.map((r, i) => (
                  <article className="review" key={i}>
                    <strong>{r.name}</strong>
                    <span className="rating">{"★".repeat(r.rating)}</span>
                    <p>{r.comment}</p>
                    <small>{date(r.created)}</small>
                  </article>
                ))
              ) : (
                <p className="notice">No demo reviews yet.</p>
              )}
              {user ? (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const form = e.target,
                      r = await f.submit("/api/reviews", {
                        ...fields(form),
                        college: c.id,
                      });
                    if (r) {
                      form.reset();
                      request("/api/reviews?college=" + c.id).then((r) =>
                        setReviews(r.reviews),
                      );
                    }
                  }}
                >
                  <h3>Write a demo review</h3>
                  <label>
                    Rating
                    <select name="rating" required>
                      {[5, 4, 3, 2, 1].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Review
                    <textarea
                      required
                      minLength="10"
                      maxLength="500"
                      name="comment"
                    />
                  </label>
                  <Btn disabled={f.busy}>Submit review</Btn>
                  <FormMessage state={f} />
                </form>
              ) : (
                <Btn to="/login">Sign in to review</Btn>
              )}
            </div>
          )}
          {t === "faqs" && (
            <div className="panel">
              <h2>Frequently asked questions</h2>
              <FAQ
                items={[
                  [
                    "How do I apply?",
                    "Use the admission enquiry or common application form to create a local demo record.",
                  ],
                  [
                    "Are the fees official?",
                    "No. All fees and institution details are illustrative.",
                  ],
                  [
                    "Can I compare this college?",
                    "Select Compare on the profile or listing, then open the comparison page.",
                  ],
                  [
                    "Is admission guaranteed?",
                    "No. No real college application is sent.",
                  ],
                ]}
              />
            </div>
          )}
          {t === "admission" && (
            <div className="panel">
              <h2>Admission process</h2>
              <ol className="steps">
                <li>Review programmes and eligibility.</li>
                <li>Select a programme and enter test details.</li>
                <li>Submit and track your reference.</li>
              </ol>
              <div className="intro-actions">
                <Btn to={"/admission/" + c.id}>Admission enquiry</Btn>
                <Btn to={"/direct-admission/" + c.id} variant="secondary">
                  Direct admission
                </Btn>
              </div>
            </div>
          )}
          {t === "brochure" && (
            <div className="panel">
              <h2>{c.name} — sample brochure</h2>
              <p>{c.description}</p>
              {photos.length > 0 && <img className="detail-image" src={photos[0]} alt={c.name + " campus"} />}
              <p>
                {c.city}, {c.state} · {c.mode}
              </p>
              <ul>
                {c.courses.map((x) => (
                  <li key={x.id}>
                    {courseName(x.id)} — {money(x.fee)} / year
                  </li>
                ))}
              </ul>
              <div className="intro-actions">
                <a href={"/brochure/" + c.id} className="btn" download>
                  Download brochure
                </a>
                <Btn variant="secondary" onClick={() => window.print()}>
                  Print / save PDF
                </Btn>
              </div>
            </div>
          )}
        </div>
        <aside>
          <div className="panel sticky-panel">
            <h2>Plan your next step</h2>
            <p>
              Annual fee from <strong>{money(Math.min(...fees))}</strong>
            </p>
            <Btn to={"/admission/" + c.id}>Apply now →</Btn>
            <Btn to="/common-application-form" variant="secondary">
              Common application
            </Btn>
            <Btn
              variant="secondary"
              to={user ? undefined : "/login"}
              onClick={user ? () => save(c.id).catch(() => {}) : undefined}
            >
              {saved.includes(c.id) ? "♥ Remove from saved" : "♡ Save college"}
            </Btn>
            <Btn variant="secondary" onClick={() => compare(c.id)}>
              {compared.includes(c.id)
                ? "✓ Remove from compare"
                : "⇄ Add to compare"}
            </Btn>
            <Link className="text-link" to="/compare?demo=1">
              Open comparison →
            </Link>
            <p className="sample-note">
              All institution information is fictional.
            </p>
          </div>
        </aside>
      </section>
      <section className="wrap section">
        <SectionTitle title="More institutions to explore" />
        <CollegeGrid
          rows={catalog.colleges
            .filter((x) => x.id !== c.id && x.city === c.city)
            .slice(0, 3)}
        />
      </section>
    </>
  );
}
export function Courses({ route }) {
  const { catalog: c } = useData();
  let cat = route.category;
  return (
    <>
      <Intro
        title={route.title}
        description={route.description}
        crumbs={cat ? [["Courses", "/course"], [cat.name]] : undefined}
      />
      <section className="wrap section">
        {!cat && (
          <>
            <SectionTitle title="Subject areas" />
            <div className="category-grid">
              {c.categories.map((x) => (
                <CategoryCard category={x} key={x.id} />
              ))}
            </div>
          </>
        )}
        <SectionTitle
          title={cat ? cat.name + " programmes" : "All degree programmes"}
        />
        <div className="course-grid">
          {c.courses
            .filter((x) => !cat || x.category === cat.id)
            .map((x) => (
              <CourseCard course={x} key={x.id} />
            ))}
        </div>
      </section>
    </>
  );
}
export function CourseDetail({ route }) {
  const { catalog: c } = useData(),
    p = route.course;
  return (
    <>
      <Intro
        title={p.name}
        tag={p.stream + " · " + p.level}
        description={p.description}
        crumbs={[
          ["Courses", "/course"],
          [p.stream, "/course/" + p.category],
          [p.name],
        ]}
      >
        <Btn to={"/college/" + p.id}>Find colleges →</Btn>
      </Intro>
      <section className="wrap section detail-layout">
        <div className="detail-main">
          <div className="panel">
            <img className="guide-cover" alt="" src={"/assets/degrees/" + p.id + ".jpg"} />
            <h2>Programme overview</h2>
            <div className="stats-grid">
              <div>
                <strong>{p.duration} years</strong>
                <span>Typical duration (sample)</span>
              </div>
              <div>
                <strong>{p.level}</strong>
                <span>Study level</span>
              </div>
            </div>
            <p>{p.description}</p>
            <h3>Eligibility</h3>
            <p>
              {p.eligibility}. Verify requirements with the actual institution.
            </p>
            <h3>Entrance examinations</h3>
            <p>{p.exam}</p>
            <Btn to="/exam" variant="secondary">
              Browse exam guides
            </Btn>
          </div>
          <div className="panel">
            <h2>How to choose a programme</h2>
            <FAQ
              items={[
                [
                  "What should I check?",
                  "Curriculum, recognition, eligibility, full cost and student support.",
                ],
                [
                  "How can I find colleges?",
                  "Use Find colleges to explore institutions and check their official websites.",
                ],
              ]}
            />
          </div>
        </div>
        <aside className="panel">
          <h2>Explore options</h2>
          <StudyLinks course={p} />
          <Btn to={"/college/" + p.id}>Find colleges</Btn>
          <p>
            <Link to={"/course/" + p.category}>
              More {p.stream} programmes →
            </Link>
          </p>
        </aside>
      </section>
      <section className="wrap section">
        <SectionTitle title={"Explore institutions for " + p.name} description="Confirm programme availability on each official website." action={<Btn to={"/college/" + p.id}>Browse institutions</Btn>} />
      </section>
    </>
  );
}
export function Compare() {
  const [params] = useSearchParams();
  return params.get("demo") === "1" ? <DemoCompare /> : <CampusCompare />;
}
function DemoCompare() {
  const { catalog: c, compared, setComparison } = useData(),
    rows = compared
      .map((id) => c.colleges.find((x) => x.id === id))
      .filter(Boolean);
  return (
    <>
      <Intro
        title="Compare colleges"
        description="Select up to three sample institutions. Compare tuition, programmes and study options side by side."
      />
      <section className="wrap section">
        <div className="panel compare-select">
          <h2>Choose your colleges</h2>
          <div className="form-row">
            {[0, 1, 2].map((i) => (
              <label key={i}>
                College {i + 1}
                <select
                  value={compared[i] || ""}
                  onChange={(e) => {
                    let a = [...compared];
                    if (e.target.value) a[i] = e.target.value;
                    else a.splice(i, 1);
                    setComparison(a.filter(Boolean));
                  }}
                >
                  <option value="">Select a college</option>
                  {c.colleges
                    .filter(
                      (x) => !compared.includes(x.id) || compared[i] === x.id,
                    )
                    .map((x) => (
                      <option key={x.id} value={x.id}>
                        {x.name}
                      </option>
                    ))}
                </select>
              </label>
            ))}
          </div>
        </div>
        {rows.length ? (
          <div className="panel table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Details</th>
                  {rows.map((x) => (
                    <th key={x.id}>
                      <Link to={"/college-info/" + x.id}>{x.name}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Location", (x) => x.city],
                  ["Type", (x) => x.type],
                  ["Study mode", (x) => x.mode],
                  [
                    "Starting fee",
                    (x) => money(Math.min(...x.courses.map((y) => y.fee))),
                  ],
                  ["Illustrative rating", (x) => x.rating],
                  [
                    "Programmes",
                    (x) =>
                      x.courses
                        .map((y) => c.courses.find((z) => z.id === y.id)?.name)
                        .join(", "),
                  ],
                  ["Facilities", (x) => x.facilities.join(", ")],
                ].map(([l, fn]) => (
                  <tr key={l}>
                    <th>{l}</th>
                    {rows.map((x) => (
                      <td key={x.id}>{fn(x)}</td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th>Next step</th>
                  {rows.map((x) => (
                    <td key={x.id}>
                      <Btn to={"/admission/" + x.id}>Apply</Btn>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <Empty
            title="Select colleges to compare"
            description="Choose above or add colleges from search results."
          />
        )}
      </section>
    </>
  );
}
export function Exams({ route }) {
  const { catalog: c } = useData(),
    e = route.exam,
    guide = examGuides[e?.id];
  return (
    <>
      <Intro title={route.title} description={guide?.[1] || route.description} crumbs={e ? [["Exams", "/exam"], [e.name]] : undefined} />
      <section className="wrap section">
        {e ? (
          <div className="detail-layout">
            <div className="panel">
              <img className="guide-cover" alt="" src={"/assets/guides/" + e.id + ".jpg"} />
              <h2>Plan for {e.name}</h2>
              <h3>Eligibility</h3>
              <p>{e.eligibility}</p>
              <h3>Exam pattern</h3>
              <p>{e.pattern}</p>
              <h3>Preparation checklist</h3>
              <Checklist id={e.id} items={e.preparation} />
              <a className="btn" href={guide?.[2] || e.site} target="_blank" rel="noreferrer">
                Official exam website ↗
              </a>
            </div>
            <aside className="panel">
              <h2>Next steps</h2>
              <StudyLinks exam={e} />
              <Btn to="/exam" variant="secondary">
                Browse other exams
              </Btn>
              <p>Check official dates and requirements before applying.</p>
            </aside>
          </div>
        ) : (
          <div className="guide-grid exams">
            {c.exams.map((x) => (
              <article className="guide-card" key={x.id}>
                <div className="guide-photo">
                  <img src={"/assets/guides/" + x.id + ".jpg"} width="960" height="540" loading="lazy" alt="" />
                  <span>{x.stream}</span>
                </div>
                <h3>{x.name}</h3>
                <p>{x.description}</p>
                <Btn to={"/exam/" + x.id}>
                  Exam guide →
                </Btn>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
