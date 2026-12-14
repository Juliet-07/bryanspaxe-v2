export const projectPath = (p) => `/projects/${p.id}`;
import { services } from "../data/services";
import { projects } from "../data/projects";

/** Title shown on the page-transition curtain for a given URL. */
export function pageTitle(to) {
  const path = to.split("#")[0].split("?")[0] || "/";
  const svc = services.find((s) => s.path === path);
  if (svc) return svc.name;
  if (path.startsWith("/projects/")) return projects.find((p) => projectPath(p) === path)?.client ?? "Projects";
  const map = { "/": "Home", "/services": "Services", "/projects": "Projects", "/catalogue": "Supply catalogue", "/blog": "Insights", "/contact": "Contact" };
  if (path.startsWith("/blogDetails/")) return "Insights";
  return map[path] ?? "Bryanspaxe";
}



