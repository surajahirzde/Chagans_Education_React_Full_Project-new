import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { slug } from "../utils/routes.js";
import { money } from "../utils/api.js";
import records from "../institutes.json";
import { Intro, Btn, SectionTitle } from "./UI.jsx";
import { useData } from "../utils/context.jsx";

export const institutes = records;
export const destinations = [...new Set(records.map(x => x.city))].sort().map(name => ({
  photo: records.find(x => x.city === name).image,
  name, id: name.toLowerCase().replaceAll(" ", "-"),
  count: records.filter(x => x.city === name).length,
}));
const groups = [...new Set(records.map(x => x.group))];
const highlights = ["42", "28", "31", "1", "45", "13"].map(id =>
  records.find(x => x.image === "/assets/institutes/" + id + ".jpg")
);
const fields = {
  engineering: ["IIT","NIT","IIIT"], management: ["IIM"], law: ["Law"],
  computer: ["IIIT","IIT","NIT"], medical: ["Medical"], science: ["Science","IIT"],
  biotechnology: ["Science","IIT"], finance: ["IIM"], nursing: ["Medical"],
};
export function InstituteGrid({ rows = highlights }) {
  return <div className="college-grid">
    {rows.map(x => <article className="college-card institute" key={x.url}>
      {x.image && <Link to={"/institute/" + x.id} className="college-banner">
        <img loading="lazy" width="840" height="420" src={x.image} alt={x.name + " — official photograph"} />
      </Link>}
      <div className="college-body">
        <span className="eyebrow">{x.group} · {x.city}</span>
        <h3><Link to={"/institute/" + x.id}>{x.name}</Link></h3>
        <a className="text-link" href={x.url} target="_blank" rel="noopener noreferrer">
          {new URL(x.url).hostname.replace(/^www\./, "")} ↗
        </a>
        <CampusActions item={x} />
      </div>
    </article>)}
  </div>;
}

export function OfficialListing({ route }) {
  const { catalog, shortlist } = useData();
  const [params, setParams] = useSearchParams();
  const course = catalog.courses.find(x => x.id === route.preset?.course);
  const subject = course?.category || route.preset?.category;
  const query = params.get("q") || "";
  const city = params.get("city") ?? route.city?.id ?? "";
  const group = params.get("group") || "";
  const search = query.trim().toLowerCase();
  const courseMatches = search.length >= 2 ? catalog.courses.filter(x =>
    [x.name, x.stream].some(v => v.toLowerCase().replaceAll(".", "").includes(search.replaceAll(".", "")))
  ).slice(0, 6) : [];
  const matches = [...records].sort((a,b) => Number(!!b.image) - Number(!!a.image)).filter(x => {
    const text = [x.group, x.name, x.city, x.url].join(" ").toLowerCase();
    return (!city || x.city.toLowerCase().replaceAll(" ", "-") === city)
      && (!group || group === x.group)
      && (!subject || !fields[subject] || fields[subject].includes(x.group))
      && query.toLowerCase().trim().split(/\s+/).every(word => groups.some(g => g.toLowerCase() === word) ? x.group.toLowerCase() === word : text.includes(word));
  });
  function update(key, value) {
    const next = new URLSearchParams(params);
    next.set(key, value);
    setParams(next, { replace: true });
  }
  return <>
    <Intro title={subject && fields[subject] ? "Institutes to explore for " + (course?.name || catalog.categories.find(x => x.id === subject)?.name) : "Find colleges"}
      description={(subject && !fields[subject] ? "Showing all groups because programme availability is unconfirmed. " : subject ? "These are starting points for your search. Programme availability is unconfirmed. " : "") + "Check programmes, fees and admission dates on each institution’s official website."} />
    <section className="wrap section">
      <div className="institute-filters">
        <input aria-label="Institute search" placeholder="Institute name or keyword" value={query} onChange={e => update("q", e.target.value)} />
        <select aria-label="Location" value={city} onChange={e => update("city", e.target.value)}>
          <option value="">All locations</option>
          {destinations.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
        <select aria-label="Institute group" value={group} onChange={e => update("group", e.target.value)}>
          <option value="">All groups</option>
          {groups.map(g => <option key={g}>{g}</option>)}
        </select>
        <Link className="btn secondary" to="/colleges">Reset</Link>
      </div>
      {courseMatches.length > 0 && <div className="course-suggestions"><strong>Matching course guides</strong>
        {courseMatches.map(x => <Link key={x.id} to={"/courses/" + x.id}>{x.name} &rarr;</Link>)}</div>}
      <p aria-live="polite">{matches.length} {matches.length === 1 ? "institution" : "institutions"}</p>
      {shortlist.length > 0 && <div className="compare-strip"><Link to="/compare">Compare selected ({shortlist.length}/3) &rarr;</Link></div>}
      {!matches.length && <div className="panel"><h2>No matching colleges</h2><p>Try another city or search by a shorter name.</p><Btn to="/colleges">Show all colleges</Btn></div>}
      <InstituteGrid rows={matches} />
      <p className="section"><Link className="text-link" to="/colleges?demo=1">Try filters and comparison with fictional demo records →</Link></p>
    </section>
  </>;
}

function CampusActions({ item, detail = false }) {
  const { saved, save, user, shortlist, chooseInstitutes } = useData();
  const [busy, setBusy] = useState(false);
  const selected = shortlist.includes(item.id);
  const bookmarked = saved.includes(item.id);
  return <div className="campus-tools">
    <Btn variant="small" to={detail ? "/compare" : "/institute/" + item.id}>
      {detail ? "Compare (" + shortlist.length + ")" : "View profile"}
    </Btn>
    {user ? <button className="text-link" disabled={busy} aria-pressed={bookmarked}
      onClick={async () => {
        setBusy(true);
        try { await save(item.id); } catch { /* The data provider shows the error. */ }
        finally { setBusy(false); }
      }}>{bookmarked ? "Saved ✓" : "Save"}</button> :
      <Link className="text-link" to="/login" title="Sign in to save colleges">Sign in to save</Link>}
    {!selected && shortlist.length >= 3 ? <Link to="/compare">Edit comparison</Link> :
      <label><input type="checkbox" checked={selected} onChange={() => chooseInstitutes(
        selected ? shortlist.filter(id => id !== item.id) : [...shortlist, item.id]
      )} /> Compare</label>}
  </div>;
}

function Resources({ item }) {
  const map = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(item.name + " " + item.city + " India");
  return <div className="resource-list">
    <a href={item.url} target="_blank" rel="noreferrer">Official website ↗</a>
    {item.academicUrl && <a href={item.academicUrl} target="_blank" rel="noreferrer">
      {/admission/i.test(item.academicUrl) ? "Admissions" : "Academics"} ↗</a>}
    <a href={map} target="_blank" rel="noreferrer">Find on Google Maps ↗</a>
    <Link to={"/destination/" + slug(item.city)}>Study in {item.city} →</Link>
  </div>;
}

export function Campus({ route: { institute: item } }) {
  const related = records.filter(x => x.id !== item.id && (x.group === item.group || x.city === item.city))
    .sort((a,b) => Number(b.city === item.city) - Number(a.city === item.city)).slice(0,3);
  return <>
    <Intro title={item.name} tag={item.group + " · " + item.city}
      crumbs={[["Colleges","/colleges"],[item.city,"/destination/" + slug(item.city)],[item.name]]}>
      <CampusActions item={item} detail />
    </Intro>
    <section className="wrap section detail-layout">
      <div className="detail-main">
        <a href={item.source} className="campus-cover" target="_blank" rel="noreferrer">
          <img src={item.image} alt={item.name} /><span>Photo source ↗</span>
        </a>
        <div className="panel">
          <h2>Before you apply</h2>
          <p>Open the official website for {item.name}. Find the prospectus for your entry year and check that it names the campus you want.</p>
          <ol className="planning-steps">
            <li><strong>Choose a programme.</strong> Check required subjects, qualifying marks and any entrance test or portfolio requirements.</li>
            <li><strong>Check each deadline.</strong> Note the exam registration, institute application and counselling dates separately.</li>
            <li><strong>Calculate the full cost.</strong> Include tuition, deposit, housing and travel. Check which charges are refundable.</li>
          </ol>
          <div className="campus-tools"><Btn to="/course">Course guides</Btn><Btn to="/exam" variant="secondary">Entrance exams</Btn></div>
        </div>
      </div>
      <aside className="panel sticky-panel">
        <h2>Campus links</h2><Resources item={item} />
        <p>Submit applications and payments only through the institution’s official channels.</p>
        <Link className="text-link" to="/scholarship">Explore funding →</Link>
      </aside>
    </section>
    {related.length > 0 && <section className="wrap section"><SectionTitle title="Other institutions to explore" /><InstituteGrid rows={related} /></section>}
  </>;
}

export function Destination({ route }) {
  const rows = records.filter(x => x.city === route.city);
  return <>
    <Intro title={route.title} crumbs={[["Locations","/cities"],[route.city]]}
      description={rows.length + (rows.length === 1 ? " institution" : " institutions") + " in this directory. Open a profile for the official website and directions."} />
    <section className="wrap section">
      <InstituteGrid rows={rows} />
      <div className="panel visit-panel">
        <h2>Planning a visit to {route.city}?</h2>
        <p>Confirm the campus entrance and visitor hours before booking travel. Ask about hostel availability, then compare the commute from nearby accommodation during class hours.</p>
        <div className="campus-tools"><Btn to="/compare">Compare costs</Btn><Btn to="/cities" variant="secondary">Other locations</Btn></div>
      </div>
    </section>
  </>;
}

function CostEstimate({ item }) {
  const [tuition, setTuition] = useState("");
  const [living, setLiving] = useState("");
  const valid = [tuition,living].every(v => v !== "" && Number(v) >= 0 && Number.isFinite(Number(v) * 12));
  return <div className="cost-estimate">
    <label>Annual tuition (₹)<input type="number" min="0" value={tuition} onChange={e => setTuition(e.target.value)} /></label>
    <label>Monthly living costs (₹)<input type="number" min="0" value={living} onChange={e => setLiving(e.target.value)} /></label>
    <output aria-label={"Estimated yearly cost at " + item.name}>{valid ? money(+tuition + 12 * living) + " / year" : "Enter both amounts"}</output>
  </div>;
}

export function CampusCompare() {
  const { shortlist, chooseInstitutes, saved } = useData();
  const rows = shortlist.map(id => records.find(x => x.id === id)).filter(Boolean);
  const options = records.filter(x => !shortlist.includes(x.id)).sort((a,b) =>
    Number(saved.includes(b.id)) - Number(saved.includes(a.id)) || a.name.localeCompare(b.name));
  return <>
    <Intro title="Compare colleges" description="Choose up to three institutions. Enter your own estimates to compare tuition and 12 months of living costs. Amounts stay on this page." />
    <section className="wrap section">
      <div className="institute-filters">
        {rows.length < 3 && <select aria-label="Add institution" value="" onChange={e => chooseInstitutes([...shortlist,e.target.value])}>
          <option value="">Add an institution</option>
          {options.map(x => <option key={x.id} value={x.id}>{saved.includes(x.id) ? "★ " : ""}{x.name}</option>)}
        </select>}
        <Btn to="/colleges" variant="secondary">Browse directory</Btn>
        {!!rows.length && <button className="text-link" onClick={() => chooseInstitutes([])}>Clear all</button>}
      </div>
      {!rows.length && <SectionTitle title="Start with a featured institution" description="Tick Compare on a card or add an institution above." />}
      {!rows.length ? <InstituteGrid /> : <div className="college-grid cost-grid">
        {rows.map(x => <article className="college-card" key={x.id}>
          <img className="comparison-img" src={x.image} alt="" />
          <div className="college-body">
            <span className="eyebrow">{x.group} · {x.city}</span>
            <h3><Link to={"/institute/" + x.id}>{x.name}</Link></h3>
            <CostEstimate item={x} /><Resources item={x} />
            <button className="text-link" onClick={() => chooseInstitutes(shortlist.filter(id => id !== x.id))}>Remove from comparison</button>
          </div>
        </article>)}
      </div>}
    </section>
  </>;
}

export function DirectoryAdvisor() {
  const { catalog } = useData();
  const [params, setParams] = useSearchParams();
  const subject = params.get("subject") || "";
  const level = params.get("level") || "";
  const place = params.get("place") || "";
  const tracks = catalog.courses.filter(x => (!subject || x.category === subject) && (!level || x.level === level));
  const candidates = records.filter(x => (!subject || !fields[subject] || fields[subject].includes(x.group))
    && (!place || slug(x.city) === place));
  function select(field, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(field, value);
    else next.delete(field);
    if (field === "subject") next.delete("level");
    setParams(next, {replace:true});
  }
  const levels = [...new Set(catalog.courses.filter(x => !subject || x.category === subject).map(x => x.level))];
  return <>
    <Intro title="Smart college advisor" tag="Study planner"
      description="Choose a subject to see degree guides. Narrow your campus search by location, then compare your shortlist." />
    <section className="wrap section">
      <div className="panel advisor-options">
        <div className="institute-filters">
          <label>Subject<select value={subject} onChange={e => select("subject", e.target.value)}>
            <option value="">All subjects</option>
            {catalog.categories.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select></label>
          <label>Degree level<select value={level} onChange={e => select("level",e.target.value)}>
            <option value="">All levels</option>{levels.map(x => <option key={x}>{x}</option>)}
          </select></label>
          <label>Preferred location<select value={place} onChange={e => select("place",e.target.value)}>
            <option value="">All locations</option>{destinations.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select></label>
          <button className="text-link" onClick={() => setParams({})}>Clear filters</button>
        </div>
        <h3>{tracks.length} degree guides</h3>
        <div className="course-suggestions">{tracks.slice(0,10).map(x =>
          <Link key={x.id} to={"/courses/" + x.id}>{x.name} →</Link>)}
          {tracks.length > 10 && <Link to="/course">All subjects →</Link>}
        </div>
      </div>
      <SectionTitle title="Campuses to research" action={<Btn to="/compare">Compare costs</Btn>}
        description={fields[subject] ? "Showing related institute groups by location. Confirm the exact degree and entry requirements on each official website." :
          "Showing the location directory. The level and subject filters apply to the degree guides above."} />
      {candidates.length ? <InstituteGrid rows={candidates.slice(0,6)} /> :
        <div className="notice">No matching campus in this directory. <button className="text-link" onClick={() => select("place","")}>Search all locations</button></div>}
      <div className="campus-tools">
        <Btn to={(fields[subject] ? "/college/" + subject : "/colleges") + (place ? "?city=" + place : "")}>Browse directory</Btn>
        <Link className="text-link" to="/ai?demo=1">Practise with sample fees and fictional profiles →</Link>
      </div>
    </section>
  </>;
}
