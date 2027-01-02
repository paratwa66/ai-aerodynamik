# Bedienungsanleitung

**Nur für Flugmodelle. Beta-Version, Nutzung auf eigenes Risiko.**

## In fünf Schritten zum Schwerpunkt

1. Oben den **Modelltyp** wählen. Alle Maße werden passend vorbelegt.
2. Links **Spannweite, Abfluggewicht, Standschub und Reisegeschwindigkeit** eintragen.
3. Unter **Tragfläche, Höhenleitwerk und Rumpf** die eigenen Maße eintragen. Je genauer sie sind, desto besser das Ergebnis. Blau umrandet ist, was du selbst eingegeben hast. Ein leeres Feld holt den Vorschlag zurück.
4. Das **Profil** wählen.
5. Rechts **Schwerpunkt** anklicken und lesen. Für den Erstflug die vordere Grenze nehmen.

Die Ampel zeigt: grün in Ordnung, gelb grenzwertig, rot kritisch.

## Profil wählen

![Profilsuche](bilder/profilsuche.png)

- **Suchen:** Namen ins Suchfeld tippen. Groß- und Kleinschreibung und Leerzeichen sind egal. Vierstellige NACA-Nummern wie „2412“ werden nach Formel gerechnet.
- **Favoriten:** Mit dem Stern merkst du dir das aktuelle Profil. Favoriten stehen ganz oben in der Liste und gelten für alle Modelle.
- **Zuletzt benutzt:** Die letzten zehn Profile merkt sich das Programm von selbst.
- **Eigenes Profil:** unter „Tragfläche“ eine DAT-Datei laden.
- **Bestes Profil finden:** im Flugfall „Profil finden“. „Ähnliche Profile rechnen“ sucht in der Nähe des jetzigen Profils, „Weit suchen“ im ganzen erlaubten Bereich. Unterschiede unter 3 Punkten sind kleiner als die Rechengenauigkeit.

## Speichern und öffnen

![Speichern](bilder/speichern.png)

- **Als Datei:** „Speichern und Laden“, dann „Modell als Datei speichern“. Die Datei endet auf `.json`.
- **Wieder öffnen:** oben auf „Modell öffnen (.json)“ klicken oder die Datei mit der Maus ins Fenster ziehen. In der Windows-Fassung gehen auch Strg+O und Strg+S.
- **Im Programm merken:** Modelle lassen sich auch unter einem Namen im Programm ablegen. Im Browser verschwinden sie, wenn du die Browserdaten löschst. Wichtige Modelle deshalb als Datei speichern.

Favoriten gelten nur in dem Programm oder Browser, in dem du sie gesetzt hast.

## Aircombat

Der Typ ist für Modelle mit 850 bis 1.400 mm Spannweite, einem oder zwei Motoren und 100 bis 150 km/h Spitze gedacht. Der Flugfall **Kurvenkampf** zeigt für eine waagerechte Kurve mit Vollgas:

- den engsten Radius und die Belastung
- wie viel Fahrt nach 180° verloren ist
- ab welcher Belastung die Strömung abreißt
- welche Kurve ohne Fahrtverlust dauerhaft geht

Ob das Höhenruder und der Holm das mitmachen, prüft das Programm nicht. Gewicht und Technik regelt die jeweilige Wettbewerbsklasse, das prüft das Programm ebenfalls nicht.

## Nurflügler

Sie sind in Erprobung. Der Schwerpunktbereich ist brauchbar, die Ruderstellung im Geradeausflug unsicher. Am vorderen Ende des Bereichs beginnen und genug Trimmweg einplanen.

## Maße aus einem 3D-Modell

„3D-Modell aus SolidCraft“ liest eine STL-Datei. Sie muss das ganze Flugzeug enthalten, Maße in Millimetern. Das Programm vermisst Fläche, Leitwerk und Profil und zeigt die Werte zur Kontrolle an, bevor es sie übernimmt. Findet es kein Höhenleitwerk, fragt es, ob das Modell ein Nurflügler ist.

## Flügel beim Eintippen sehen

![Flügel von oben](bilder/fluegel-oben.png)

Sobald du unter „Tragfläche“ etwas eingibst, erscheint der Flügel von oben mit Maßen. Die bearbeitete Stelle ist orange. Daneben gibt es „Flügel in 3D“ und „Ganzes Modell“.

## Mit FLZ Vortex vergleichen

Unten auf der Seite unter „Zahlen zum Gegenrechnen“ den Schalter „Rechnen wie FLZ Vortex“ setzen und den Schwerpunkt aus der FLZ-Datei eintragen. Diese Werte sind nicht zum Fliegen gedacht, weil der Rumpf fehlt.
