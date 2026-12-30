export async function request(path, body) {
  const options =
    body === undefined
      ? {}
      : {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        };
  const res = await fetch(path, { ...options, credentials: "same-origin" });
  let data;
  try {
    data = await res.json();
  } catch {
    throw Error("Unexpected server response. Please retry.");
  }
  if (!res.ok || !data.ok)
    throw Object.assign(Error(data.message || "Something went wrong."), {
      status: res.status,
    });
  return data;
}
export const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
export const date = (x) => (x ? new Date(x).toISOString().slice(0, 10) : "—");
export const fields = (form) => Object.fromEntries(new FormData(form));
