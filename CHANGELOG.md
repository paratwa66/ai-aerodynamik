# Änderungen

## 0.12 Beta (02.01.2027)

**Wichtig für Nurflügel aus STL-Dateien. Bitte 0.9.0 nicht mehr benutzen.**

Behoben:
- STL ohne Höhenleitwerk: War ein Modelltyp mit Leitwerk gewählt, rechnete das Programm mit dem Leitwerk aus der Vorlage weiter. In unseren Testfällen lag der Schwerpunkt dadurch 60 bis 70 mm zu weit hinten. Jetzt fragt das Programm, ob es ein Nurflügler ist.
- STL von kurzen Modellen ohne Rumpf: Ein Brett wurde nicht gelesen, beim Pfeil wurde die Fläche für einen Rumpf gehalten und der Schwerpunkt lag rund 28 mm zu weit vorn.
- Ein Klick direkt nach einer Eingabe ging manchmal verloren.

Neu seit 0.9.0:
- zweiter Rechenweg nach XFLR5 mit XFOIL, Vergleich beider Wege mit Ampel
- Flügel von oben mit Maßen und Flügel in 3D, beide wachsen beim Eintippen mit
- Expertenansicht mit Auftriebsverteilung, ca, Gleitzahl, Gleitwinkel und Sinken
- Trennstellen mit eigenen Profilen, Profile nach Familien geordnet

Geändert:
- nur noch 244 Profile, die wir nach Prüfung für frei nutzbar halten

Bekannt: Bei Nurflüglern ist die Ruderstellung unsicher. Der Schwerpunkt für neutrales Ruder wich in 0.9.0 um bis zu 20 mm von FLZ Vortex ab, die Ursache ist noch offen.

## 0.9.0 Beta (28.12.2026)

Erste öffentliche Fassung.

- Eigenständige Windows-Fassung, mit und ohne Installation
- Knopf „Modell öffnen (.json)“ oben auf der Seite, dazu Öffnen per Ziehen mit der Maus
- Profilsuche: „RG“ zeigt alle RG-Profile, mit Dicke und Wölbung
- Lieblingsprofile mit Stern, dazu die zehn zuletzt benutzten
- Typ Aircombat mit dem Flugfall „Kurvenkampf“
- Im Profilvergleich stehen die Profilnamen an den Kurven
- Vergleichsmodus „Rechnen wie FLZ Vortex“
- Nurflügler: Pfeil, Brett und Horten, als Erprobung gekennzeichnet
