import type { ReactNode } from "react";

const paths = {
  arrow: "M4 12h16m-7-7 7 7-7 7",
  upRight: "M5 19 19 5M6 5h13v13",
  phone: "M3 4a1 1 0 0 1 1-1h4l2 5-2.6 2.4a15 15 0 0 0 6.2 6.2L16 14l5 2v4a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4Z",
  close: "M5 5l14 14m0-14L5 19",
  play: "M7 4.5v15L20 12z",
  menu: "M2 9h20M2 15h20",
  mail: "M2 5h20v14H2zM2 6l10 8L22 6",
  plus: "M4 12h16M12 4v16",
  pin: "M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"
    fill={name === "play" ? "currentColor" : "none"} stroke="currentColor"
    strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

export function Mark() {
  return <span className="monogram" aria-hidden="true">J<span>S</span></span>;
}

export function Visit({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer">{children}<Icon name="upRight" /></a>;
}

export function jump(id: string) {
  const section = document.getElementById(id);
  if (!section) return;
  section.focus({preventScroll:true});
  section.scrollIntoView();
}
