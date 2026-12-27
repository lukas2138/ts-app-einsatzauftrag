# ts-app-einsatzauftrag

Web-App von **Taktstruktur** für den **Einsatzauftrag**: ausfüllen, als PDF (DIN A4) ausgeben, per Link und QR-Code weitergeben.
Alles läuft im Browser, ohne Anmeldung und ohne eigenen Server.

**Adresse:** https://einsatzauftrag.taktstruktur.de/ (GitHub Pages)

Grundlage ist [wattnpapa/einsatzauftrag](https://github.com/wattnpapa/einsatzauftrag) von Johannes Rudolph (EUPL-1.2).
Die App ist eine getrennte Kopie. Unterschiede und das Übernehmen von Korrekturen: [docs/herkunft.md](docs/herkunft.md).

## Funktionen

Die Bedienungsanleitung steht in der App unter **„Anleitung“** (`anleitung.html`) und wird bei jeder Änderung angepasst.

- **Vordruck** mit allen Feldern (1a–1c, 2, 3a–3c, 4a–4g, 5, Unterschrift, Abgesandt) und **Live-Vorschau**
- **PDF** (A4, Vektortext): Schrift automatisch 10 bis 8 pt, möglichst eine Seite, sonst Fortsetzungsseiten;
  die Eingaben stecken zusätzlich in den Metadaten, die PDF lässt sich wieder einlesen
- **Übung**: Wasserzeichen „ÜBUNG“ auf jeder Seite
- **Nächster Auftrag / Auftrag kopieren** mit hochgezählter lfd. Nr.
- **Weitergabe**: PDF teilen, Link (`#a=…`), QR-Code (mehrteilig `#q=…` bei langen Aufträgen), QR-Codes als PDF
- **Viele Aufträge** aus Excel (.xlsx) oder CSV, mit Vorlagen zum Herunterladen
- **Kopf und Schrift**: eigene Kennung, Organisation und eigenes Logo (freiwillig), feste Schriftgröße
- Mehrere Einsatzaufträge in der Liste, Sicherung als Datei, hell/dunkel, offline-fähig

Die App spricht keine fremden Server an.

## Veröffentlichen

Das Repo bleibt öffentlich, weil die EUPL-1.2 zugänglichen Quellcode verlangt.

Jeder Push auf `main` baut die App und veröffentlicht sie.

Einmalig nötig:

1. *Settings → Pages → Source*: „GitHub Actions“
2. *Settings → Pages → Custom domain*: `einsatzauftrag.taktstruktur.de`
3. DNS beim Domainanbieter: CNAME `einsatzauftrag` → `lukas2138.github.io`

Auf der Startseite und in der Datenschutzerklärung erscheint die App über `src/anwendungen.json` in `taktstruktur-website`.

## Entwickeln

```bash
npm ci
npm run dev        # Entwicklungsserver
npm test           # Tests
npm run build      # Typprüfung, Tests und Build nach dist/
```

| Pfad | Inhalt |
|---|---|
| `index.html`, `src/style.css` | Oberfläche, Farben von Taktstruktur |
| `anleitung.html`, `src/seite.ts` | Anleitung |
| `src/main.ts` | Bedienung |
| `src/vordruck/` | Satz und Zeichnung des Vordrucks (aus der Grundlage, Kopf in `satz.ts` geändert) |
| `src/felder.ts` | Felder, Tabellenspalten, nächster Auftrag |
| `src/csv.ts`, `src/excel.ts`, `src/logo.ts`, `src/vorschau.ts` | Tabellen, Logo, Vorschau |
| `src/auftrag.ts` | Bezeichnung, freie Nummer, Erkennen gleicher Aufträge |
| `src/pdf.ts` | PDF mit jsPDF, Daten in den Metadaten |
| `src/codec.ts` | Link, QR-Kodierung, PDF und Sicherungsdatei lesen |
| `src/qr.ts`, `src/qrleser.ts` | QR-Code erzeugen und lesen |
| `src/speicher.ts`, `src/thema.ts`, `src/zeit.ts` | Ablage im Browser, hell/dunkel, Zeitformate |
| `test/` | Tests |

## Lizenzen

**EUPL-1.2**, siehe [LICENSE](LICENSE), wie die Grundlage, Copyright (c) 2025-2026 Johannes Rudolph.
Übernommene Dateien sind im Dateikopf gekennzeichnet; bearbeitet am 15.12.2026 und 27.12.2026.

- jsPDF, ExcelJS, fflate, qrcode-generator (Kazuhiko Arase): MIT · jsQR (Cosmo Wolfe): Apache 2.0
- Schrift Montserrat: SIL Open Font License 1.1 (`public/lizenz-montserrat.txt`)
