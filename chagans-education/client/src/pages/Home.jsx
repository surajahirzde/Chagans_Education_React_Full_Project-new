import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useData } from "../utils/context.jsx";
import {
  Btn,
  SectionTitle,
  CollegeGrid,
  CategoryCard,
  ArticleCard,
} from "../components/UI.jsx";
export default function Home() {
  const { catalog: c } = useData(),
    navigate = useNavigate(),
    [q, setQ] = useState(""),
    [city, setCity] = useState("");
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">
              <span>✦</span> YOUR EDUCATION, YOUR WAY
            </span>
            <h1>
              Find the right college.
              <br />
              <em>Build your future.</em>
            </h1>
            <p>
              Discover programmes, compare colleges and navigate admissions with
              a little more clarity.
            </p>
            <form
              className="hero-search"
              onSubmit={(e) => {
                e.preventDefault();
                navigate("/colleges?" + new URLSearchParams({ q, city }));
              }}
            >
              <label className="search-input">
                <span>⌕</span>
                <input
                  aria-label="Search colleges and courses"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="College, course or keyword"
                />
              </label>
              <select
                aria-label="Location"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              >
                <option value="">All cities</option>
                {c.cities.map((x) => (
                  <option value={x.id} key={x.id}>
                    {x.name}
                  </option>
                ))}
              </select>
              <button className="btn">Search →</button>
            </form>
            <div className="hero-links">
              <span>Popular:</span>
              {["btech", "mba", "bca", "bba"].map((id) => (
                <Link key={id} to={"/college/" + id}>
                  {c.courses.find((x) => x.id === id)?.name}
                </Link>
              ))}
            </div>
            <div className="hero-trust">
              <span>✓ Explore for free</span>
              <span>✓ Compare side by side</span>
              <span>✓ Get guidance</span>
            </div>
          </div>
          <div className="hero-visual">
            <img
              className="hero-image"
              src="/assets/hero.webp"
              alt="Students enjoying an open campus"
            />
            <div className="hero-float">
              <span className="hero-float-icon">↗</span>
              <div>
                <strong>Make informed choices</strong>
                <p>One step closer to your goals.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="wrap home-stats">
        {[
          [c.colleges.length, "Sample colleges"],
          [c.courses.length, "Degree programmes"],
          [c.cities.length, "Cities to explore"],
          [c.categories.length, "Study areas"],
        ].map(([n, t]) => (
          <div key={t}>
            <strong>{n}</strong>
            <span>{t}</span>
          </div>
        ))}
      </div>
      <section className="section wrap">
        <SectionTitle
          tag="Discover your interests"
          title="What would you like to study?"
          description="Explore degree pathways by subject."
          action={
            <Btn to="/course" variant="secondary">
              All courses →
            </Btn>
          }
        />
        <div className="category-grid">
          {c.categories.slice(0, 12).map((x, i) => (
            <CategoryCard key={x.id} category={x} index={i} />
          ))}
        </div>
      </section>
      <section className="section section-tint">
        <div className="wrap">
          <SectionTitle
            tag="Find your fit"
            title="Explore featured institutions"
            description="Illustrative college profiles to help you discover the tools."
            action={
              <Btn to="/colleges" variant="secondary">
                View all colleges →
              </Btn>
            }
          />
          <CollegeGrid
            rows={c.colleges.filter((x) => x.featured).slice(0, 6)}
          />
        </div>
      </section>
      <section className="section wrap">
        <SectionTitle
          tag="Find colleges near you"
          title="Choose your study destination"
          action={
            <Btn to="/cities" variant="secondary">
              All cities →
            </Btn>
          }
        />
        <div className="city-grid">
          {c.cities.slice(0, 12).map((x, i) => (
            <Link
              className="city-card"
              key={x.id}
              to={"/college-search-by-location/" + x.id}
            >
              <span className={"city-icon tint-" + (i % 5)}>⌖</span>
              <h3>{x.name}</h3>
              <p>
                {c.colleges.filter((y) => y.city === x.name).length} sample
                colleges
              </p>
              <span className="text-link">Explore →</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="wrap section advisor-banner">
        <div className="advisor-copy">
          <span className="eyebrow">A smarter start</span>
          <h2>Not sure where to begin?</h2>
          <p>
            Tell us what you want to study, your preferences and budget. Our
            guided advisor will show matching options.
          </p>
          <Btn to="/ai">Try the smart advisor →</Btn>
        </div>
        <img
          src="/assets/campus.webp"
          alt="Modern university campus"
          loading="lazy"
        />
      </section>
      <section className="section wrap">
        <SectionTitle
          title="Your next steps"
          description="Tools for every stage of the education journey."
        />
        <div className="feature-grid">
          {[
            [
              "/common-application-form",
              "One application, multiple options",
              "Choose up to five sample colleges in one form.",
              "▤",
            ],
            [
              "/compare",
              "Compare with confidence",
              "See programmes, fees and study modes together.",
              "⇄",
            ],
            [
              "/scholarship",
              "Explore funding options",
              "Discover illustrative scholarship opportunities.",
              "✦",
            ],
            [
              "/online-courses",
              "Study on your terms",
              "Explore online programmes and free learning.",
              "⌘",
            ],
          ].map(([to, t, p, i]) => (
            <Link className="panel feature-card" to={to} key={to}>
              <span className="category-icon tint-1">{i}</span>
              <h3>{t}</h3>
              <p>{p}</p>
              <span className="text-link">Explore →</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section section-tint">
        <div className="wrap">
          <SectionTitle
            title="Guidance for your journey"
            description="Practical tips for planning your education."
            action={
              <Btn to="/blogs" variant="secondary">
                All articles →
              </Btn>
            }
          />
          <div className="article-grid">
            {c.articles.slice(0, 3).map((a, i) => (
              <ArticleCard key={a.id} article={a} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
