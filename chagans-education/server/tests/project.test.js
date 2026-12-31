import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  render,
  resolveRoute,
  allPublicPaths,
  portalPages,
  adminPages,
} from "../../client/dist-server/entry-server.js";
const dir = path.dirname(fileURLToPath(import.meta.url)),
  catalog = JSON.parse(readFileSync(path.join(dir, "../data/catalog.json"))),
  temp = mkdtempSync(path.join(tmpdir(), "chagans-test-")),
  port = 3199,
  base = "http://127.0.0.1:" + port;
let proc,
  student = "",
  admin = "",
  app,
  receipt,
  scholarship,
  college = catalog.colleges[0],
  programme = college.courses[0].id;
const sample = {
  name: "Demo Student",
  email: "student@example.test",
  phone: "0000000000",
  consent: true,
};
async function api(p, body, cookie = "") {
  let res = await fetch(base + "/api/" + p, {
    method: body === undefined ? "GET" : "POST",
    headers: {
      ...(cookie ? { Cookie: cookie } : {}),
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return {
    status: res.status,
    body: await res.json(),
    cookie: res.headers.get("set-cookie")?.split(";")[0],
  };
}
before(async () => {
  proc = spawn(process.execPath, [path.join(dir, "../index.js")], {
    env: {
      ...process.env,
      PORT: String(port),
      DATA_FILE: path.join(temp, "db.json"),
      NODE_ENV: "test",
      ADMIN_PASSWORD: "ChagansDemo2026!",
    },
    stdio: "ignore",
  });
  for (let i = 0; i < 100; i++) {
    try {
      if ((await fetch(base + "/api/health")).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 100));
  }
  throw Error("Test server did not start");
});
after(() => {
  proc?.kill();
  rmSync(temp, { recursive: true, force: true });
});
test("Every public route resolves and renders; internal anchors point to implemented URLs", () => {
  let paths = allPublicPaths(catalog),
    count = 0;
  assert.ok(paths.length > 900);
  for (let p of paths) {
    assert.equal(resolveRoute(p, catalog).status, 200, p);
    const h = render(p, { catalog, user: null, saved: [] });
    assert.ok(h.includes("<h1"), p);
    count++;
    for (const asset of h.matchAll(/src="(\/assets\/[^"]+)"/g)) {
      assert.ok(existsSync(path.join(dir, "../../client/dist", asset[1])), p + " missing " + asset[1]);
    }
    for (const m of h.matchAll(/href="(\/[^"#?]*)(?:\?[^"]*)?"/g)) {
        let url = m[1];
        if (url.startsWith("/assets/") || url.startsWith("/brochure/"))
          continue;
        assert.equal(resolveRoute(url, catalog).status, 200, p + " → " + url);
    }
  }
  for (let [id] of portalPages)
    assert.equal(resolveRoute("/user-dashboard/" + id, catalog).status, 200);
  for (let [id] of adminPages)
    assert.equal(resolveRoute("/admin/" + id, catalog).status, 200);
  console.log(
    paths.length +
      " public URLs rendered. " +
      portalPages.length +
      " student and " +
      adminPages.length +
      " admin sections resolved.",
  );
});
test("HTTP deep links, SEO, static video, brochure, 404", async () => {
  for (const p of [
    "/",
    "/college-search-by-location/delhi",
    "/college/mba",
    "/course/engineering/btech",
    "/college-info/" + college.id + "/reviews",
    "/common-application-form",
    "/admin/courses",
    "/user-dashboard/change-password",
    "/ai",
  ]) {
    const r = await fetch(base + p);
    assert.equal(r.status, 200, p);
    let html = await r.text();
    assert.match(html, /<h1/);
    assert.match(html, /name="description"/);
    assert.match(html, /rel="canonical"/);
    assert.match(html, /id="initial-data"/);
  }
  assert.equal((await fetch(base + "/not-real")).status, 404);
  assert.match(await (await fetch(base + "/sitemap.xml")).text(), /<urlset/);
  assert.match(await (await fetch(base + "/robots.txt")).text(), /Sitemap:/);
  assert.equal((await fetch(base + "/brochure/" + college.id)).status, 200);
  const v = await fetch(
    base + "/assets/videos/" + catalog.videos[0].id + ".mp4",
    { headers: { Range: "bytes=0-100" } },
  );
  assert.equal(v.status, 206);
  assert.equal((await v.arrayBuffer()).byteLength, 101);
});
test("Catalog filters, advisor, authorization", async () => {
  const c = await api("colleges?city=delhi&max=200000");
  assert.equal(c.status, 200);
  assert.ok(
    c.body.colleges.every(
      (x) => x.city === "Delhi" && x.courses.some((y) => y.fee <= 200000),
    ),
  );
  assert.equal((await api("portal")).status, 401);
  assert.equal((await api("admin")).status, 403);
  const a = await api("advisor", { category: "engineering", max: 200000 });
  assert.ok(a.body.matches.every((x) => x.fee <= 200000));
});
test("Register, save, profile, review and progress", async () => {
  const a = await api("register", { ...sample, password: "TestStudent2026!" });
  assert.equal(a.status, 201);
  assert.equal(a.cookie, undefined);
  assert.equal(a.body.user, undefined);
  student = (await api("login", { phone: sample.phone, password: "TestStudent2026!" })).cookie;
  assert.ok(student);
  const real = "campus-iitd";
  assert.equal((await api("save", {college: real}, student)).body.saved, true);
  assert.ok((await api("portal", undefined, student)).body.saved.includes(real));
  assert.equal((await api("save", {college: real}, student)).body.saved, false);
  assert.equal(
    (await api("me", undefined, student)).body.user.email,
    sample.email,
  );
  assert.equal(
    (await api("save", { college: college.id }, student)).body.saved,
    true,
  );
  assert.equal(
    (
      await api(
        "profile",
        { name: "Updated Student", phone: sample.phone, city: "Delhi" },
        student,
      )
    ).status,
    200,
  );
  assert.equal(
    (
      await api(
        "reviews",
        {
          college: college.id,
          rating: 4,
          comment: "An illustrative test review.",
        },
        student,
      )
    ).status,
    201,
  );
  assert.equal(
    (await api("reviews?college=" + college.id)).body.reviews.length,
    1,
  );
  assert.equal(
    (await api("learning", { id: catalog.learning[0].id, lesson: 0 }, student))
      .body.completed[0],
    0,
  );
  assert.equal((await api("admin", undefined, student)).status, 403);
});
test("Applications, lookup, receipts, enquiry, report, scholarship, newsletter", async () => {
  const a = await api(
    "applications",
    {
      ...sample,
      choices: [{ college: college.id, course: programme }],
      kind: "common",
    },
    student,
  );
  assert.equal(a.status, 201);
  app = a.body.application;
  assert.equal(
    (await api("lookup", { reference: app.reference, email: sample.email }))
      .body.application.status,
    "Submitted",
  );
  assert.equal(
    (
      await api("lookup", {
        reference: app.reference,
        email: "wrong@example.test",
      })
    ).status,
    404,
  );
  assert.equal((await api("application?ref=" + app.reference)).status, 404);
  assert.equal(
    (
      await api(
        "applications",
        { ...sample, choices: [{ college: college.id, course: "invalid" }] },
        student,
      )
    ).status,
    400,
  );
  const b = await api(
    "applications",
    {
      ...sample,
      choices: [{ college: college.id, course: programme }],
      kind: "direct",
      simulatePayment: true,
    },
    student,
  );
  assert.equal(b.status, 201);
  receipt = b.body.payment;
  assert.match(receipt.status, /Simulated/);
  for (const p of ["inquiries", "reports", "scholarship-apply"]) {
    let r = await api(
      p,
      {
        ...sample,
        topic: "Test topic",
        message: "This is a local test message.",
      },
      student,
    );
    assert.equal(r.status, 201, p);
  }
  assert.equal((await api("newsletter", { email: sample.email })).status, 200);
  const d = await api("portal", undefined, student);
  assert.equal(d.body.applications.length, 2);
  assert.equal(d.body.payments.length, 1);
  assert.equal(d.body.scholarships.length, 1);
  assert.ok(d.body.newsletter);
});
test("Admin role, status update, catalogue create and edit, student logout/password", async () => {
  const a = await api("login", {
    email: "admin@chagans-education.example",
    password: "ChagansDemo2026!",
  });
  assert.equal(a.status, 200);
  admin = a.cookie;
  const d = await api("admin", undefined, admin);
  assert.equal(d.status, 200);
  assert.equal(d.body.applications.length, 2);
  assert.equal(
    (
      await api(
        "admin/status",
        { collection: "applications", id: app.id, status: "Under review" },
        admin,
      )
    ).status,
    200,
  );
  assert.equal(
    (await api("lookup", { reference: app.reference, email: sample.email }))
      .body.application.status,
    "Under review",
  );
  let r = await api(
    "admin/catalog",
    {
      kind: "courses",
      name: "Test Programme",
      category: "engineering",
      duration: 2,
      level: "PG",
      description: "Sample test course",
    },
    admin,
  );
  assert.equal(r.status, 200);
  assert.equal(
    (
      await api(
        "admin/catalog",
        {
          kind: "courses",
          id: r.body.record.id,
          name: "Test Programme edited",
          category: "engineering",
          duration: 2,
          level: "PG",
          description: "Edited test course",
        },
        admin,
      )
    ).status,
    200,
  );
  let cr = await api(
    "admin/catalog",
    {
      kind: "colleges",
      name: "Test Institute",
      city: "delhi",
      programmes: programme,
      fee: 45000,
      mode: "Regular",
      type: "private",
      description: "Test institution",
    },
    admin,
  );
  assert.equal(cr.status, 200);
  assert.equal(
    (await fetch(base + "/college-info/" + cr.body.record.id)).status,
    200,
  );
  const pw = await api(
    "change-password",
    {
      current: "TestStudent2026!",
      password: "UpdatedStudent2026!",
      confirm: "UpdatedStudent2026!",
    },
    student,
  );
  assert.equal(pw.status, 200);
  student = pw.cookie;
  assert.equal((await api("logout", {}, student)).status, 200);
  assert.equal((await api("portal", undefined, student)).status, 401);
  assert.equal(
    (
      await api("login", {
        email: sample.email,
        password: "UpdatedStudent2026!",
      })
    ).status,
    200,
  );
});

test("mobile signup, logout and re-login with a six-character password", async () => {
  const signup = { ...sample, email: "mobile@example.test", phone: "9000000001", password: "123456" };
  const post = (body, origin) => fetch(base + "/api/register", {
    method: "POST", headers: { "Content-Type": "application/json", Origin: origin },
    body: JSON.stringify(body)
  });
  assert.equal((await post(signup, "https://unrelated.example")).status, 403);
  assert.equal((await api("register", { ...signup, phone: "" })).status, 400);
  assert.equal((await api("register", { ...signup, password: "12345" })).status, 400);
  const created = await post(signup, "http://localhost:5175");
  assert.equal(created.status, 201);
  const result = await created.json();
  assert.equal(result.redirect, "/login");
  assert.equal(result.profile.phone, signup.phone);
  assert.equal(result.user, undefined);
  assert.equal(created.headers.get("set-cookie"), null);
  assert.equal((await api("portal")).status, 401);
  assert.equal((await api("register", { ...signup, email: "second@example.test" })).status, 409);
  assert.equal((await api("login", {phone: signup.phone, password: "654321"})).status, 401);
  const login = await api("login", {phone: signup.phone, password: signup.password});
  assert.equal(login.status, 200);
  assert.equal(login.body.redirect, "/");
  const me = await api("me", undefined, login.cookie);
  assert.equal(me.body.user.name, signup.name);
  assert.ok(render("/", {catalog, user: me.body.user}).includes('title="Demo Student"'));
  const profile = {name: "New Name", city: "Pune", phone: "9000000002",
    avatar: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII="};
  assert.equal((await api("profile", {...profile, phone: sample.phone}, login.cookie)).status, 409);
  assert.equal((await api("profile", profile, login.cookie)).status, 200);
  const persisted = (await api("me", undefined, login.cookie)).body.user;
  for (const key of Object.keys(profile)) assert.equal(persisted[key], profile[key]);
  assert.equal((await api("profile", {...profile, avatar: ""}, login.cookie)).body.user.avatar, "");
  assert.equal((await api("logout", {}, login.cookie)).status, 200);
  assert.equal((await api("login", {phone: signup.phone, password: signup.password})).status, 401);
  const again = await api("login", {phone: profile.phone, password: signup.password});
  assert.equal(again.body.user.name, profile.name);
  assert.equal(again.body.user.avatar, "");
});

test("remembered student names are local display hints only", async () => {
  const { rememberStudent, rememberedName } = await import("../../client/src/utils/studentProfiles.js");
  const previous = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  const data = new Map();
  Object.defineProperty(globalThis, "localStorage", {configurable: true, value: {
    getItem: key => data.get(key), setItem: (key, value) => data.set(key, value)
  }});
  try {
    const user = {...sample, role:"student", id:"student", password:"private"};
    rememberStudent(user);
    assert.equal(rememberedName(user.phone), user.name);
    assert.equal(rememberedName("9999999999"), "");
    assert.ok(![...data.values()].join("").includes("private"));
    rememberStudent({...user, phone:"9999999999",name:"Updated"});
    assert.equal(rememberedName(user.phone), "");
    assert.equal(rememberedName("9999999999"), "Updated");
  } finally {
    if (previous) Object.defineProperty(globalThis, "localStorage", previous);
    else delete globalThis.localStorage;
  }
});
