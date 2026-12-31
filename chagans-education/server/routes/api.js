import { readFileSync } from "node:fs";
import crypto from "node:crypto";
import {
  read,
  write,
  id,
  now,
  hash,
  verify,
  clean,
  email,
  validEmail,
  validPhone,
  safeUser,
  current,
  session,
  endSession,
} from "../lib/store.js";
import { getCatalog, filterColleges, slug } from "../lib/catalog.js";
const statuses = [
  "Submitted",
  "Under review",
  "Counselling scheduled",
  "Offer received",
  "Closed",
];
const enquiryStatuses = ["New", "In progress", "Resolved"];
export const json = (res, status, payload) => {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(payload));
};
const ok = (res, data = {}, status = 200) =>
  json(res, status, { ok: true, ...data });
const fail = (res, status, message) =>
  json(res, status, { ok: false, message });
const instituteIds = new Set(JSON.parse(readFileSync(
  new URL("../../client/src/institutes.json", import.meta.url), "utf8"
)).map(x => x.id));
const rate = new Map();
function limit(req, route) {
  let key = req.socket.remoteAddress + ":" + route,
    entry = rate.get(key),
    t = Date.now();
  if (!entry || entry.until < t) entry = { until: t + 60000, count: 0 };
  entry.count++;
  rate.set(key, entry);
  if (rate.size > 3000)
    for (const [k, v] of rate) if (v.until < t) rate.delete(k);
  return entry.count < (route === "/api/login" ? 12 : 70);
}
async function parse(req) {
  let size = 0,
    parts = [];
  for await (const x of req) {
    size += x.length;
    if (size > 800000) throw Error("Request too large.");
    parts.push(x);
  }
  try {
    const b = JSON.parse(Buffer.concat(parts).toString() || "{}");
    if (!b || typeof b !== "object" || Array.isArray(b)) throw Error();
    return b;
  } catch {
    throw Error("Invalid JSON request.");
  }
}
const contact = (b) => {
  let name = clean(b.name, 100),
    em = email(b.email),
    phone = clean(b.phone, 15);
  return name.length >= 2 &&
    validEmail(em) &&
    validPhone(phone) &&
    b.consent === true
    ? { name, email: em, phone }
    : null;
};
const ref = (prefix) =>
  prefix + "-" + crypto.randomBytes(4).toString("hex").toUpperCase();
const owned = (a, u) => u?.role === "admin" || (u && a.userId === u.id);
function mobile(value) {
  if (typeof value !== "string") return "";
  const digits = value.replace(/[ ()-]/g, "").replace(/^\+91/, "");
  return /^\d{10}$/.test(digits) ? digits : "";
}

function allowedOrigin(req, configured) {
  const { origin, host } = req.headers;
  if (!origin || origin === configured) return true;
  if (process.env.NODE_ENV === "production") return !process.env.PUBLIC_URL && origin === "https://" + host;
  if (origin === "http://" + host || origin === "https://" + host) return true;
  // Local frontend and API can use different loopback hostnames.
  const local = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\]):(\d+)$/.exec(origin);
  return !!local && [5173, 5174, 5175, req.socket.localPort].includes(Number(local[2]));
}

export async function api(req, res, url, origin) {
  const route = url.pathname;
  let db = read(),
    u = current(req, db),
    cat = getCatalog(db);
  if (req.method === "GET") {
    if (route === "/api/health")
      return ok(res, { platform: "Chagan's Education" });
    if (route === "/api/catalog") return ok(res, { catalog: cat });
    if (route === "/api/me")
      return ok(res, {
        user: safeUser(u),
        saved: u
          ? db.saved.filter((x) => x.userId === u.id).map((x) => x.college)
          : [],
      });
    if (route === "/api/colleges")
      return ok(res, {
        colleges: filterColleges(cat, Object.fromEntries(url.searchParams)),
      });
    if (route === "/api/reviews")
      return ok(res, {
        reviews: db.reviews
          .filter((r) => r.college === url.searchParams.get("college"))
          .map(({ name, rating, comment, created }) => ({
            name,
            rating,
            comment,
            created,
          })),
      });
    if (route === "/api/portal") {
      if (!u) return fail(res, 401, "Please sign in.");
      return ok(res, {
        user: safeUser(u),
        applications: db.applications.filter((x) => x.userId === u.id),
        inquiries: db.inquiries.filter((x) => x.userId === u.id),
        saved: db.saved.filter((x) => x.userId === u.id).map((x) => x.college),
        newsletter: db.newsletters.some((x) => x.email === u.email),
        payments: db.payments.filter((x) => x.userId === u.id),
        scholarships: db.scholarships.filter((x) => x.userId === u.id),
        learning: db.learning.filter((x) => x.userId === u.id),
      });
    }
    if (route === "/api/admin") {
      if (u?.role !== "admin")
        return fail(res, 403, "Administrator access required.");
      return ok(res, {
        applications: db.applications,
        inquiries: db.inquiries,
        users: db.users.map(safeUser),
        newsletters: db.newsletters,
        reports: db.reports,
        scholarships: db.scholarships,
        payments: db.payments,
        catalog: cat,
      });
    }
    if (route === "/api/application") {
      let a = db.applications.find(
        (x) => x.reference === url.searchParams.get("ref"),
      );
      if (!a || !owned(a, u))
        return fail(
          res,
          404,
          "Application not available. Sign in or use reference lookup.",
        );
      return ok(res, { application: a });
    }
    return fail(res, 404, "API route not found.");
  }
  if (req.method !== "POST") return fail(res, 405, "Method not allowed.");
  if (!allowedOrigin(req, origin)) return fail(res, 403, "Invalid request origin.");
  if (!(req.headers["content-type"] || "").includes("application/json"))
    return fail(res, 415, "Use JSON.");
  if (!limit(req, route))
    return fail(res, 429, "Please wait a minute before retrying.");
  let b;
  try {
    b = await parse(req);
  } catch (e) {
    return fail(res, 400, e.message);
  }
  db = read();
  u = current(req, db);
  cat = getCatalog(db);
  if (route === "/api/register") {
    const name = clean(b.name, 100),
      em = email(b.email),
      phone = mobile(b.phone),
      pw = b.password;
    if (
      name.length < 2 ||
      !validEmail(em) ||
      typeof pw !== "string" ||
      !phone ||
      pw.length < 6 ||
      pw.length > 128 ||
      b.consent !== true
    )
      return fail(
        res,
        400,
        "Enter a 10-digit mobile number, a password of 6 to 128 characters and accept the demo terms.",
      );
    if (db.users.some((x) => x.email === em))
      return fail(res, 409, "Email already registered.");
    if (db.users.some((x) => mobile(x.phone) === phone))
      return fail(res, 409, "Mobile number already registered. Sign in instead.");
    const v = {
      id: id(),
      name,
      email: em,
      password: hash(pw),
      phone,
      role: "student",
      created: now(),
    };
    db.users.push(v);
    if (u) endSession(req, res, db);
    write(db);
    return ok(
      res,
      {
        profile: { id: v.id, name: v.name, phone: v.phone, role: v.role },
        message: "Account created. Sign in with your password.",
        redirect: "/login",
      },
      201,
    );
  }
  if (route === "/api/login") {
    const phone = mobile(b.phone);
    const a = b.phone !== undefined
      ? phone && db.users.find((x) => x.role === "student" && mobile(x.phone) === phone)
      : db.users.find((x) => x.email === email(b.email));
    if (
      !a ||
      typeof b.password !== "string" ||
      b.password.length > 128 ||
      !verify(b.password, a.password)
    )
      return fail(res, 401, "Invalid login details. Check your mobile or email and password.");
    session(req, res, db, a);
    write(db);
    return ok(res, {
      user: safeUser(a),
      message: "Signed in.",
      redirect: a.role === "admin" ? "/admin" : "/",
    });
  }
  if (route === "/api/logout") {
    endSession(req, res, db);
    write(db);
    return ok(res, { message: "Signed out.", redirect: "/" });
  }
  if (route === "/api/profile") {
    if (!u) return fail(res, 401, "Sign in first.");
    const name = clean(b.name, 100),
      phone = mobile(b.phone),
      city = clean(b.city, 80);
    if (phone && db.users.some((x) => x.id !== u.id && mobile(x.phone) === phone))
      return fail(res, 409, "Mobile number already registered.");
    if (name.length < 2 || (!phone && (u.role === "student" || b.phone)))
      return fail(res, 400, "Check your name and phone.");
    u.name = name;
    u.phone = phone;
    u.city = city;
    if (b.avatar !== undefined) {
      if (
        typeof b.avatar !== "string" ||
        b.avatar.length > 350000 ||
        (b.avatar &&
          !/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(b.avatar))
      )
        return fail(res, 400, "Avatar must be a small PNG, JPG or WEBP.");
      u.avatar = b.avatar;
    }
    write(db);
    return ok(res, { user: safeUser(u), message: "Profile updated." });
  }
  if (route === "/api/change-password") {
    if (!u) return fail(res, 401, "Sign in first.");
    if (
      typeof b.current !== "string" ||
      b.current.length > 128 ||
      !verify(b.current, u.password) ||
      typeof b.password !== "string" ||
      b.password.length < 6 ||
      b.password.length > 128 ||
      b.password !== b.confirm
    )
      return fail(
        res,
        400,
        "Check your current password and new password confirmation.",
      );
    u.password = hash(b.password);
    for (const k of Object.keys(db.sessions))
      if (db.sessions[k].userId === u.id) delete db.sessions[k];
    session(req, res, db, u);
    write(db);
    return ok(res, {
      message: "Password changed. Other sessions were revoked.",
    });
  }
  if (route === "/api/applications") {
    let details = contact(b);
    if (!details)
      return fail(
        res,
        400,
        "Enter valid test contact details and confirm consent.",
      );
    if (
      !Array.isArray(b.choices) ||
      b.choices.length < 1 ||
      b.choices.length > 5 ||
      b.choices.some(
        (x) =>
          !x || typeof x.college !== "string" || typeof x.course !== "string",
      ) ||
      new Set(b.choices.map((x) => x.college)).size !== b.choices.length
    )
      return fail(res, 400, "Choose 1–5 unique colleges and courses.");
    const choices = b.choices.map((x) => ({
      college: clean(x.college, 100),
      course: clean(x.course, 50),
    }));
    if (
      choices.some(
        (x) =>
          !cat.colleges
            .find((c) => c.id === x.college)
            ?.courses.some((y) => y.id === x.course),
      )
    )
      return fail(res, 400, "Choose a valid programme for every college.");
    const mode =
      b.kind === "direct"
        ? "Direct admission"
        : b.kind === "enquiry"
          ? "Admission enquiry"
          : "Common application";
    const a = {
      id: id(),
      reference: ref("CE"),
      userId: u?.role === "student" ? u.id : null,
      ...details,
      choices,
      kind: mode,
      status: "Submitted",
      created: now(),
      history: [{ status: "Submitted", date: now() }],
    };
    db.applications.unshift(a);
    let payment = null;
    if (mode === "Direct admission" && b.simulatePayment === true) {
      payment = {
        id: id(),
        reference: ref("DEMO"),
        application: a.reference,
        userId: a.userId,
        amount: 500,
        currency: "INR",
        status: "Simulated — no money charged",
        created: now(),
      };
      db.payments.unshift(payment);
      a.payment = payment.reference;
    }
    write(db);
    return ok(
      res,
      {
        message: "Application saved locally. Reference: " + a.reference,
        reference: a.reference,
        application: a,
        payment,
      },
      201,
    );
  }
  if (route === "/api/lookup") {
    let a = db.applications.find(
      (x) =>
        x.reference === clean(b.reference, 30).toUpperCase() &&
        x.email === email(b.email),
    );
    if (!a) return fail(res, 404, "No application matches those details.");
    return ok(res, {
      application: {
        reference: a.reference,
        choices: a.choices,
        kind: a.kind,
        status: a.status,
        created: a.created,
        history: a.history,
        payment: a.payment,
      },
    });
  }
  if (
    route === "/api/inquiries" ||
    route === "/api/reports" ||
    route === "/api/scholarship-apply"
  ) {
    let details = contact(b),
      message = clean(b.message, 1200),
      topic = clean(b.topic, 150);
    if (!details || message.length < 10 || !topic)
      return fail(res, 400, "Complete all fields and accept demo consent.");
    const item = {
      id: id(),
      reference: ref(
        route === "/api/reports"
          ? "RP"
          : route === "/api/scholarship-apply"
            ? "SC"
            : "EN",
      ),
      userId: u?.id || null,
      ...details,
      topic,
      message,
      status: "New",
      created: now(),
    };
    (route === "/api/reports"
      ? db.reports
      : route === "/api/scholarship-apply"
        ? db.scholarships
        : db.inquiries
    ).unshift(item);
    write(db);
    return ok(
      res,
      {
        message: "Saved locally. Reference: " + item.reference,
        reference: item.reference,
      },
      201,
    );
  }
  if (route === "/api/newsletter") {
    let em = email(b.email);
    if (!validEmail(em)) return fail(res, 400, "Enter a valid email.");
    if (!db.newsletters.some((x) => x.email === em))
      db.newsletters.push({ email: em, created: now() });
    write(db);
    return ok(res, { message: "Newsletter preference saved locally." });
  }
  if (route === "/api/newsletter-unsubscribe") {
    if (!u) return fail(res, 401, "Sign in first.");
    db.newsletters = db.newsletters.filter((x) => x.email !== u.email);
    write(db);
    return ok(res, { message: "Unsubscribed." });
  }
  if (route === "/api/save") {
    if (!u) return fail(res, 401, "Sign in to save colleges.");
    if (!instituteIds.has(b.college) && !cat.colleges.some((x) => x.id === b.college))
      return fail(res, 400, "Unknown college.");
    let index = db.saved.findIndex(
        (x) => x.userId === u.id && x.college === b.college,
      ),
      saved = index < 0;
    if (saved) db.saved.push({ userId: u.id, college: b.college });
    else db.saved.splice(index, 1);
    write(db);
    return ok(res, {
      saved,
      message: saved ? "College saved." : "College removed.",
    });
  }
  if (route === "/api/reviews") {
    if (!u) return fail(res, 401, "Sign in first.");
    let comment = clean(b.comment, 500),
      rating = Number(b.rating);
    if (
      !cat.colleges.some((x) => x.id === b.college) ||
      comment.length < 10 ||
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 5
    )
      return fail(res, 400, "Select a rating and enter a review.");
    if (db.reviews.some((x) => x.userId === u.id && x.college === b.college))
      return fail(res, 409, "You have already reviewed this college.");
    db.reviews.unshift({
      userId: u.id,
      college: b.college,
      name: u.name,
      comment,
      rating,
      created: now(),
    });
    write(db);
    return ok(res, { message: "Review saved locally." }, 201);
  }
  if (route === "/api/advisor") {
    let matches = filterColleges(cat, {
      city: b.city,
      mode: b.mode,
      category: b.category,
      level: b.level,
      max: b.max,
    })
      .flatMap((c) =>
        c.courses.map((x) => ({
          col: c,
          p: cat.courses.find((y) => y.id === x.id),
          fee: x.fee,
        })),
      )
      .filter(
        (x) =>
          x.p &&
          (!b.category || x.p.category === b.category) &&
          (!b.level || x.p.level === b.level) &&
          (!b.max || x.fee <= Number(b.max)),
      )
      .sort((a, b) => b.col.rating - a.col.rating || a.fee - b.fee)
      .slice(0, 12)
      .map((x) => ({
        college: x.col.name,
        id: x.col.id,
        city: x.col.city,
        course: x.p.name,
        courseId: x.p.id,
        fee: x.fee,
      }));
    return ok(res, { matches });
  }
  if (route === "/api/learning") {
    if (!u) return fail(res, 401, "Sign in to track learning.");
    let item = cat.learning.find((x) => x.id === b.id);
    if (
      !item ||
      !Number.isInteger(b.lesson) ||
      b.lesson < 0 ||
      b.lesson >= item.lessons.length
    )
      return fail(res, 400, "Invalid lesson.");
    let v = db.learning.find((x) => x.userId === u.id && x.course === item.id);
    if (!v) {
      v = { userId: u.id, course: item.id, completed: [] };
      db.learning.push(v);
    }
    if (!v.completed.includes(b.lesson)) v.completed.push(b.lesson);
    write(db);
    return ok(res, { message: "Progress saved.", completed: v.completed });
  }
  if (route === "/api/admin/status") {
    if (u?.role !== "admin")
      return fail(res, 403, "Administrator access required.");
    let collection = [
        "applications",
        "inquiries",
        "reports",
        "scholarships",
      ].includes(b.collection)
        ? db[b.collection]
        : null,
      item = collection?.find((x) => x.id === b.id),
      allowed = b.collection === "applications" ? statuses : enquiryStatuses;
    if (!item || !allowed.includes(b.status))
      return fail(res, 400, "Invalid status or record.");
    item.status = b.status;
    item.updated = now();
    if (b.collection === "applications")
      item.history.push({ status: b.status, date: now() });
    write(db);
    return ok(res, { message: "Status updated." });
  }
  if (route === "/api/admin/catalog") {
    if (u?.role !== "admin")
      return fail(res, 403, "Administrator access required.");
    const kind = b.kind,
      name = clean(b.name, 120),
      old = clean(b.id, 100),
      key = old || slug(name);
    if (name.length < 3 || !key || !["colleges", "courses"].includes(kind))
      return fail(res, 400, "Enter a valid record.");
    const base = cat[kind].find((x) => x.id === key);
    if (!old && base) return fail(res, 409, "This record already exists.");
    if (old && !base) return fail(res, 404, "Record not found.");
    let v;
    if (kind === "courses") {
      let category = cat.categories.find((x) => x.id === b.category),
        duration = Number(b.duration),
        level = clean(b.level, 30);
      if (
        !category ||
        !Number.isFinite(duration) ||
        duration < 0.25 ||
        duration > 10 ||
        !level
      )
        return fail(res, 400, "Invalid category, level or duration.");
      v = {
        ...base,
        id: key,
        name,
        category: category.id,
        stream: category.name,
        level,
        duration,
        description: clean(b.description, 900) || "Demo programme.",
        eligibility: clean(b.eligibility, 300) || "Confirm with institution.",
        exam: clean(b.exam, 180) || "Institution-specific",
      };
    } else {
      let city = cat.cities.find((x) => x.id === b.city),
        ids = String(b.programmes || "")
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
        fee = Number(b.fee);
      if (
        !city ||
        !ids.length ||
        ids.some((x) => !cat.courses.some((y) => y.id === x)) ||
        !Number.isFinite(fee) ||
        fee < 0 ||
        fee > 10000000 ||
        !["Regular", "Online"].includes(b.mode) ||
        !["private", "government"].includes(b.type)
      )
        return fail(res, 400, "Check city, programmes, mode and fees.");
      v = {
        ...base,
        id: key,
        name,
        city: city.name,
        state: city.state,
        mode: b.mode,
        type: b.type,
        courses: [...new Set(ids)].map((x) => ({ id: x, fee, seats: 60 })),
        description: clean(b.description, 900) || "Fictional demo college.",
        rating: base?.rating || 4.2,
        reviews: base?.reviews || 0,
        color: base?.color || "#2b756a",
        established: base?.established || 2012,
        facilities: base?.facilities || ["Library", "Career support"],
        gallery: ["/assets/campus.webp", "/assets/hero.webp"],
        featured: base?.featured || false,
      };
    }
    db.catalog ??= { colleges: [], courses: [] };
    db.catalog[kind] = db.catalog[kind].filter((x) => x.id !== key);
    db.catalog[kind].push(v);
    write(db);
    return ok(res, { message: "Catalog record saved.", record: v });
  }
  return fail(res, 404, "API route not found.");
}
