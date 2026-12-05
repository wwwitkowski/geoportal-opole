# Geoportal Opole

Mapa dostępności codziennych usług w koncepcji miasta 15-minutowego. Pokazuje wyniki dla siatki 250 m, obszary o niskiej dostępności i trzy proponowane lokalizacje usług w Grudzicach, Wrzoskach i Świerklach.

W symulacji średni wskaźnik wzrósł z 50,7% do 55,4%. Poprawa objęła 168 pól siatki.

## Uruchomienie lokalne

Otwórz `index.html` w przeglądarce. Możesz też uruchomić `python3 -m http.server 8000 --bind 127.0.0.1` w katalogu repozytorium i wejść na `http://127.0.0.1:8000/`.

## GitHub Pages

Strona jest statyczna. Jako źródło publikacji wybierz gałąź `main` i katalog główny `/ (root)`. Plik `.nojekyll` pozwala opublikować pliki w ich obecnej strukturze. Wszystkie foldery z zasobami muszą pozostać obok `index.html`.

## Dane i narzędzia

Dane o usługach i sieci drogowej pochodzą z [OpenStreetMap](https://www.openstreetmap.org/copyright) i są udostępniane na licencji [ODbL](https://opendatacommons.org/licenses/odbl/1-0/). Warstwy mapy są w katalogu `data/`. Mapę przygotowano w QGIS i wyeksportowano przez qgis2web na bazie Leaflet. Dołączone biblioteki zachowują własne licencje.

## Portfolio case study

The home page includes the analysis workflow, QGIS screenshots, results and an embedded demo. Open `mapa.html` for the standalone map. Before and After share the same 0–100% colour scale. Change shows gains in percentage points.
