import { rememberStudent } from "./studentProfiles.js";
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { request } from "./api.js";
const C = createContext();
export function DataProvider({ initial, children }) {
  const [catalog, setCatalog] = useState(initial?.catalog || null),
    [user, setUser] = useState(initial?.user || null),
    [saved, setSaved] = useState(initial?.saved || []),
    [compared, setCompared] = useState([]),
    [shortlist, setShortlist] = useState([]),
    [toast, setToast] = useState("");
  useEffect(() => rememberStudent(user), [user]);
  useEffect(() => {
    if (!catalog)
      request("/api/catalog")
        .then((r) => setCatalog(r.catalog))
        .catch(() => setToast("Unable to load catalogue."));
    request("/api/me")
      .then((r) => {
        setUser(r.user);
        setSaved(r.saved || []);
      })
      .catch(() => {});
    try {
      setCompared(
        JSON.parse(localStorage.getItem("chagans-compare") || "[]").slice(0, 3),
      );
    } catch {}
  }, []);
  useEffect(() => {
    try {
      const ids = JSON.parse(localStorage.getItem("campus-comparison") || "[]");
      if (Array.isArray(ids)) setShortlist([...new Set(ids.filter(id => typeof id === "string"))].slice(0, 3));
    } catch {}
  }, []);
  function chooseInstitutes(ids) {
    const next = [...new Set(ids.filter(Boolean))].slice(0, 3);
    setShortlist(next);
    try { localStorage.setItem("campus-comparison", JSON.stringify(next)); } catch {}
  }
  const notify = useCallback((text) => {
    setToast(text);
  }, []);
  useEffect(() => {
    if (!toast) return;
    const k = setTimeout(() => setToast(""), 4000);
    return () => clearTimeout(k);
  }, [toast]);
  function compare(id) {
    setCompared((old) => {
      let next = old.includes(id)
        ? old.filter((x) => x !== id)
        : old.length >= 3
          ? old
          : [...old, id];
      try {
        localStorage.setItem("chagans-compare", JSON.stringify(next));
      } catch {}
      return next;
    });
  }
  function setComparison(ids) {
    setCompared(ids);
    try {
      localStorage.setItem("chagans-compare", JSON.stringify(ids));
    } catch {}
  }
  async function save(id) {
    try {
      const r = await request("/api/save", { college: id });
      setSaved((old) =>
        r.saved ? [...new Set([...old, id])] : old.filter((x) => x !== id),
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
  return (
    <C.Provider
      value={{
        catalog,
        user,
        setUser,
        saved,
        setSaved,
        shortlist,
        chooseInstitutes,
        compared,
        compare,
        setComparison,
        save,
        notify,
        refreshCatalog,
      }}
    >
      {children}
      {toast && (
        <div className="toast" role="status">
          {toast}
          <button onClick={() => setToast("")} aria-label="Dismiss">
            ×
          </button>
        </div>
      )}
    </C.Provider>
  );
}
export const useData = () => useContext(C);
