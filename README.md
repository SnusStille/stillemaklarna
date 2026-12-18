# Julia Stille

Personlig presentationssida för Julia Stille, fastighetsmäklare i Helsingborg.
Besökaren kan bläddra mellan fyra vyer av ett hus, spela en husfilm,
läsa guider för köp och försäljning samt skriva en värderingsförfrågan.

Kommersiell publicering är inte godkänd. Se [LEGAL.md](LEGAL.md) och
[PRELAUNCH.md](PRELAUNCH.md) för rättighetsstatus och återstående kontroller.
Källor och verifieringsdatum dokumenteras i [RESEARCH.md](RESEARCH.md).

## Teknik och innehåll

- Next.js 15 (App Router), React 19 och TypeScript. Sidan genereras statiskt.
- Ändra verifierade kontaktuppgifter, områden och länkar i `app/config/julia.ts`.
- `components/Experience.tsx` innehåller galleriet, guiderna och kontaktvägarna.
  Galleriet stöder svep, piltangenter och knappar. Filmen laddas på begäran.
- `components/Valuation.tsx` bygger ett lokalt mejlutkast med besökarens val.
  Besökaren skickar själv via sin mejlapp. Inga svar lagras på servern.
- `app/globals.css` hanterar layout, färger, typsnitt och reducerad rörelse.
- Bildfilerna i WebP och videon i `public/videos/tour` är versioner av
  projektets befintliga material. Se licensinformationen ovan.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run test:e2e # Playwright-smoketester
```

Canonical, sitemap, robots och delningsbild använder https://stillemaklarna.vercel.app
som standard. Ange `NEXT_PUBLIC_SITE_URL` vid byte av domän.

## Publicering

Publicera inte innan rättigheter till originalvideon, bilderna och typsnitten
har klarerats. Kontrollera även Julias godkännande och arbetsgivarens regler.
Se [PRELAUNCH.md](PRELAUNCH.md) för hela checklistan.
