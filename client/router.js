export function normalizeRoute(route) {
  const value = String(route || "").trim();
  if (!value || value === "/" || value === "#" || value === "#/") return "#/";
  if (value.startsWith("#/")) return value;
  return `#/${value.replace(/^#?\/?/, "")}`;
}

export function parseRoute(hash) {
  return String(hash || "")
    .replace(/^#\/?/, "")
    .split("/")
    .filter(Boolean);
}
