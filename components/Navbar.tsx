"use client";

import { useRef, useEffect, useState } from "react";
import { julia } from "@/app/config/julia";
import { Icon, Mark, jump } from "./Elements";

const links = [
  ["about", "Om Julia"],
  ["guide", "Sälja & köpa"],
  ["experience", "Omdömen"],
  ["contact", "Kontakt"],
];

export function Navbar() {
  const menu = useRef<HTMLDialogElement>(null);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const update = () => setSolid(window.scrollY > 50);
    update();
    window.addEventListener("scroll", update, {passive:true});
    return () => window.removeEventListener("scroll", update);
  }, []);

  const navigation = links.map(([id, title]) => (
    <button key={id} onClick={() => { menu.current?.close(); jump(id); }}>
      {title}<Icon name="arrow" />
    </button>
  ));
  const call = <a className="call" href={`tel:${julia.contact.phoneHref}`}>
    <Icon name="phone" /> {julia.contact.phone}
  </a>;
  return <header className={solid ? "solid" : ""}>
    <div className="mast wrap">
      <button className="brand" aria-label="Julia Stille – till sidans början" onClick={() => jump("top")}>
        <Mark />{julia.name}
      </button>
      <nav aria-label="Huvudmeny">{navigation}</nav>
      {call}
      <button className="hamburger" aria-controls="mobile-menu" aria-haspopup="dialog"
        onClick={() => menu.current?.showModal()}>Meny <Icon name="menu" /></button>
    </div>
    <dialog ref={menu} id="mobile-menu" aria-label="Meny">
      <div className="menu-top"><Mark /><button className="circle" aria-label="Stäng" onClick={() => menu.current?.close()}><Icon name="close"/></button></div>
      <nav aria-label="Mobilmeny">{navigation}</nav>
      {call}
    </dialog>
  </header>;
}
