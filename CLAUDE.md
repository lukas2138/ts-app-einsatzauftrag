# Regeln für Änderungen an ts-app-einsatzauftrag

## Anleitung immer mitpflegen (verbindlich)

`anleitung.html` beschreibt die Nutzung und alle Möglichkeiten der App. **Bei jeder Änderung** an Funktionen,
Bedienung, Knopf- oder Feldbeschriftungen, Formaten, PDF-Ausgabe, Weitergabe/Einlesen, Tabellen, Grenzen oder Verhalten
**wird `anleitung.html` im selben Commit angepasst**. Die Anleitung darf nie etwas beschreiben, das es nicht (mehr) gibt,
und muss jede neue Funktion enthalten. Danach `README.md` auf Stimmigkeit prüfen.
`test/anleitung.test.ts` prüft, dass jeder Knopf der App in der Anleitung vorkommt.

Ausnahme: rein interne Änderungen ohne sichtbare Auswirkung (Refactoring, Tests, Build).

## Weitere Arbeitsweise

- Vom Nutzer im Chat genannte Issues als GitHub-Issue im Repo anlegen und mit `Fixes #n` im Commit schließen.
- Sprache in Oberfläche, Anleitung, Commits und Issues: Deutsch.
- `npm run build` (Typprüfung + Tests + Build) muss vor dem Push durchlaufen.
- Link und QR-Code verwenden die feste Adresse `https://einsatzauftrag.taktstruktur.de/` (`src/codec.ts`, `APP_ADRESSE`).
- Grundsätze der App: Daten bleiben lokal; Einlesen überschreibt nie einen vorhandenen Auftrag; Text in den Abschnitten
  wird in der PDF nie abgeschnitten.
- Felder, Tabellenspalten und Einlesen kommen aus `src/felder.ts`; `data-feld` in `index.html` verweist darauf.
- **Keine Bezüge zu einer Organisation:** keine Namen, Kürzel, Formularnummern, Logos, Verweise oder Beispiele, auch nicht in PDF
  und Dateiformaten. Beispiele neutral mit „Musterstadt“. Kennung, Organisation und Logo trägt nur der Nutzer selbst ein.
- Eigene Kennungen `ts-einsatzauftrag` (Browser-Speicher, Sicherungsdatei).
- Getrennte Kopie von tz-app-einsatzauftrag: Unterschiede und Abgleich in `docs/herkunft.md` pflegen. tz-app-einsatzauftrag wird von hier aus nicht geändert.
- Keine fremden Server ansprechen, ohne vorher die Datenschutzerklärung in `taktstruktur-website` anzupassen.
- Farben und Schrift wie in `taktstruktur-website` (`docs/gestaltung.md`); Königsblau nur für die wichtigste Aktion.

## Herkunft und Lizenz (EUPL-1.2)

- Grundlage ist `wattnpapa/einsatzauftrag`. Copyright-Vermerke, `LICENSE` und der Hinweis auf Grundlage und Quellcode in der Fußzeile
  bleiben erhalten.
- Wird eine Datei mit dem Vermerk „Unverändert“ geändert, ihn im Dateikopf durch „Geändert am …“ ersetzen.
- Die Lizenz verlangt, dass der Quellcode der veröffentlichten App zugänglich ist. Vor einer Umstellung dieses Repos auf privat klären, wo er bereitsteht.
- Das Datenformat von Link (`#a=`) und PDF (`einsatzauftrag:v1:`) ist mit der Grundlage austauschbar – nicht ohne Not ändern.
