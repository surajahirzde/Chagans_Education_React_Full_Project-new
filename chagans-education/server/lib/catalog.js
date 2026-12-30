import fs from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
const source = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "../data/catalog.json",
);
const base = JSON.parse(fs.readFileSync(source, "utf8"));
export const slug = (x) =>
  String(x || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export function getCatalog(db) {
  const merge = (a, b) => [
    ...new Map([...a, ...(b || [])].map((x) => [x.id, x])).values(),
  ];
  return {
    ...base,
    colleges: merge(base.colleges, db?.catalog?.colleges),
    courses: merge(base.courses, db?.catalog?.courses),
  };
}
export function filterColleges(catalog, q = {}) {
  const s = String(q.q || "")
    .toLowerCase()
    .trim();
  let rows = catalog.colleges.filter((c) => {
    const cc = c.courses
      .map((x) => catalog.courses.find((y) => y.id === x.id))
      .filter(Boolean);
    const hay = [
      c.name,
      c.city,
      c.state,
      c.type,
      c.mode,
      ...cc.flatMap((x) => [x.name, x.stream, x.category]),
    ]
      .join(" ")
      .toLowerCase();
    const selected = c.courses.filter((x) => {
      const p = catalog.courses.find((y) => y.id === x.id);
      return (
        (!q.course || x.id === q.course) &&
        (!q.category || p?.category === q.category) &&
        (!q.level || p?.level === q.level) &&
        (!q.duration || p?.duration === Number(q.duration))
      );
    });
    return (
      (!s || s.split(/\s+/).every((x) => hay.includes(x))) &&
      (!q.city || slug(c.city) === slug(q.city)) &&
      (!q.type || c.type === q.type) &&
      (!q.mode || c.mode === q.mode) &&
      selected.length > 0 &&
      (!q.max || selected.some((x) => x.fee <= Number(q.max)))
    );
  });
  const fee = (c) => Math.min(...c.courses.map((x) => x.fee));
  if (q.sort === "fee") rows.sort((a, b) => fee(a) - fee(b));
  if (q.sort === "rating") rows.sort((a, b) => b.rating - a.rating);
  if (q.sort === "name") rows.sort((a, b) => a.name.localeCompare(b.name));
  return rows;
}
