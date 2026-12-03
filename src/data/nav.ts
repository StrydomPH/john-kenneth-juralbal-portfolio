// Shared by the desktop header links and the mobile menu, so the link
// list is defined once. The leading "/" makes each link work the same
// from the home page and from a case study page at /projects/[slug].
export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
] as const;
