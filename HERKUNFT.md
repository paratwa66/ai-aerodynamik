# Herkunft und fremde Bestandteile

AI Aerodynamik, Copyright 2026 Thomas Koriath (Paratwa). Der Programmcode wurde mit der KI Claude von Anthropic geschrieben.
Lizenz: GNU General Public License, Version 2 oder jede spätere Version.

| Bestandteil | Herkunft | Lizenz |
|---|---|---|
| Profilsammlung (244 Profile, als Formparameter gespeichert) | Sammlung „Profildaten“ aus dem Programm „Profile“ 2.2 (Foam Wing Template Program) von John Garnham und Francisco Arzu. Enthalten sind nur NACA, Clark Y und wenige andere alte Profile, die wir nach Prüfung für frei nutzbar halten. | GNU GPL |
| XFOIL, als WebAssembly in `quellen/xfoil.js`, Quellcode in `quellen/xfoil/` | XFOIL von Mark Drela und Harold Youngren, in der C++-Fassung aus XFLR5 6.09 von André Deperrois | GNU GPL, Version 2 oder später |
| Wirbelgitter im XFLR5-Rechenweg | folgt dem Verfahren von XFLR5 | GNU GPL, Version 2 oder später |
| Profilpolaren (neuronales Netz „medium“) | NeuralFoil von Peter Sharpe, nach JavaScript übertragen | MIT |
| Fensterfassung | Electron und Chromium | MIT und weitere, siehe `LICENSE` und `LICENSES.chromium.html` im Programmordner |

Die Profilpunkte liegen, soweit vorhanden, in `werkzeuge/profile.json`, die Netzgewichte in `werkzeuge/netz.json`.

FLZ Vortex ist ein Programm von Frank Ranis. AI Aerodynamik enthält keinen Code und keine Dateien daraus und steht in keiner Verbindung zu ihm.
