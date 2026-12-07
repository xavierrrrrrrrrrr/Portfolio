export default function sitemap() {
  const base = "https://xboudreault.dev";
  const routes = ["", "/work", "/capabilities", "/experiments", "/talk", "/contact"];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
