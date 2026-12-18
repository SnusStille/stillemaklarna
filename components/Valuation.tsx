"use client";

import { useEffect, useState, type RefObject } from "react";
import { julia } from "@/app/config/julia";
import { Icon } from "./Elements";

const questions = [
  ["Bostadstyp", ["Villa", "Lägenhet", "Radhus", "Fritidshus", "Annat"]],
  ["Område", [...julia.areas, "Annan ort"]],
  ["När funderar du på att sälja?", ["Inom 3 månader", "Längre fram", "Vet inte än"]],
] as const;

export function Valuation({ modal }: { modal: RefObject<HTMLDialogElement | null> }) {
  const [choices, setChoices] = useState(["","",""]);
  const [preview, setPreview] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (modal.current?.open) {
      modal.current.scrollTop = 0;
      modal.current.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
    }
  }, [modal, preview]);
  const body = [
    "Hej Julia!", "", "Jag vill gärna boka en värdering av min bostad.",
    "Bostadstyp: " + (choices[0] || "Ej angiven"),
    "Område: " + (choices[1] || "Ej angivet"),
    "Planerad försäljning: " + (choices[2] || "Vet inte än"),
    "", "När skulle det passa att höras?", "", "Vänliga hälsningar,",
  ].join("\r\n");
  const mailto = `mailto:${julia.contact.email}?subject=${encodeURIComponent("Förfrågan om bostadsvärdering")}&body=${encodeURIComponent(body)}`;
  return <dialog className="valuation" ref={modal} aria-labelledby="valuation-title"
    onClose={() => { setPreview(false); setCopied(false); setChoices(["","",""]); }}
    onClick={event => { if (event.target === event.currentTarget) modal.current?.close(); }}>
    <div key={String(preview)}>
      <button className="circle close" aria-label="Stäng" onClick={() => modal.current?.close()}><Icon name="close" /></button>
      <span className="kicker">{julia.name}</span>
      <h2 id="valuation-title" tabIndex={-1}>{preview ? "Ditt mejl till Julia" : "Boka värdering"}</h2>
      {preview ? <>
        <p>Du kan lägga till namn och kontaktuppgifter i mejlet. Tiden bestämmer vi tillsammans när vi hörs.</p>
        <div className="letter" tabIndex={0}>{body}</div>
        <a className="pill" href={mailto}>Öppna mejl <Icon name="upRight" /></a>
        <div className="actions">
          <button onClick={() => setPreview(false)}>Ändra svar</button>
          <button onClick={async () => {
            try { await navigator.clipboard.writeText(body); setCopied(true); }
            catch { modal.current?.querySelector<HTMLElement>(".letter")?.focus(); }
          }}>{copied ? "Kopierat" : "Kopiera text"}</button>
        </div>
        <p className="recipient">{julia.contact.email}</p>
      </> : <>
        <p>Välj det som passar din bostad. Alla svar är frivilliga. Du får läsa mejlet innan du skickar det.</p>
        {questions.map(([label, options], i) => <fieldset key={label}>
          <legend>{label}</legend>
          <div className="options">{options.map(option => <button key={option}
            aria-pressed={option === choices[i]} onClick={() => {
              setChoices(choices.map((v, j) => i === j ? v === option ? "" : option : v));
              setCopied(false);
            }}>{option}</button>)}</div>
        </fieldset>)}
        <button className="pill" onClick={() => setPreview(true)}>Granska förfrågan <Icon name="arrow"/></button>
        <p className="recipient">Eller ring mig på <a href={`tel:${julia.contact.phoneHref}`}>{julia.contact.phone}</a></p>
      </>}
    </div>
  </dialog>;
}
