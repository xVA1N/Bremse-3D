# CLAUDE.md – Bremse-3D

Interaktive Lernumgebung zur Lkw-Druckluftbremsanlage (Klasse C/CE) und zur Pkw-Hydraulikbremse. Zielgruppe: Auszubildende (Kfz-Mechatronik, Berufskraftfahrer). Alles läuft in **einer** HTML-Datei, ohne Build-Schritt. Veröffentlicht über GitHub Pages (`main`, Wurzelverzeichnis).

## Sprache und Ton

- Oberfläche, Erklärtexte, Commit-Messages und Antworten an den Nutzer: **Deutsch**.
- Fachbegriffe wie in der Ausbildung bzw. Fahrschule verwenden (Vorratsbehälter, Betriebsbremsventil, Relaisventil, ALB, Federspeicher, Kupplungskopf Vorrat (rot) bzw. Bremse (gelb), Hauptbremszylinder …).
- Druckwerte sind Richtwerte der klassischen 8-bar-Anlage. Vorgaben: StVZO und UN-Regelung Nr. 13. Fachliche Angaben nicht erfinden; im Zweifel nachfragen oder als Richtwert kennzeichnen.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Die komplette App (HTML, CSS und JS in einer Datei, ~3300 Zeilen) |
| `tools/check.js` | Automatischer Test (Playwright): JS-Fehler, Leitungskollisionen, Schnittmodelle |
| `3d-vorschau.html` | Erste 3D-Vorschau, eigenständig und nicht mehr gepflegt |
| `README.md` | Kurzbeschreibung für GitHub |
| `.nojekyll` | Für GitHub Pages |

## Technik

- Vanilla JS, kein Framework, kein Bundler. three.js **r128** von cdnjs, `OrbitControls` und `RoomEnvironment` von jsDelivr (`three@0.128.0/examples/js/...`). Keine neueren three-APIs verwenden (z. B. kein `outputColorSpace`, keine ES-Module).
- Der gesamte App-Code steckt in **einem IIFE** im letzten `<script>`. Globale Testhelfer werden bewusst über `window.__…` freigegeben.
- Routing über den Hash (`#start`, `#grundlagen`, `#pkw` …): die Arrays `PAGES`, `CH`, `CHDESC`, `NAVGROUPS` sowie `route()`, `applyView()`, `currentPage()`.
- Es gibt **eine** 3D-Szene (`init3D()`). `mount3D(box, mode)` verschiebt die Canvas zwischen den Ansichten (`world`, `bench`, `bauteile`, `pruefstand`, `pkw`, `pkstand`).
- Gespeichert wird nur Komfort in `localStorage` (Ergebnisse, Umgebung), immer in `try/catch`.

### Wichtige Abschnitte in `index.html` (Kommentar-Marker suchen)

- `/* ---------- Bauteile ---------- */`: Bauteilliste (`id`, Name, Aufgabe, Merksatz, Fehler)
- `/* ---------- Fehlerkatalog ---------- */`: Lkw-Fehler mit `id`
- `/* ---------- Zustand ---------- */`: Lkw-Simulation, globales `S`, `step(dt)`, `has(id)` für `S.fault`/`S.fault2`
- `/* ---------- 3D-Ansicht ---------- */`: `init3D()` mit folgenden Teilen:
  - Helfer: `addTo`, `box`, `cylX/Y/Z`, `M()`, `MAT{…}`, `parts{id:[meshes]}`, `obstacles`, `pipe()`
  - Werkstatt, Landstraße, Rahmen, Fahrerhaus, Bauteile, Sattelzug, Leitungen, EBS, Prüfstand
  - `// ---- Pkw mit hydraulischer Bremse ----`: Gruppe `pkG`, `pAdd/PB/PX/PZ`, `PL()` für Leitungen
  - `// ---- Fehler am Modell sichtbar machen ----`: `fxUpdate`
  - Röntgen: `applyX()`, `setXray()`, `peek(id)` (Fahrerhaus bzw. Karosserie wird beim Anklicken verdeckter Teile durchsichtig)
- `/* ---------- Pkw mit hydraulischer Bremsanlage ---------- */`: `P`, `pkStep`, `pkHas`
- `/* ---------- Bremsenprüfstand ---------- */` (`PS`) und `/* ---------- Pkw: Prüfstand ---------- */` (`PKS`)
- `/* ---------- Werkstattaufträge ---------- */` (`WO`, `ORDERS`) und `/* ---------- Pkw: Werkstattaufträge ---------- */` (`PWO`, `PK_ORDERS`)
- `/* ---------- Schnittmodelle: Bauteile von innen ---------- */`:
  - `CUT_…`-Definitionen und `var CUT={bauteilId:def}`
  - `cutBuild(def)` mit einem `if(def.m==='…')`-Block pro Modell: `tristop`, `membran`, `hbz`, `sattel`, `komp`
- `/* ---------- 3D-Werkstatt (Hauptbildschirm) ---------- */`: `W`, `TOURS`, `wTourStart`, `wPick`, `wFaultNew`

## Regeln für 3D-Änderungen

1. **Leitungen dürfen nicht durch Rahmen, Bauteile oder andere Leitungen laufen.** Nach jeder Änderung an Geometrie oder Leitungen müssen `window.__pipeCheck()` (für jede Variante `deichsel`, `sattel`, `solo`) und `window.__pkCheck()` ein leeres Array liefern. Absichtlich vertauschte Leitungen (`p.swap`) sind ausgenommen.
2. Neue anklickbare Bauteile bekommen eine `id`, die in der Bauteilliste existiert. Ein neues Schnittmodell wird in `CUT` eingetragen; dann erscheint im Info-Fenster automatisch „Von innen ansehen“.
3. Fahrerhaus und Pkw-Karosserie sind undurchsichtig. Wer neue verdeckte Teile anlegt, ergänzt deren `id` in `peek()`. Neue Materialien, die beim Röntgen durchsichtig werden sollen, kommen in `D3.xrayExtra`.
4. Licht und Schatten: Schatten werfen nur undurchsichtige Meshes; das wird am Ende von `init3D` per `scene.traverse` gesetzt. Neue Meshes, die nach `init3D` entstehen, brauchen `castShadow` bzw. `receiveShadow` selbst.
5. Mobil mitdenken: Die Seite muss bei 390 px Breite ohne horizontales Scrollen funktionieren, und die 3D-Leisten müssen einklappbar bleiben.

## Testen

```bash
npm i -D playwright    # falls Playwright fehlt (Chromium ist in Claude-Cloud-Sessions vorinstalliert)
node tools/check.js            # braucht Internet für three.js
node tools/check.js --shot     # zusätzlich Screenshot check.png
THREE_LIB=/pfad/libs node tools/check.js   # offline: three.min.js, OrbitControls.js, RoomEnvironment.js lokal
```

Erwartet: alle Leitungen „OK“, alle Schnittmodelle geöffnet, „JS-Fehler: keine“, Exit-Code 0. Vor jedem Commit ausführen. Bei optischen Änderungen zusätzlich Screenshots ansehen (3D-Werkstatt, Pkw, Röntgen, Mobilbreite).

Syntax-Schnellcheck ohne Browser: den Inhalt des letzten `<script>` herausziehen und `node --check` darauf ausführen.

## Arbeitsweise

- Änderungen direkt in `index.html` vornehmen. Große Blöcke nur gezielt ersetzen (eindeutige Ankerstrings), nicht die ganze Datei neu schreiben.
- Commit-Messages auf Deutsch und kurz, z. B. `Schnittmodell Luftpresser mit Lamellenventilen`.
- Nach dem Push aktualisiert GitHub Pages die Seite in 1–2 Minuten.
- Dem Nutzer am Ende kurz auf Deutsch sagen, was sich geändert hat, wo man es findet (Klickweg) und was getestet wurde.
