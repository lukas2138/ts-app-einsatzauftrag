# Herkunft und Abgleich mit tz-app-einsatzauftrag

Übernommener Stand: `tz-app-einsatzauftrag@ed78f64`.
Der erste Commit in diesem Repo enthält bereits die Änderungen für Taktstruktur.

## Unterschiede

| Bereich | hier |
|---|---|
| Adresse | `einsatzauftrag.taktstruktur.de` in Links und QR-Codes (`src/codec.ts`) |
| Aussehen | Farben, Schrift, Logo und Schriftzug von Taktstruktur (in schmalen Fenstern eigene Zeile im Kopf); sonst Aufbau und Bedienung unverändert |
| Organisationsbezug | entfernt: Formularnummer und Name im Kopf der PDF, Beispiele, Texte, Verweise |
| Kopf der PDF | Titel schwarz auf weiß, ohne eigene Kennung, Organisation oder Logo über die ganze Breite (`src/vordruck/satz.ts`); kein Hinweis auf die App am Blattrand. Abschnittszeilen hellblau (`#B3CFFF`) statt gelb |
| Kennungen | `ts-einsatzauftrag` in Browser-Speicher und Sicherungsdatei. Sicherungsdateien lassen sich nicht austauschen |
| Datenformat von Link und PDF | unverändert (`#a=`, `einsatzauftrag:v1:`), PDFs lassen sich weiter in beiden Fassungen einlesen |
| Impressum, Datenschutz | zentral auf `taktstruktur.de`, keine eigene Impressumsseite |
| Übergabe an das Einsatztagebuch | entfernt, bis es das Einsatztagebuch bei Taktstruktur gibt (`etb.ts`, `geraete.ts`, `kopplung.ts`, `offline.ts`, `codeaustausch.ts`) |
| Handy als QR-Scanner für den PC | entfernt (`fernscanner.ts`), nutzte den fremden Vermittlungsdienst PeerJS |
| Veröffentlichung | in der Testphase nur von Hand |

## Korrekturen übernehmen

```bash
git remote add tz https://github.com/lukas2138/tz-app-einsatzauftrag.git   # einmalig
git fetch tz
git log --oneline ed78f64..tz/main                                         # was ist neu?
git cherry-pick -x <commit>                                                # einzelne Änderung übernehmen
npm run build
```

Beim Übernehmen darauf achten, dass keine Organisationsbezüge und keine alten Kennungen zurückkommen.
Danach hier eintragen, bis zu welchem Stand abgeglichen wurde.

**Zuletzt abgeglichen:** `ed78f64`
