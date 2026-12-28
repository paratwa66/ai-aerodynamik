# Rechenverfahren und Genauigkeit

## Verfahren

- **Fläche und Leitwerk:** Wirbelgitter mit Hufeisenwirbeln. Der induzierte Widerstand wird weit hinter dem Modell bestimmt (Trefftz-Ebene).
- **Profil:** Auftrieb, Widerstand und Moment aus NeuralFoil, abhängig von der Re-Zahl.
- **Abriss:** Die Fläche gilt als abgerissen, wenn ein zusammenhängender Teil von etwa 12 % den Höchstauftrieb des Profils überschreitet.
- **Rumpf und Gondeln:** Näherungsformeln für Neutralpunkt und Reibung.
- **Leitwerk:** 90 % Wirkung (T-Leitwerk 97 %), Ruder um 20 % abgemindert.
- **Schub:** fällt vom Standschub linear bis auf null bei der Strahl- oder Pitchgeschwindigkeit.

## Vergleich mit gespeicherten FLZ-Vortex-Ergebnissen

Gerechnet im Vergleichsmodus, also ohne Rumpf und mit voller Leitwerkswirkung.

| Modell | Anstellwinkel | Neutralpunkt |
|---|---|---|
| Trainer, zwei Fassungen | unter 0,1° | 1 bis 5 mm |
| Horten H2 und H7 | bis 0,3° | unter 1 mm |
| Brett-Nurflügel | 0,1° | unter 1 mm |
| Pfeil-Nurflügel | 0,7° | 3 mm |
| ASK 21 | 0,4° | 5 bis 6 mm |

Größer sind die Abweichungen beim Schwerpunkt für den Flug ohne Ruderausschlag (bei Nurflüglern bis 20 mm) und beim Widerstand im Langsamflug (bei einem Modell rund 20 %).

**Das zeigt nur, dass beide Programme ähnlich rechnen.** Ein Vergleich mit Messungen oder Erstflügen steht noch aus.

## Was nicht berücksichtigt wird

- Festigkeit und Flattern
- Schubachse, Propellerstrahl und Drehmoment
- Baufehler, verzogene Flächen und Böen
- unterschiedliche Profile innen und außen: Gerechnet wird mit einem Profil über die ganze Fläche
- ob das Höhenruder für sehr enge Kurven reicht
