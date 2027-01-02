# Quellcode von XFOIL für `quellen/xfoil.js`

`xfoil.js` ist XFOIL, mit Emscripten nach WebAssembly übersetzt. Hier liegt der Quellcode dazu.

| Datei | Inhalt |
|---|---|
| `xdirect/XFoil.cpp`, `xdirect/XFoil.h`, `params.h` | XFOIL von Mark Drela und Harold Youngren, C++-Fassung aus XFLR5 6.09 von André Deperrois |
| `shim.h`, `qt/`, `objects/`, `xdirect/XDirect.h` | kleine Ersatzdateien, damit es ohne Qt übersetzt |
| `wasm.cpp` | Anbindung: die Funktionen `xf_foil`, `xf_start` und `xf_alpha`, die das Programm aufruft |

Lizenz: GNU General Public License, Version 2 oder jede spätere Version, siehe `LICENSE` im Hauptordner.

Übersetzt wird `wasm.cpp` zusammen mit `xdirect/XFoil.cpp` mit `em++`, als Modul mit dem Namen `XFoilModul` und eingebetteter WebAssembly-Datei. Der genaue ursprüngliche Aufruf ist nicht festgehalten. Ein passender Aufruf:

```
em++ -O2 -I. -Iqt wasm.cpp xdirect/XFoil.cpp -o xfoil.js -s MODULARIZE=1 -s EXPORT_NAME=XFoilModul -s SINGLE_FILE=1 -s EXPORTED_FUNCTIONS=_xf_out,_xf_x,_xf_y,_xf_foil,_xf_start,_xf_alpha
```

Geprüft am 02.01.2027: Dieser Quellcode, mit `g++` übersetzt, liefert für ein Testprofil (NACA 2412, Re 200.000, 0 bis 8 Grad) dieselben Werte wie das eingebaute `xfoil.js`. Der Aufruf mit `em++` oben ist nicht erprobt.
