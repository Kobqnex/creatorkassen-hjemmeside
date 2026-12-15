# Creatorkassen hjemmeside, tidlig version

Dette er en tidlig version af hjemmesiden for Creatorkassen, en planlagt digital pakke til danske creators om skat, moms, mærkning af reklame og kontrakter.

Versionen er den første samlede udgave af siden og er dateret 13. december 2026. Den ligger her som åben kildekode for at vise, hvordan siden er bygget, og for at andre kan bruge strukturen som udgangspunkt for deres egen side.

Siden er ikke produktionsklar. De juridiske sider er udkast, som en jurist skal læse igennem, og sælgeroplysningerne er pladsholdere.

## Hvad der er med

| Fil eller mappe | Indhold |
| --- | --- |
| `index.html` | Forside med hero, indholdsoverblik og pris |
| `produkt.html` | Hvad pakken indeholder, og hvad den koster |
| `gratis-tjekliste.html` | Side hvor man henter den gratis mærkningstjekliste |
| `om-mig.html` | Hvem der står bag, og hvad siden ikke er |
| `kontakt.html` | Kontaktoplysninger |
| `handelsbetingelser.html` | Handelsbetingelser, udkast |
| `privatlivspolitik.html` | Privatlivspolitik, udkast |
| `cookiepolitik.html` | Cookiepolitik, udkast |
| `fortryd-aftale.html` | Fortrydelsesret, udkast |
| `css/style.css` | Al styling, ingen frameworks |
| `js/main.js` | Cookievalg, formularlogik og momsgrænse-beregner |
| `fonts/` | To skrifttyper, lagt lokalt |
| `img/` | Favicon og illustration |
| `downloads/` | Den gratis mærkningstjekliste som PDF |
| `start_mac.command`, `start_windows.bat` | Hjælpefiler til at starte en lokal server |

## Kør siden lokalt

Dobbeltklik på `index.html`, og siden åbner i browseren. Intet sendes videre.

Vil du have den som lokal server, så cookievalg og links opfører sig som på nettet:

```bash
python3 -m http.server 8080
```

Åbn derefter `http://localhost:8080`. Stop serveren med Ctrl og C.

## Teknisk

Siden er ren statisk HTML, CSS og JavaScript. Der er ingen framework, ingen build-proces, ingen eksterne scripts og ingen sporing. Al CSS og JavaScript ligger i to filer, og skrifttyperne er lagt lokalt, så siden ikke henter noget fra tredjepart.

Formularerne sender ikke noget i denne version. Det er slået fra med konstanten `PREVIEW` i `js/main.js`, indtil en mail- og betalingsløsning er koblet på.

## Forbehold

- De juridiske sider er udkast og er ikke gennemgået af en jurist.
- Sælgeroplysninger, CVR og e-mailadresse er pladsholdere.
- Indholdet er generel vejledning, ikke individuel rådgivning, og er ikke godkendt af Skattestyrelsen eller andre myndigheder.
- Siden er beregnet til personer over 18 år.

## Licens

MIT. Se [LICENSE](LICENSE).
