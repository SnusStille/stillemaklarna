# Ändringar

- Ersatte sidans synliga Forma Studio-innehåll med en svensk, personlig mäklarpresentation för Julia Stille. Den befintliga desktopvideon, GSAP ScrollTrigger-sekvensen, preloadern, panelstrukturen, mobilfallbacken och cursorinteraktionen är bevarade.
- Anpassade delade paneler till introduktion, presentation, källänkar för kundomdömen, bostads-/profilhänvisningar och kontakt. Ogrundade statistikvärden, utmärkelser och kundcitat återpubliceras inte.
- Uppdaterade navigation, sidfot och metadata. Sidfoten anger att detta inte är en officiell webbplats för SkandiaMäklarna och innehåller länken `Developed by Stilledev`.
- Ersatte kontaktformuläret och dess server action med professionella `tel:`- och `mailto:`-länkar. Ingen personuppgiftsinsamling görs på sidan.
- Lade till central profilkonfiguration i `app/config/julia.ts`, JSON-LD av typen `ProfilePage`/`Person` och route handlers för `robots.txt` och `sitemap.xml`. Canonical/sitemap konfigureras först när `NEXT_PUBLIC_SITE_URL` är satt till den verkliga domänen.
- Serverrenderade introduktionspanelen i pre-hydration-vyn och lade till ett test av rå HTML. Skapade en egen Open Graph-bild utan externa/licensierade fotografier.
- Uppdaterade Playwright-smoketester och npm-paketnamn.
- Skapade `RESEARCH.md`, `LEGAL.md`, `CHANGES.md` och `PRELAUNCH.md` för källor, rättighetsstatus och publiceringskontroller.

## Medvetet oförändrat

Den filmiska bakgrunden och dess medier behålls för lokal utveckling. Rättigheterna är inte verifierade och dokumenteras som ett publiceringshinder i `LEGAL.md`.