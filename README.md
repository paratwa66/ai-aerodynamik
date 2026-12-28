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

Unter [Releases](https://github.com/paratwa66/ai-aerodynamik/releases) gibt es drei Fassungen:

| Datei | Für wen |
|---|---|
| `AI Aerodynamik Setup 0.9.0.exe` | Windows, mit Installation und Symbol auf dem Desktop. Für die meisten die richtige Wahl. |
| `AI Aerodynamik 0.9.0 ohne Installation.zip` | Windows, zum Entpacken und Starten |
| `AI Aerodynamik.html` | Alle Systeme, läuft im Browser |

Die Windows-Fassung braucht Windows 10 oder neuer mit 64 Bit. Alle Fassungen arbeiten ohne Internet und senden keine Daten.

**Windows warnt beim ersten Start?** Das Programm ist nicht digital signiert. Bei „Der Computer wurde durch Windows geschützt“ auf „Weitere Informationen“ und dann „Trotzdem ausführen“ klicken. Lade das Programm nur von dieser Seite.

## Was es kann

- **20 Modelltypen:** Trainer, Kunstflug, 3D, Doppeldecker, Aircombat, Warbird, Impeller-Jet, die Segelflugklassen F3K bis F5J, Großsegler, Elektrosegler, Pfeil-Nurflügel, Brett und Horten. Arado Ar 234 und Me 262 sind Beispielrechnungen.
- **Flugfälle mit Ampel:** Jeder Fall wird in Sätzen erklärt, mit Tipps zur Verbesserung.
- **2.310 Profile:** Suche nach Namen, Favoriten, zuletzt benutzte Profile und automatische Suche nach dem besten Profil für dein Modell. Eigene DAT-Dateien gehen auch.
- **Kurvenkampf für Aircombat:** engster Radius, Grenze bis zum Abriss und Fahrtverlust in der Kurve.
- **Wirbelansicht:** zeigt, wo die Fläche trägt und wie der Nachlauf aussieht.
- **Maße aus einem 3D-Modell:** STL-Datei laden, Fläche, Leitwerk und Profil werden vermessen.
- **Vergleichsmodus:** rechnet mit denselben Annahmen wie FLZ Vortex.

![Kurvenkampf](docs/bilder/kurvenkampf.png)

## Anleitung und Hintergrund

- [Bedienungsanleitung](docs/ANLEITUNG.md)
- [Wie das Programm rechnet und wie genau es ist](docs/RECHENVERFAHREN.md)
- [Änderungen](CHANGELOG.md)

## Fehler melden

Bitte unter [Issues](https://github.com/paratwa66/ai-aerodynamik/issues) melden. Am meisten hilft die gespeicherte Modelldatei (`.json`) und was du erwartet hättest. Rückmeldungen vom Erstflug sind besonders wertvoll: gerechneter und erflogener Schwerpunkt.

## Selbst bauen

Benötigt wird [Node.js](https://nodejs.org) ab Version 22.

```
npm install
npm run bauen      # baut dist/AI Aerodynamik.html
npm run pruefen    # prüft den Rechenkern
npm run windows    # baut die Windows-Fassung
```

Das Installationsprogramm entsteht danach mit [NSIS](https://nsis.sourceforge.io): `makensis desktop/setup.nsi`.

| Ordner | Inhalt |
|---|---|
| `quellen` | Oberfläche (`kopf.html`, `app.js`), Wirbelgitter (`engine.js`), Profilrechnung (`polar.js`), Modelltypen (`model.js`) |
| `desktop` | Windows-Fenster und Installation |
| `werkzeuge` | erzeugt die Profildatenbank aus den Ausgangsdaten |
| `pruefung` | automatische Prüfung |

## Lizenz und Dank

Copyright 2026 Thomas Koriath (Paratwa). Freie Software unter der [GNU General Public License](LICENSE), Version 2 oder jede spätere Version. Der Code wurde mit der KI Claude geschrieben.

Dank an John Garnham und Francisco Arzu für die Profilsammlung, an Peter Sharpe für NeuralFoil und an Frank Ranis, dessen FLZ Vortex den Vergleich möglich gemacht hat. Einzelheiten stehen in [HERKUNFT.md](HERKUNFT.md).
