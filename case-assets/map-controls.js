(() => {
  const params = new URLSearchParams(location.search);
  const embedded = params.has('embed');
  const before = layer_siatka_analiza_15m_1;
  const difference = layer_siatka_analiza_15m_post_inwestycja_2;
  const after = L.geoJSON(json_siatka_analiza_15m_post_inwestycja_2, {
    pane: 'pane_siatka_analiza_15m_1',
    style: style_siatka_analiza_15m_1_0,
    onEachFeature: pop_siatka_analiza_15m_post_inwestycja_2,
  });
  const modes = [
    { label: 'Before investment', layer: before },
    { label: 'After investment', layer: after },
    { label: 'Change', layer: difference },
  ];
  const scoreLegend = [
    ['#c74b43', '0–20'], ['#ed9b73', '20–40'], ['#f4e9b4', '40–60'],
    ['#a4cfa6', '60–80'], ['#388d76', '80–100'],
  ];
  const changeLegend = [
    ['#f8f8f6', 'No change'], ['#c7e7c4', '0–10'], ['#7fc78e', '10–30'], ['#16815d', 'Over 30'],
  ];
  if (embedded) map.removeLayer(layer_poi_skonsolidowane_6);
  const control = L.control({ position: 'bottomleft' });
  control.onAdd = () => {
    const box = L.DomUtil.create('div', 'case-map-control');
    const group = L.DomUtil.create('div', 'case-map-modes', box);
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Map view');
    const legend = L.DomUtil.create('div', 'case-map-legend', box);
    legend.setAttribute('aria-live', 'polite');
    L.DomEvent.disableClickPropagation(box);
    L.DomEvent.disableScrollPropagation(box);
    const buttons = modes.map(({ label }, index) => {
      const button = L.DomUtil.create('button', '', group);
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', () => show(index));
      return button;
    });
    function show(index) {
      map.closePopup();
      modes.forEach(({ layer }, i) => { if (i !== index) map.removeLayer(layer); });
      map.addLayer(modes[index].layer);
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      const title = document.createElement('span');
      title.textContent = index === 2 ? 'Change (pp)' : 'Score (%)';
      legend.replaceChildren(title);
      for (const [color, text] of index === 2 ? changeLegend : scoreLegend) {
        const key = L.DomUtil.create('span', '', legend);
        const swatch = L.DomUtil.create('i', '', key);
        swatch.style.backgroundColor = color;
        key.append(text);
      }
    }
    show(0);
    return box;
  };
  control.addTo(map);
  if (!embedded) {
    const back = L.control({ position: 'bottomleft' });
    back.onAdd = () => {
      const link = L.DomUtil.create('a', 'case-map-back');
      link.href = './#demo';
      link.textContent = 'Project overview';
      L.DomEvent.disableClickPropagation(link);
      return link;
    };
    back.addTo(map);
  }
  if (embedded && !params.has('preserveView')) {
    map.fitBounds(layer_granica_miasta_0.getBounds(), { padding: [24, 28] });
  }
})();
