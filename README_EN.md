# AI Aerodynamik (English summary)

Aerodynamics for **model aircraft**, explained in plain sentences. Pick a model type, enter span and weight, and read the results: centre of gravity, take-off, landing, cruise, turns, loop, glide and a suitable airfoil. The program's user interface is in German.

> ## ⚠️ Very early beta
>
> - **Model aircraft only.** Never use it for manned aircraft, including ultralights and homebuilts.
> - **Results may be wrong.** Check the centre of gravity with a second method and start at the forward limit on the first flight.
> - **No warranty, no liability** to the extent permitted by law. Use at your own risk.

- **Download:** [AI Aerodynamik 0.12 beta](https://github.com/paratwa66/ai-aerodynamik/blob/main/programm/AI%20Aerodynamik.html), then use the “Download raw file” button. A single HTML file for any modern browser. It works offline and sends no model data; when online, only the font is loaded from Google Fonts. Please stop using 0.9.0: flying wings imported from STL got a wrong centre of gravity.
- **Method:** vortex lattice for wing and tail, airfoil data from XFOIL (as in XFLR5) or a JavaScript port of NeuralFoil, simple estimates for fuselage and nacelles.
- **Airfoils:** 244 (NACA, Clark Y and a few other old sections), with search and favourites; load others as DAT files.
- **Test models wanted:** please share results and files of models you have successfully calculated in FLZ Vortex or XFLR5, via [Issues](https://github.com/paratwa66/ai-aerodynamik/issues). Uploads there are public.
- **Licence:** GNU GPL version 2 or later. See [HERKUNFT.md](HERKUNFT.md) for third-party parts.

Copyright 2026 Thomas Koriath (Paratwa). The code was written with the AI Claude.
