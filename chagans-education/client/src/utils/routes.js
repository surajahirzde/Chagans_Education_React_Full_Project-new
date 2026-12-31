import institutes from "../institutes.json";
// Central, data-driven route map. Add records in server/data/catalog.json.
export const brand = "Chagan's Education";
export const slug = (x) =>
  String(x || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const compact = (x) =>
  String(x || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
const decoded = (x) => {
  try {
    return decodeURIComponent(x);
  } catch {
    return x;
  }
};
export const cityAliases = {
  allahabad: "prayagraj",
  bangalore: "bengaluru",
  gurgaon: "gurugram",
};
export const categoryAliases = {
  it: "computer",
  hotel: "hotel-management",
  computers: "computer",
  medical: "medical",
  engineering: "engineering",
};
export const courseAliases = {
  btechbe: "btech",
  bebtech: "btech",
  be: "btech",
  mbapgdm: "mba",
  bballb: "bballb",
  bpharma: "bpharm",
  mpharma: "mpharm",
  mph: "mph",
  bscmsc: "bsc-msc",
  btechmtech: "btech-mtech",
};
export const findCity = (data, key) => {
  const s = cityAliases[slug(key)] || slug(key);
  return data.cities.find((x) => x.id === s);
};
export const findCategory = (data, key) => {
  const s = categoryAliases[slug(key)] || slug(key);
  return data.categories.find((x) => x.id === s);
};
export const findCourse = (data, key) => {
  const s = courseAliases[compact(key)] || compact(key);
  return data.courses.find(
    (x) => compact(x.id) === compact(s) || compact(x.name) === compact(s),
  );
};
export const portalPages = [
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
  ["logout", "Sign out"],
];
export const adminPages = [
  ["overview", "Overview"],
  ["applications", "Applications"],
  ["inquiries", "Enquiries"],
  ["students", "Students"],
  ["colleges", "Colleges"],
  ["courses", "Courses"],
  ["scholarships", "Scholarships"],
  ["reports", "Reports"],
  ["payments", "Demo receipts"],
  ["newsletters", "Newsletter"],
];
export const staticPages = {
  "/": [
    "home",
    "Find your future",
    "Discover colleges, compare programmes and plan your next step.",
  ],
  "/college": [
    "directory",
    "Explore colleges",
    "Explore college collections, courses, cities and application options.",
  ],
  "/colleges": [
    "listing",
    "Find colleges",
    "Find official institute websites by name, group or location.",
  ],
  "/cities": [
    "cities",
    "Explore cities",
    "Explore institutions across India.",
  ],
  "/course": [
    "courses",
    "Explore courses",
    "Browse subject areas and degree programmes.",
  ],
  "/courses": [
    "courses",
    "Explore courses",
    "Browse subject areas and degree programmes.",
  ],
  "/exam": [
    "exams",
    "Entrance exams",
    "Plan your entrance examination journey.",
  ],
  "/exams": [
    "exams",
    "Entrance exams",
    "Plan your entrance examination journey.",
  ],
  "/scholarship": [
    "scholarships",
    "Scholarships",
    "Explore fictional examples of education funding.",
  ],
  "/scholarships": [
    "scholarships",
    "Scholarships",
    "Explore fictional examples of education funding.",
  ],
  "/blogs": [
    "blogs",
    "Insights & guides",
    "Read original student resources and career guidance.",
  ],
  "/blog": [
    "blogs",
    "Insights & guides",
    "Read original student resources and career guidance.",
  ],
  "/videos": [
    "videos",
    "Video guides",
    "Watch original silent walkthroughs of the demo platform.",
  ],
  "/online-courses": [
    "learning",
    "Online programmes",
    "Explore online, dual and free learning pathways.",
  ],
  "/dual-degree": [
    "learning",
    "Dual degree pathways",
    "Explore additional learning options.",
  ],
  "/free-courses": [
    "learning",
    "Free learning",
    "Explore sample self-paced introductions.",
  ],
  "/ai": [
    "advisor",
    "Smart college advisor",
    "Get transparent rule-based college recommendations.",
  ],
  "/advisor": [
    "advisor",
    "Smart college advisor",
    "Get transparent rule-based college recommendations.",
  ],
  "/common-application-form": [
    "apply",
    "Common Application Form",
    "Select up to five colleges and choose a programme at each.",
  ],
  "/apply": [
    "apply",
    "Common Application Form",
    "Select up to five colleges and choose a programme at each.",
  ],
  "/admission": [
    "apply",
    "Admission enquiry",
    "Submit a local demo admission enquiry.",
  ],
  "/direct-admission": [
    "apply",
    "Direct admission",
    "Create a demo admission application and simulated receipt.",
  ],
  "/caf-details": [
    "lookup",
    "Track application",
    "Look up a demo application using its reference and email.",
  ],
  "/compare": [
    "compare",
    "Compare colleges",
    "Compare up to three institutions by location, academic resources and estimated costs.",
  ],
  "/contact": [
    "contact",
    "Contact & counselling",
    "Send a local demo question to the admissions team.",
  ],
  "/about": [
    "about",
    "About Chagan’s Education",
    "Learn about the original demo platform.",
  ],
  "/help": [
    "help",
    "Help centre",
    "Find answers and support for using the platform.",
  ],
  "/report": [
    "report",
    "Report a problem",
    "Report a demo issue to the support team.",
  ],
  "/privacy-policy": [
    "policy",
    "Privacy policy",
    "Understand local demo data and privacy.",
  ],
  "/privacy": [
    "policy",
    "Privacy policy",
    "Understand local demo data and privacy.",
  ],
  "/terms-and-conditions": [
    "policy",
    "Terms & conditions",
    "Demo usage terms and limitations.",
  ],
  "/refund-policy": [
    "policy",
    "Refund policy",
    "No money is charged by this demonstration.",
  ],
  "/copyright": [
    "policy",
    "Copyright",
    "Original assets and content information.",
  ],
  "/image-credits": [
    "policy",
    "Image credits",
    "Information about generated and original site assets.",
  ],
  "/sitemap": [
    "sitemap",
    "Sitemap",
    "Explore all public pages and directory URLs.",
  ],
  "/login": [
    "login",
    "Sign in",
    "Sign in to the student or administrator portal.",
  ],
  "/register": [
    "register",
    "Create an account",
    "Create a test student account.",
  ],
  "/forgot-password": [
    "forgot",
    "Account recovery",
    "Request local demo support for account recovery.",
  ],
  "/user-dashboard": [
    "portal",
    "Student dashboard",
    "Manage your demo education journey.",
  ],
  "/dashboard": [
    "portal",
    "Student dashboard",
    "Manage your demo education journey.",
  ],
  "/admin": [
    "admin",
    "Administrator dashboard",
    "Manage demo catalogue and admission records.",
  ],
};
export function resolveRoute(path, data) {
  const p = path.replace(/\/+$/, "") || "/",
    parts = p.split("/").filter(Boolean).map(decoded),
    [a, b, d, e] = parts;
  const make = (kind, title, description, extra = {}) => ({
    kind,
    title,
    description,
    path: p,
    status: 200,
    ...extra,
  });
  if (a === "institute" && parts.length === 2) {
    const institute = institutes.find(x => x.id === b);
    if (institute) return make("institute", institute.name, "Explore " + institute.name + ", official resources and campus location.", { institute });
  }
  if (a === "destination" && parts.length === 2) {
    const city = institutes.find(x => slug(x.city) === b)?.city;
    if (city) return make("destination", "Study in " + city, "Compare institutions and plan a campus visit in " + city + ".", { city });
  }
  if (staticPages[p]) {
    let [kind, title, description] = staticPages[p];
    return make(
      kind,
      title,
      description,
      kind === "portal"
        ? { tab: "dashboard", private: true }
        : kind === "admin"
          ? { tab: "overview", private: true }
          : ["login", "register", "forgot"].includes(kind)
            ? { private: true }
            : {},
    );
  }
  if (a === "college-search-by-location" && parts.length === 2) {
    const city = findCity(data, b);
    if (city)
      return make("city", "Colleges in " + city.name, city.description, {
        city,
      });
  }
  if (a === "college" && parts.length === 2) {
    const city = findCity(data, b),
      course = findCourse(data, b),
      category = findCategory(data, b);
    if (city)
      return make("city", "Colleges in " + city.name, city.description, {
        city,
      });
    if (course)
      return make(
        "listing",
        "Explore institutions for " + course.name,
        course.description,
        { preset: { course: course.id } },
      );
    if (category)
      return make(
        "listing",
        category.name + " institutions",
        category.description,
        { preset: { category: category.id } },
      );
  }
  if (
    ["college-info", "college-details", "colleges"].includes(a) &&
    parts.length >= 2 &&
    parts.length <= 3
  ) {
    let college = data.colleges.find((x) => x.id === slug(b));
    if (
      college &&
      (!d ||
        [
          "overview",
          "courses",
          "gallery",
          "reviews",
          "faqs",
          "admission",
          "brochure",
          "placements",
        ].includes(d))
    )
      return make(
        "college",
        college.name + (d ? " — " + d : ""),
        college.description,
        { college, tab: d || "overview" },
      );
  }
  if (a === "course" && parts.length === 2) {
    const category = findCategory(data, b);
    if (category)
      return make(
        "category",
        category.name + " courses",
        category.description,
        { category },
      );
    const course = findCourse(data, b);
    if (course)
      return make("course", course.name, course.description, { course });
  }
  if (
    (a === "course" && parts.length === 3) ||
    (a === "courses" && parts.length === 2)
  ) {
    let course = findCourse(data, a === "course" ? d : b);
    if (
      course &&
      (a === "courses" || findCategory(data, b)?.id === course.category)
    )
      return make(
        "course",
        course.name + " — " + course.stream,
        course.description,
        { course },
      );
  }
  if (["exam", "exams"].includes(a) && parts.length === 2) {
    const exam = data.exams.find((x) => x.id === slug(b));
    if (exam)
      return make("exam", exam.name + " — exam guide", exam.description, {
        exam,
      });
  }
  if (
    ["scholarship", "scholarships"].includes(a) &&
    parts.length >= 2 &&
    parts.length <= 3
  ) {
    let scholarship = data.scholarships.find((x) => x.id === slug(b));
    if (scholarship && (!d || d === "apply"))
      return make(
        d ? "scholarship-apply" : "scholarship",
        scholarship.name,
        scholarship.description,
        { scholarship },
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
    if (
      learning &&
      (!d ||
        (d === "lesson" &&
          Number.isInteger(Number(e)) &&
          Number(e) >= 0 &&
          Number(e) < learning.lessons.length))
    )
      return make(
        d ? "lesson" : "learning-detail",
        learning.name,
        learning.description,
        { learning, lesson: d ? Number(e) : null },
      );
  }
  if (["admission", "direct-admission"].includes(a) && parts.length === 2) {
    let college = data.colleges.find((x) => x.id === slug(b));
    if (college)
      return make(
        "apply",
        a === "admission" ? "Admission enquiry" : "Direct admission",
        college.description,
        { college },
      );
  }
  if (a === "caf-details" && parts.length === 2)
    return make(
      "lookup",
      "Application " + b,
      "Track a local demo application.",
      { reference: b, private: true },
    );
  if (
    a === "user-dashboard" &&
    parts.length === 2 &&
    portalPages.some((x) => x[0] === b)
  )
    return make(
      "portal",
      portalPages.find((x) => x[0] === b)[1],
      "Manage your demo student account.",
      { tab: b, private: true },
    );
  if (
    a === "admin" &&
    parts.length >= 2 &&
    parts.length <= 3 &&
    adminPages.some((x) => x[0] === b) &&
    (!d || ["colleges", "courses"].includes(b))
  )
    return make(
      "admin",
      adminPages.find((x) => x[0] === b)[1],
      "Manage local demo records.",
      { tab: b, edit: d, private: true },
    );
  return {
    kind: "not-found",
    title: "Page not found",
    description: "The requested page does not exist.",
    path: p,
    status: 404,
    private: true,
  };
}
export function allPublicPaths(data) {
  return [
    ...new Set([
      ...Object.entries(staticPages)
        .filter(
          ([p, [type]]) =>
            !["admin", "portal", "login", "register", "forgot"].includes(type),
        )
        .map(([p]) => p),
      ...institutes.flatMap(x => ["/institute/" + x.id, "/destination/" + slug(x.city)]),
      ...data.cities.map((x) => "/college-search-by-location/" + x.id),
      ...data.categories.flatMap((x) => [
        "/course/" + x.id,
        "/college/" + x.id,
      ]),
      ...data.courses.flatMap((x) => [
        "/courses/" + x.id,
        "/college/" + x.id,
        "/course/" + x.category + "/" + x.id,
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
          "placements",
        ].map((t) => "/college-info/" + x.id + "/" + t),
      ]),
      ...data.exams.map((x) => "/exam/" + x.id),
      ...data.scholarships.flatMap((x) => [
        "/scholarship/" + x.id,
        "/scholarship/" + x.id + "/apply",
      ]),
      ...data.articles.map((x) => "/blogs/" + x.id),
      ...data.videos.map((x) => "/videos/" + x.id),
      ...data.learning.flatMap((x) => [
        "/learning/" + x.id,
        ...x.lessons.map((_, i) => "/learning/" + x.id + "/lesson/" + i),
      ]),
    ]),
  ];
}
