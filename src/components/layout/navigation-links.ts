import { serviceDivisions, type NavigationLink } from "@/lib/site-config";
import { solutionLinks } from "@/lib/markets";

const serviceLinks = serviceDivisions.map(({ id, title }) => ({
  label: title,
  href: "/services#division-" + id,
}));
export const demosLink = { href: "/interactive-demos", label: "Interactive Demos" };
const desktopServices = [...serviceLinks, demosLink];
export function navigationChoices(
  path: string,
  mobile = false,
): readonly NavigationLink[] | null {
  if (path === "/services") return mobile ? serviceLinks : desktopServices;
  return path === "/industries" ? solutionLinks : null;
}
