const key = "chagans-student-profiles";

function profiles() {
  const rows = JSON.parse(localStorage.getItem(key) || "[]");
  return Array.isArray(rows) ? rows : [];
}

export function rememberedName(phone) {
  if (!/^\d{10}$/.test(phone)) return "";
  try {
    const name = profiles().find(row => row?.phone === phone)?.name;
    return typeof name === "string" ? name : "";
  } catch {
    return "";
  }
}

// This is only a display hint. Authentication always uses the server session.
export function rememberStudent(user) {
  if (user?.role !== "student" || !user.phone) return;
  try {
    const { id, name, phone } = user;
    const rows = profiles().filter(row => row?.id !== id && row?.phone !== phone);
    localStorage.setItem(key, JSON.stringify([...rows, { id, name, phone }]));
  } catch {
    // Private browsing may disallow storage. Login still works.
  }
}
