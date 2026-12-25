const parse = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const isValidDate = (iso: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(iso) && toISO(parse(iso)) === iso;

export const daysUntil = (iso: string) => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((parse(iso).getTime() - today.getTime()) / 86_400_000);
};

export const formatDate = (iso: string) =>
  parse(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const formatMonth = (iso: string) =>
  parse(iso).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
