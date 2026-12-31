import { Campus, Destination } from "./components/Institutes.jsx";
import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import { DataProvider, useData } from "./utils/context.jsx";
import { resolveRoute, brand } from "./utils/routes.js";
import { Intro, Btn } from "./components/UI.jsx";
import Home from "./pages/Home.jsx";
import {
  Directory,
  Cities,
  Listing,
  CollegeProfile,
  Courses,
  CourseDetail,
  Compare,
  Exams,
} from "./pages/Discovery.jsx";
import {
  Blogs,
  Videos,
  Learning,
  Scholarships,
  Info,
} from "./pages/Support.jsx";
import { Apply, Lookup, Auth, Advisor } from "./pages/Admissions.jsx";
import { Portal, Admin } from "./pages/Portal.jsx";
const mapping = {
  home: Home,
  institute: Campus,
  destination: Destination,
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
  sitemap: Info,
};
function Content() {
  const { catalog } = useData(),
    loc = useLocation(),
    route = catalog ? resolveRoute(loc.pathname, catalog) : null;
  useEffect(() => {
    if (!route) return;
    document.title = route.title + " | " + brand;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", route.description);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", location.origin + loc.pathname);
    window.scrollTo(0, 0);
  }, [loc.pathname, route?.title]);
  if (!catalog)
    return (
      <main className="loading">
        <h1>Loading Chagan's Education…</h1>
      </main>
    );
  const Page = mapping[route.kind];
  return (
    <Layout>
      {Page ? (
        <Page key={route.path} route={route} />
      ) : (
        <>
          <Intro
            title="Page not found"
            description="The page you are looking for is not available."
          />
          <section className="wrap section">
            <Btn to="/">Back to home →</Btn>
          </section>
        </>
      )}
    </Layout>
  );
}
export default function App({ initial }) {
  return (
    <DataProvider initial={initial}>
      <Content />
    </DataProvider>
  );
}
