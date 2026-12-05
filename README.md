# Geoportal Opole

A QGIS project that maps access to everyday services in Opole, Poland. The site includes a case study and an interactive map with three views: before investment, after investment, and the change in score.

## Analysis

- Cleaned 1,100 OpenStreetMap service points and stored them in a GeoPackage in EPSG:2180.
- Scored 2,995 hexagons on a 250 m grid. Each score uses a 1 km straight-line buffer and weights five service categories: education, healthcare, shopping, green space, and transit.
- Compared healthcare buffers with walking catchments, then used low-access clusters to guide the choice of three sites for new service centres.
- Recalculated the scores with the proposed sites and summarised the baseline by district in SQL.

The simulation raises the mean accessibility score from **50.7% to 55.4%**. Scores improve in **168 hexagons**.

## Run locally

From the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/). The site uses the qgis2web export, Leaflet, and plain HTML, CSS, and JavaScript. It needs no build step.

## Repository layout

| Path | Contents |
| --- | --- |
| [`index.html`](index.html) | Case study with an embedded map and QGIS screenshots |
| [`mapa.html`](mapa.html) | Standalone interactive map |
| [`data/`](data/) | Web layers exported from QGIS |
| [`case-assets/`](case-assets/) | Charts, screenshots, and case study controls |

For GitHub Pages, use `main` and `/ (root)` as the publishing source. The repository includes `.nojekyll`.

## Data

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/).
