# Julia Stille

Personlig presentationssida för Julia Stille, fastighetsmäklare i Helsingborg.
Projektet bevarar Forma Studios ursprungliga filmiska scrollupplevelse och
anpassar panelernas innehåll, kontaktvägar och navigering till Julia.

Kommersiell publicering är inte godkänd. Se [LEGAL.md](LEGAL.md) och
[PRELAUNCH.md](PRELAUNCH.md) för rättighetsstatus och återstående kontroller.
Källor och verifieringsdatum dokumenteras i [RESEARCH.md](RESEARCH.md).

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — designtokens finns i `app/globals.css`.
- **GSAP 3** — `ScrollTrigger` låser videoupplevelsen till scrollpositionen.
- **Kontakt** sker via `tel:` och `mailto:`; sidan samlar inte in förfrågningar.

## Scrollupplevelsen

En **preloader** visar samma exteriörbild som videon öppnar med, Julias namn
och en tunn laddningsindikator. Scroll låses tills videon har buffrat
tillräckligt och övergår sedan till den identiska första bildrutan.

`components/Experience.tsx` låser vyn under **600vh** scroll. Positionen
mappas till ett värde mellan `0` och `1` som styr upplevelsen:

- **Video** — `walkthrough.mp4` spelas inte upp automatiskt. Scrollpositionen
  flyttar videons aktuella bildruta framåt eller bakåt.
- **Paneler** — fem `.glass`-paneler visas i separata progressfönster
  (`PANEL_RANGES`) och tonas in och ut.
- **Förloppslinje** — en tunn linje längs högerkanten visar hur långt man kommit.
- **Scrollhint** — visas i början och tonas bort när besökaren börjar scrolla.

Navigeringen går till bestämda delar av den låsta sekvensen (`SCROLL_TARGETS`).
På mobil används vanliga sektioner och ankarlänkar.

## Prestanda

Upplevelsen anpassas efter enheten:

- **Mobil och touch** — videon ersätts av en fast bakgrundsbild. Panelerna
  staplas i vanliga sektioner och visas med IntersectionObserver.
- **Enheter med lägre prestanda** — använder 720p-video, enklare övergångar
  och en mörkare panelton utan bakgrundsoskärpa.
- **Desktop** — den fullständiga scrollstyrda videon och panelupplevelsen.

GSAP sätter `will-change` endast under övergångar. ScrollTriggers och
lyssnare tas bort när komponenterna avmonteras.

## Designsystem

Färgpalett och glasmaterial ärvda från originaldesignen anpassar sig till
ljusnivån i videobilden. Ingen ny logotyp eller arbetsgivarprofil har lagts till.

| Token | Värde | Användning |
| --- | --- | --- |
| `--color-white` | `#fafaf8` | Text ovanpå video |
| `--color-charcoal` | `#111110` | Sidans grund |
| `--color-concrete` | `#8a8a85` | Diskreta etiketter |

**Typografi**
- **PP Editorial New** — rubriker.
- **Neue Montreal** — gränssnitt och brödtext.

Typsnitten laddas lokalt via `next/font/local` (`app/fonts.ts`). Kontrollera
kommersiella licenser före publicering; se [LEGAL.md](LEGAL.md).

## Structure

```
app/
  config/julia.ts # innehåll, kontaktuppgifter och källor
  layout.tsx      # typsnitt, metadata, <Cursor /> och <Navbar />
  page.tsx        # profil, strukturerad data och <Experience />
  robots.ts       # robots.txt
  sitemap.ts      # sitemap.xml när domän är konfigurerad
  globals.css     # designtokens, basstilar och glasytor
  fonts.ts        # next/font/local
  fonts/          # lokala fontfiler; rättigheter behöver verifieras
components/
  Experience.tsx  # desktopsekvens och mobilvy
  panels.tsx      # sidans innehållspaneler
  Navbar.tsx      # fast navigering
  Footer.tsx      # kontakt, avsändare och källänkar
  Cursor.tsx      # anpassad pekare
public/videos/    # originalvideo; kommersiella rättigheter ej verifierade
public/images/    # originalbilder; kommersiella rättigheter ej verifierade
```

## Custom cursor

`components/Cursor.tsx` ersätter muspekaren med ett tunt hårkors på enheter
med precisionspekare. Positionen följer pekaren direkt.

- **Interaktiva element** — hårkorset vrids och dras samman.
- **Text** — pekaren blir en I-balk anpassad till textstorleken.
- **Glasytor** — hårkorset öppnas upp.

Endast precisionspekare påverkas. Reducerad rörelse respekteras.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run test:e2e # Playwright-smoketester
```

Ange `NEXT_PUBLIC_SITE_URL` med den slutliga HTTPS-domänen för canonical,
sitemap och robots. Utan värdet lämnas canonical och sitemap tomma i väntan på
bekräftad domän.

## Publicering

Publicera inte innan rättigheter till originalvideon, bilderna och typsnitten
har klarerats. Kontrollera även Julias godkännande och arbetsgivarens regler.
Se [PRELAUNCH.md](PRELAUNCH.md) för hela checklistan.
