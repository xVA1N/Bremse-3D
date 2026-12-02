# Bremse-3D · Druckluftbremse Übungsstand

Interaktive Lernumgebung zur Lkw-Druckluftbremsanlage (Klasse C/CE) als einzelne HTML-Datei.

Startseite ist die **3D-Werkstatt**: Gliederzug, Sattelzug, Solo-Lkw oder Pkw im 3D-Modell erkunden, geführte Rundgänge (Weg der Luft bzw. vom Pedal zur Bremse), Fehlersuche direkt am Modell mit sichtbaren Fehlerbildern und Schnittmodelle (Luftpresser, Kombizylinder, Membranzylinder, Tandem-Hauptbremszylinder, Bremssattel) mit Explosionsansicht.

- **Grundlagen:** Prinzip, Bereiche, vier Kreise, Richtwerte, Zwei-Leitungs-Anlage, Federspeicher, Abfahrtkontrolle, Vorschriften
- **Bauteile:** alle Bauteile mit Aufgabe, Merksatz und typischem Fehler, im 2D-Plan oder 3D-Modell
- **Simulator:** Druckaufbau, Bremsen, Feststellbremse, ALB, Anhänger, Abreißprüfung, 8 Vollbremsungen
- **EBS:** elektronisches Bremssystem per Schalter zuschaltbar (Steuergerät, Achsmodulatoren, ISO 7638, Redundanz, Warnleuchten)
- **Fehlersuche:** 19 eingebaute Fehler mit Fahrermeldung, Diagnose und Fehlversuchen
- **Bremsenprüfstand:** Rollenbremsprüfstand in 3D mit Anzeige, Rollwiderstand, Bremskraft je Rad, Differenz, Unrundheit, Feststellbremse und Prüfprotokoll mit Abbremsung
- **Werkstattaufträge:** 9 Aufträge mit versteckten Fehlern, Pflicht-Arbeitsschritten (Prüfstand, Dichtheitsprobe, Abreißprüfung …), Befund und Punkten
- **Pkw-Hydraulik:** Grundlagen, Simulator mit Bremskraftverstärker, Tandem-Hauptbremszylinder, ABS, X/II-Kreisaufteilung, Bremsflüssigkeit (DOT-Siedepunkte), Bremsentemperatur, 11 Fehler, 2D-Plan und 3D-Modell, eigener Rollenbremsprüfstand und 8 Werkstattaufträge
- **An- und Abkuppeln:** Reihenfolge üben für Gliederzug und Sattelzug (Auf- und Absatteln)
- **Quiz:** Prüfungsfragen mit Wiederholung der falschen Antworten

Die 3D-Ansicht zeigt wahlweise Gliederzug (Anhänger) oder Sattelzug (Auflieger), in einer Werkstatt mit Montagegrube oder auf der Landstraße (three.js r128 über CDN).

## Starten

`index.html` im Browser öffnen. Für die 3D-Ansicht ist eine Internetverbindung nötig (three.js wird von cdnjs/jsDelivr geladen).

`3d-vorschau.html` ist die erste, eigenständige 3D-Vorschau.

## Für Entwickler

Hinweise zu Aufbau, Regeln und Tests stehen in `CLAUDE.md`. Schnelltest: `node tools/check.js` (Playwright).

## Hinweis

Druckwerte sind Richtwerte für die klassische 8-bar-Anlage. Maßgeblich sind die Betriebsanleitung des Fahrzeugs und die jeweils gültige Fassung von StVZO und UN-Regelung Nr. 13.
