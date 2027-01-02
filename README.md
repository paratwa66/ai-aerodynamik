# AI Aerodynamik

**Aerodynamik für Flugmodelle, in Sätzen statt in Zahlenkolonnen.** Modelltyp wählen, Spannweite und Gewicht eingeben, Ergebnis lesen: Schwerpunkt, Start, Landung, Reiseflug, Kurve, Looping, Gleitflug und passendes Profil.

> ## ⚠️ Absolute Beta-Version
>
> - **Nur für Flugmodelle.** Nicht für bemannte Luftfahrzeuge verwenden, auch nicht für Ultraleicht oder Eigenbau.
> - **Die Ergebnisse können falsch sein.** Das Programm ist neu und wenig erprobt. Prüfe den Schwerpunkt mit einer zweiten Methode und beginne beim Erstflug an der vorderen Grenze.
> - **Keine Garantie, keine Haftung.** Die Nutzung erfolgt auf eigenes Risiko. Für Schäden wird nicht gehaftet, soweit das gesetzlich zulässig ist.

![Startseite](docs/bilder/start.png)

[English summary](README_EN.md)

## Herunterladen

**[AI Aerodynamik 0.12 Beta herunterladen](https://github.com/paratwa66/ai-aerodynamik/blob/main/programm/AI%20Aerodynamik.html)**

Auf der Seite, die sich öffnet, rechts oben auf das Symbol mit dem Pfeil nach unten klicken („Download raw file“). Die gespeicherte Datei doppelklicken, fertig. Sie läuft auf allen Systemen im Browser, geprüft in Chrome. Sie braucht kein Internet und sendet keine Modelldaten. Mit Internet wird nur die Schrift bei Google Fonts geladen.

Eine eigenständige Windows-Fassung von 0.12 gibt es noch nicht. **Bitte 0.9.0 nicht mehr benutzen:** Nurflügel aus STL-Dateien bekamen dort einen falschen Schwerpunkt, siehe [Änderungen](CHANGELOG.md).

## Was es kann

- **20 Modelltypen:** Trainer, Kunstflug, 3D, Doppeldecker, Aircombat, Warbird, Impeller-Jet, die Segelflugklassen F3K bis F5J, Großsegler, Elektrosegler, Pfeil-Nurflügel, Brett und Horten. Arado Ar 234 und Me 262 sind Beispielrechnungen.
- **Flugfälle mit Ampel:** Jeder Fall wird in Sätzen erklärt, mit Tipps zur Verbesserung.
- **244 Profile:** NACA, Clark Y und wenige andere alte Profile, geordnet nach Familien, mit Suche und Favoriten. Andere Profile lassen sich als DAT-Datei laden.
- **Zwei Rechenwege:** Verfahren nach XFLR5 mit XFOIL oder der bisherige Weg mit NeuralFoil, auf Wunsch im Vergleich mit Ampel.
- **Flügel von oben und in 3D:** wächst beim Eintippen mit, mit Maßen an jeder Trennstelle.
- **Expertenansicht:** Auftriebsverteilung, ca entlang der Fläche, Gleitzahl, Gleitwinkel und Sinken.
- **Kurvenkampf für Aircombat:** engster Radius, Grenze bis zum Abriss und Fahrtverlust in der Kurve.
- **Wirbelansicht:** zeigt, wo die Fläche trägt und wie der Nachlauf aussieht.
- **Maße aus einem 3D-Modell:** STL-Datei laden, Fläche, Leitwerk und Profil werden vermessen. Ohne Leitwerk fragt das Programm, ob es ein Nurflügler ist.
- **Vergleichsmodus:** rechnet mit denselben Annahmen wie FLZ Vortex.

![Flügel von oben](docs/bilder/fluegel-oben.png)

![Kurvenkampf](docs/bilder/kurvenkampf.png)

## Anleitung und Hintergrund

- [Bedienungsanleitung](docs/ANLEITUNG.md)
- [Wie das Programm rechnet und wie genau es ist](docs/RECHENVERFAHREN.md)
- [Änderungen](CHANGELOG.md)

## Testmodelle gesucht

Das Programm ist Beta und braucht eine breite Testbasis. **Bitte schick uns deine Ergebnisse**, gute wie schlechte. Besonders helfen Modelle, die du in **FLZ Vortex** oder **XFLR5** erfolgreich gerechnet hast:

- die Datei aus FLZ Vortex (`.flz`) oder XFLR5 (`.xfl`), falls vorhanden auch die STL-Datei und die Profile als `.dat`
- Schwerpunkt, Neutralpunkt und Stabilitätsmaß aus dem anderen Programm
- was AI Aerodynamik anzeigt, am besten mit gespeicherter Modelldatei (`.json`), dazu Fassung, Modelltyp und Rechenweg
- der erflogene Schwerpunkt, wenn das Modell schon fliegt

Bitte unter [Issues](https://github.com/paratwa66/ai-aerodynamik/issues) mit der Vorlage „Testmodell“ einstellen. GitHub nimmt manche Dateiarten nur als ZIP an. Was du dort hochlädst, ist öffentlich. Schick deshalb nur Modelle und Profile, die du weitergeben darfst.

## Fehler melden

Auch Fehler bitte unter [Issues](https://github.com/paratwa66/ai-aerodynamik/issues) melden. Am meisten hilft die gespeicherte Modelldatei (`.json`) und was du erwartet hättest.

## Selbst bauen

Benötigt wird [Node.js](https://nodejs.org) ab Version 22.

```
npm install
npm run bauen      # baut dist/AI Aerodynamik.html
npm run pruefen    # prüft den Rechenkern
npm run windows    # baut die Windows-Fassung
```

**Windows ohne Vorkenntnisse:** oben auf „Code“, „Download ZIP“ klicken, die ZIP entpacken und `Windows-Programm bauen.bat` doppelklicken. Node.js wird dabei nur in diesen Ordner geladen. Das fertige Programm liegt danach unter `dist\AI Aerodynamik-win32-x64`.

Das Installationsprogramm entsteht danach mit [NSIS](https://nsis.sourceforge.io): `makensis desktop/setup.nsi`.

| Ordner | Inhalt |
|---|---|
| `quellen` | Oberfläche (`kopf.html`, `app.js`), XFOIL als WebAssembly (`xfoil.js`), Wirbelgitter (`engine.js`), Profilrechnung (`polar.js`), Modelltypen (`model.js`) |
| `programm` | das fertige Programm zum Herunterladen |
| `desktop` | Windows-Fenster und Installation |
| `werkzeuge` | Ausgangsdaten: Profilpunkte und Netzgewichte |
| `pruefung` | automatische Prüfung |

## Lizenz und Dank

Copyright 2026 Thomas Koriath (Paratwa). Freie Software unter der [GNU General Public License](LICENSE), Version 2 oder jede spätere Version. Der Code wurde mit der KI Claude geschrieben.

Dank an John Garnham und Francisco Arzu für die Profilsammlung, an Mark Drela und Harold Youngren für XFOIL, an André Deperrois für XFLR5, an Peter Sharpe für NeuralFoil und an Frank Ranis, dessen FLZ Vortex den Vergleich möglich gemacht hat. Einzelheiten stehen in [HERKUNFT.md](HERKUNFT.md).
