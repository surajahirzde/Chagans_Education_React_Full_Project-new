import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
export const dataFile =
  process.env.DATA_FILE || path.join(here, "../data/store.json");
export const hash = (p, salt = crypto.randomBytes(16).toString("hex")) =>
  salt + ":" + crypto.scryptSync(p, salt, 64).toString("hex");
export const verify = (p, saved) => {
  try {
    const [salt, h] = saved.split(":"),
      a = Buffer.from(h, "hex"),
      b = Buffer.from(hash(p, salt).split(":")[1], "hex");
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
};
export const read = () => JSON.parse(fs.readFileSync(dataFile, "utf8"));
export function write(db) {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  const temp = dataFile + "." + process.pid + ".tmp";
  fs.writeFileSync(temp, JSON.stringify(db, null, 2), { mode: 0o600 });
  fs.renameSync(temp, dataFile);
}
export const id = () => crypto.randomUUID();
export const now = () => new Date().toISOString();
export function init() {
  if (fs.existsSync(dataFile)) return;
  if (process.env.NODE_ENV === "production" && !process.env.ADMIN_PASSWORD)
    throw Error("Set ADMIN_PASSWORD before production startup.");
  write({
    users: [
      {
        id: "admin",
        name: "Demo Administrator",
        email: (
          process.env.ADMIN_EMAIL || "admin@chagans-education.example"
        ).toLowerCase(),
        password: hash(process.env.ADMIN_PASSWORD || "ChagansDemo2026!"),
        role: "admin",
        created: now(),
      },
    ],
    sessions: {},
    applications: [],
    inquiries: [],
    saved: [],
    reviews: [],
    newsletters: [],
    reports: [],
    scholarships: [],
    payments: [],
    learning: [],
    catalog: { colleges: [], courses: [] },
  });
}
export const clean = (x, max = 200) =>
  typeof x === "string" ? x.trim().slice(0, max) : "";
export const email = (x) => clean(x, 254).toLowerCase();
export const validEmail = (x) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x);
export const validPhone = (x) =>
  /^[+\d ()-]{10,15}$/.test(x) && x.replace(/\D/g, "").length >= 10;
export const safeUser = (u) =>
  u
    ? {
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        phone: u.phone || "",
        city: u.city || "",
        avatar: u.avatar || "",
      }
    : null;
const key = "chagans_session";
const cookie = (req) =>
  (req.headers.cookie || "")
    .split(";")
    .map((x) => x.trim())
    .find((x) => x.startsWith(key + "="))
    ?.slice(key.length + 1) || "";
export function current(req, db) {
  const s = db.sessions[cookie(req)];
  return s && s.exp > Date.now()
    ? db.users.find((u) => u.id === s.userId) || null
    : null;
}
export function session(req, res, db, user) {
  delete db.sessions[cookie(req)];
  const token = crypto.randomBytes(32).toString("hex");
  const exp = Date.now() + 7 * 86400000;
  for (const k of Object.keys(db.sessions))
    if (db.sessions[k].exp < Date.now()) delete db.sessions[k];
  db.sessions[token] = { userId: user.id, exp };
  res.setHeader(
    "Set-Cookie",
    key +
      "=" +
      token +
      "; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800" +
      (process.env.NODE_ENV === "production" ? "; Secure" : ""),
  );
}
export function endSession(req, res, db) {
  delete db.sessions[cookie(req)];
  res.setHeader(
    "Set-Cookie",
    key +
      "=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0" +
      (process.env.NODE_ENV === "production" ? "; Secure" : ""),
  );
}
