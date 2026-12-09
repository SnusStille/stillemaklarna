# Checklista inför publicering

Publicera inte innan samtliga relevanta punkter har stängts.

- [ ] Få Julias skriftliga godkännande av innehåll, jag-formad presentation, kontaktuppgifter och personliga webbplats.
- [ ] Kontrollera arbetsgivarens regler och inhämta eventuellt nödvändigt godkännande för saklig arbetsgivarhänvisning och externa länkar.
- [ ] Verifiera kommersiella rättigheter till originalprojektets video, bilder och typsnitt. Byt ut allt material som saknar tillräcklig licens eller samtycke.
- [ ] Kontrollera att MIT-notisen och eventuella andra licensvillkor följer med distributionen.
- [ ] Verifiera yrkesroll, arbetsanknytning, telefon, e-post och verksamhetsområden igen mot officiella källor.
- [ ] Verifiera Julias registreringsstatus separat i FMI:s söktjänst om den ska anges.
- [ ] Om kundbetyg, statistik eller utmärkelser ska visas: kontrollera plattformsvillkor och återanvändningsrätt, källa, exakt mätperiod, definition, datum och aktualitet. Återpublicera inte kundcitat utan tillstånd.
- [ ] Kontrollera alla externa länkar och att aktuella bostäder/tidigare försäljningar fortsatt leder till officiella profiler.
- [ ] Ange den slutliga HTTPS-domänen i `NEXT_PUBLIC_SITE_URL` och verifiera canonical, sitemap och robots.
- [ ] Ta fram en social delningsbild vars kommersiella rättigheter är dokumenterade; koppla inte in den nuvarande `og.jpg` utan rättighetskontroll.
- [ ] Kör produktionsbuild och Playwright på desktop och mobil. Kontrollera tangentbord, kontrast, reducerad rörelse, fallback utan WebGL/video, länkar och konsolfel.
- [ ] Hantera de kvarvarande npm-audit-advisories för Next 15:s nästlade PostCSS. npm föreslår Next 16 för automatisk fix; godkänn och verifiera en majoruppgradering eller annan stödd lösning innan produktion.
- [ ] Kontrollera Core Web Vitals och bild-/videobandbredd på verkliga enheter och långsam anslutning.
- [ ] Bekräfta att inga analysverktyg, cookies, formulär eller personuppgiftsflöden har införts utan integritetsbedömning.
- [ ] Konfigurera och verifiera domänägarskap i Google Search Console efter att domänen är slutligt bestämd.