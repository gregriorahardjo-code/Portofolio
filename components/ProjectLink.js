"use client";

// A normal link to the case study. A plain click opens the preview drawer instead;
// ctrl/cmd-click, middle-click and no-JavaScript visitors still get the full page.
export default function ProjectLink({ p, children, ...rest }) {
  const open = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("open-project", { detail: p.num }));
  };
  return (
    <a href={p.href} onClick={open} aria-haspopup="dialog" {...rest}>
      {children}
    </a>
  );
}
