# Full Spectrum Audit: bpe.boehm.vc

**Datum**: 24.11.2026
**Modus**: Repo Health (ganze Website, gerendert bei 375, 768 und 1440 px)
**Quelle**: index.html, Commit 8a315a1
**Lenses**: 7/10 — Design, UX, Frontend, Repo, Production, Performance, Accessibility
**Ausgelassen**: Backend (kein Server-Code), Structural (eine einzige Datei), DX (keine Entwickler-Schnittstelle)

## Master Verdict: NEEDS REWORK

Technisch ist die Seite schnell und sauber gebaut. Das Kontaktformular meldet aber Erfolg, ohne etwas zu senden: Anfragen gehen verloren. Dazu kommen englische Reste in allen anderen Sprachen und fehlende Datenschutz-Angaben.

| Lens | Urteil | Kritisch | Empfehlungen |
|---|---|---|---|
| Design | Mit Änderungen | 0 | 4 |
| UX | Überarbeiten | 2 | 2 |
| Frontend | Mit Änderungen | 1 | 2 |
| Repo | Mit Änderungen | 0 | 2 |
| Production | Überarbeiten | 2 | 3 |
| Performance | Freigabe | 0 | 2 |
| Accessibility | Mit Änderungen | 2 | 5 |

## Kritisch (zuerst beheben)

| # | Problem | Lens | Stelle | Folge | Lösung |
|---|---|---|---|---|---|
| 1 | Formular zeigt „Anfrage vermerkt“, sendet aber nichts und leert die Felder | UX, Production | index.html:1262 | Jede Anfrage geht verloren | Versanddienst anbinden; bis dahin E-Mail-Adresse zeigen, keine Erfolgsmeldung |
| 2 | Englischer Text bleibt in DE, PT, JA, ZH stehen | UX, Frontend | z. B. index.html:598, 599, 620, 621, 628, 629, 650–652 | Wirkt unfertig | Betroffene Texte mit data-i18n versehen und übersetzen |
| 3 | Einwilligung wird abgefragt, aber es gibt keine Datenschutzerklärung; Google Fonts wird von Google geladen | Production | index.html:855, Head | Rechtliches Risiko, bitte rechtlich prüfen lassen | Datenschutz- und Impressumsseite; Schrift lokal oder Systemschrift |
| 4 | Mobiles Menü: geschlossen, aber per Tastatur erreichbar (8 Links unsichtbar im Fokus) | Accessibility | .side, index.html ab 338 | Fokus verschwindet | visibility:hidden im geschlossenen Zustand, Escape schließt |
| 5 | Hero-Grafik hat role="img": der Text „Unsere Philosophie“ ist für Screenreader unsichtbar, die Beschreibung ist nur Englisch | Accessibility | .hero-visual | Inhalt fehlt | role entfernen, SVG bleibt aria-hidden |

Zu Punkt 2, nicht übersetzte Texte: Identify Opportunities…, Value Investing, Active Value Creation, Cash Flow & Capital Growth, Risk Management, Buy · Renovate · Sell, Buy · Renovate · Hold, Capital Appreciation, Recurring Rental Income, Asset Tokenisation, Regulation, Technology & Security, Mining Revenue, Operating Costs, Return on Investment, Technology & Efficiency, Market Risk; außerdem Acquisition und Renovation & Modernisation in den Kästen.

## Übergreifend (mehrere Lenses)

| Thema | Lenses | Ursache | Gemeinsame Lösung |
|---|---|---|---|
| Viele Einzelwerte statt System | Design, Repo | 18 Schriftgrößen, 9 verschiedene Eckenradien, Inline-Styles | Kleine feste Skala (im Muster umgesetzt) |
| Sprache nur per JavaScript | Frontend, Production (SEO) | Eine URL für fünf Sprachen | Eigene URLs /de/, /pt/ … mit hreflang |
| Vorlage im Hosting-Stil (Seitenleiste, graue Tabellen) | Design, UX | Ursprüngliche Vorlage | Neues Layout, siehe muster-apple.html |

## Lens-Berichte

### 1. Design — Mit Änderungen
Farb-Tokens vorhanden. 18 Schriftgrößen (10,5 bis 42 px) und 9 Radien (inkl. 999 px und 50 %) sind zu viele. Jeder Inhalt steckt in Kästen mit grauem Kopf, dadurch hat nichts Vorrang. Vier gleichwertige Pillen im Hero, keine Hauptaktion. Nummern 01/02/03 ohne echte Reihenfolge. Kein Dark Mode (bewusst hell, in Ordnung).
Zustände: Hover vorhanden; Fokus nur bei Sprachwahl und Formularfeldern gestaltet; Fehlerzustand des Formulars nur Browser-Standard.

### 2. UX — Überarbeiten
Reise: Ankommen OK → Bereich finden OK → Lesen WARN (Textzeilen bis ca. 100 Zeichen, mobil 16.138 px lang) → Anfragen FAIL (nichts wird gesendet) → Rückmeldung FAIL (falsche Erfolgsmeldung). Keine alternative E-Mail oder Telefonnummer auf der Seite.

### 3. Frontend — Mit Änderungen
Sprachwechsel sauber gelöst, localStorage abgesichert. Fest eingebaute englische Texte (siehe 2). Ohne JavaScript bleiben alle .reveal-Blöcke unsichtbar (opacity:0). Sprachumschaltung aktualisiert Titel und Beschreibung der Seite nicht.

### 4. Backend — ausgelassen (kein Server-Code)
### 5. Structural — ausgelassen (eine Datei)

### 6. Repo — Mit Änderungen
123 KB in einer Datei, gemischt aus HTML, CSS, Skript und Übersetzungen. Für eine Seite vertretbar; für eigene Sprach-URLs sollte getrennt werden. Leere Ordner intern/ und site/.

### 7. Production — Überarbeiten
Hosting, HTTPS und HSTS in Ordnung. Es fehlen weitere Schutz-Header (Content-Security-Policy, X-Content-Type-Options, Referrer-Policy). 404-Seite ist nur der Vercel-Standard. Kein Fehler-Monitoring. Rückfall jederzeit über Git möglich.

### 8. DX — ausgelassen

### 9. Performance — Freigabe
PageSpeed mobil (früher heute gemessen): 99. Bilder könnten kleiner sein: btc-mining.webp 368 KB, renovation-vor-ort.jpg 241 KB (angezeigt mit 180 px). Schrift von Google ist eine zusätzliche Verbindung.

### 10. Accessibility — Mit Änderungen
Kontrast automatisch geprüft: nur die Schrittnummern 1–4 (.bpe-num) liegen mit 4,22:1 unter 4,5:1; Text auf Verläufen wurde nicht gemessen. Sprachknöpfe nur 31 px hoch. Kein Sprunglink zum Inhalt. Erfolgsmeldung ohne aria-live. Eingabefelder 15 px (iPhone zoomt hinein). Überschriften in richtiger Reihenfolge, Formularfelder beschriftet.

## Nicht geprüft
Echte Screenreader, echte iPhones, Safari und Firefox, rechtliche Bewertung.
