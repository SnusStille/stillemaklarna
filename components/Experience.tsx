"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { julia } from "@/app/config/julia";
import { Icon, jump, Visit } from "./Elements";
import { Valuation } from "./Valuation";

const rooms = [
  ["villa", "Fasad"],
  ["entrance", "Entré"],
  ["lounge", "Vardagsrum"],
  ["dining", "Kök"],
];

function HouseTour({ book }: { book: () => void }) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const film = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const start = useRef([0,0]);
  const move = (offset: number) => setIndex(i => (i + offset + rooms.length) % rooms.length);

  return <section className="hero" aria-label="Presentation och husvisning"
    onTouchStart={e => { start.current = [e.touches[0].clientX,e.touches[0].clientY]; }}
    onTouchEnd={e => {
      const dx = e.changedTouches[0].clientX - start.current[0];
      const dy = e.changedTouches[0].clientY - start.current[1];
      if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) move(dx > 0 ? -1 : 1);
    }}>
    <div className="scenes">
      {rooms.map(([src], i) => <Image key={src} src={`/images/${src}.webp`} alt=""
        priority={i === 0} fill unoptimized className={index === i ? "active" : ""} />)}
    </div>
    <div className="cover wrap">
      <div className="intro">
        <p className="kicker">{julia.title}</p>
        <h1>{julia.name}</h1>
        <p className="lead">{julia.intro}</p>
        <div className="hero-actions">
          <button className="pill light" onClick={book}>Boka värdering <Icon name="upRight" /></button>
          <button className="play" aria-haspopup="dialog" onClick={() => {
            film.current?.showModal();
            setFailed(false);
            video.current?.play().catch(error => { if (error.name !== "AbortError") setFailed(true); });
          }}><span className="circle"><Icon name="play" /></span>Se husfilmen</button>
        </div>
      </div>
      <div className="tourbar">
        <button className="discover" onClick={() => jump("about")}><span className="circle"><Icon name="arrow"/></span>Lär känna mig</button>
        <div className="gallery" role="group" aria-label="Husbilder"
          onKeyDown={e => {
            if (e.key === "ArrowRight") move(1);
            if (e.key === "ArrowLeft") move(-1);
          }}>
          <div className="scene-title" aria-live="polite" aria-atomic="true">
            <span>0{index+1} <i/> 0{rooms.length}</span>{rooms[index][1]}
          </div>
          <div className="thumbnails">
            {rooms.map(([src,label], i) => <button key={src} aria-label={`Visa ${label.toLowerCase()}`}
              aria-pressed={i === index} onClick={() => setIndex(i)}>
              <Image src={`/images/${src}.webp`} alt="" fill unoptimized />
            </button>)}
          </div>
          <button className="circle prev" aria-label="Föregående bild" onClick={() => move(-1)}><Icon name="arrow"/></button>
          <button className="circle" aria-label="Nästa bild" onClick={() => move(1)}><Icon name="arrow"/></button>
        </div>
      </div>
    </div>
    <dialog className="cinema" ref={film} aria-label="Husfilm" onClose={() => video.current?.pause()}>
      <button className="circle" aria-label="Stäng filmen" onClick={() => film.current?.close()}><Icon name="close"/></button>
      <video src="/videos/tour/walkthrough.mp4" ref={video} playsInline muted controls preload="none"
        aria-label="Rundvandring från fasaden till köket utan ljud"
        onEnded={() => { film.current?.close(); setIndex(3); }} />
      {failed && <p>Kan du inte spela filmen? <a href="/videos/tour/walkthrough.mp4">Öppna videofilen</a></p>}
    </dialog>
  </section>;
}

const guides = [
  {
    name:"Sälja", picture:"dining", title:"Från första mötet till nycklarna.",
    steps: [
      ["Värdering och tidsplan","Vi går igenom bostaden och jämför med försäljningar i närheten. Berätta när du helst vill flytta, så planerar vi bakåt från det datumet."],
      ["Gör hemmet redo","Samla kvitton på renoveringar och uppgifter om driftkostnader. Tillsammans väljer vi vilka detaljer som ska få ta plats i bild och på visning."],
      ["Bud, kontrakt och tillträde","Du som säljer väljer köpare. Vi går igenom både pris och villkor innan ni skriver kontrakt och bestämmer när nycklarna ska lämnas över."],
    ]
  },
  {
    name:"Köpa", picture:"lounge", title:"Hitta hem på dina villkor.",
    steps: [
      ["Börja med månadskostnaden","Be banken om ett lånelöfte och räkna på ränta, amortering, avgift och drift. Lämna utrymme för underhåll innan du sätter din budgräns."],
      ["Ta med en lista till visningen","Prova planlösningen mot din vardag. Fråga om större renoveringar och ta reda på vad du behöver undersöka närmare. Läs årsredovisningen om det är en bostadsrätt."],
      ["Innan du skriver på","Stäm av finansieringen av just den här bostaden med banken. Gå igenom avtal och eventuella villkor i lugn och ro innan du undertecknar."],
    ]
  },
];

function Guide({ book }: {book: () => void}) {
  const [choice, setChoice] = useState(0);
  const guide = guides[choice];
  return <section className="guide" id="guide" tabIndex={-1}>
    <div className="split wrap">
      <div className="editorial">
        <div className="switch" role="group" aria-label="Bostadsguide">
          {guides.map((g,i) => <button key={g.name} aria-pressed={choice === i} onClick={() => setChoice(i)}>{g.name}</button>)}
        </div>
        <h2 aria-live="polite">{guide.title}</h2>
        <div key={guide.name} className="steps">
          {guide.steps.map(([title,text],i) =>
            <details key={title} open={i === 0} name="process">
              <summary><span>0{i+1}</span>{title}<Icon name="plus"/></summary>
              <p>{text}</p>
            </details>)}
        </div>
        {choice === 0 ? <button className="textlink" onClick={book}>Boka värdering <Icon name="upRight" /></button>
          : <Visit href={julia.links.official}>Se aktuella bostäder</Visit>}
      </div>
      <div className="photograph"><Image key={guide.picture} fill unoptimized src={`/images/${guide.picture}.webp`} alt="" /></div>
    </div>
  </section>;
}

export function Experience() {
  const modal = useRef<HTMLDialogElement>(null);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const query = matchMedia("(max-width: 800px)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const book = () => modal.current?.showModal();

  return <main id="top" data-experience={mobile ? "mobile" : "desktop"} tabIndex={-1}>
    <HouseTour book={book}/>
    <section className="split wrap" id="about" tabIndex={-1}>
      <div className="portrait">
        <div className="photograph"><Image src="/images/hearth.webp" fill unoptimized alt="En ljus sällskapsyta med öppen spis och utsikt mot trädgården" /></div>
        <div className="inset"><Image src="/images/entrance.webp" fill unoptimized alt="" /></div>
      </div>
      <div className="editorial">
        <p className="kicker">Om Julia</p>
        <h2>Vem vill du ha vid din sida?</h2>
        <p>{julia.about}</p>
        <p className="areas"><Icon name="pin" />{julia.areas.join(" · ")}</p>
        <button className="textlink" onClick={() => jump("contact")}>Kontakta mig <Icon name="arrow"/></button>
      </div>
    </section>
    <Guide book={book} />
    <section id="experience" className="split wrap" tabIndex={-1}>
      <div className="editorial">
        <p className="kicker">Omdömen & försäljningar</p>
        <h2>Förtroende som betyder något.</h2>
      </div>
      <div className="profiles">
        <Visit href={julia.links.booli}><span>Kundomdömen</span>Booli</Visit>
        <Visit href={julia.links.hemnet}><span>Tidigare försäljningar</span>Hemnet</Visit>
        <Visit href={julia.links.official}><span>Min mäklarprofil</span>SkandiaMäklarna</Visit>
      </div>
    </section>
    <section id="contact" tabIndex={-1}>
      <Image src="/images/exterior.webp" alt="" fill unoptimized />
      <div className="wrap">
        <p className="kicker">Kontakt</p>
        <h2>Ska vi höras?</h2>
        <button className="pill light" onClick={book}>Boka värdering <Icon name="upRight" /></button>
        <div className="direct">
          <a aria-label="Ring Julia" href={`tel:${julia.contact.phoneHref}`}><Icon name="phone" />{julia.contact.phone}</a>
          <a aria-label="Skicka e-post" href={`mailto:${julia.contact.email}`}><Icon name="mail" />{julia.contact.email}</a>
        </div>
      </div>
    </section>
    <Valuation modal={modal} />
  </main>;
}
