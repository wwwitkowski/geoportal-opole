(() => {
  const embedded = new URLSearchParams(location.search).has('embed');
  if (embedded) map.removeLayer(layer_poi_skonsolidowane_6);
  const before = layer_siatka_analiza_15m_1;
  const difference = layer_siatka_analiza_15m_post_inwestycja_2;
  const control = L.control({ position: 'bottomleft' });
  control.onAdd = () => {
    const box = L.DomUtil.create('div', 'case-map-control');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Widok danych');
    L.DomEvent.disableClickPropagation(box);
    L.DomEvent.disableScrollPropagation(box);
    const buttons = [];
    function sync() {
      const current = [map.hasLayer(before), map.hasLayer(difference)];
      buttons.forEach((button, index) => {
        button.setAttribute('aria-pressed', String(current[index] && !current[1 - index]));
      });
    }
    ['Przed inwestycją', 'Zmiana po inwestycji'].forEach((label, index) => {
      const button = L.DomUtil.create('button', '', box);
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', () => {
        map.closePopup();
        map.removeLayer(index ? before : difference);
        map.addLayer(index ? difference : before);
        sync();
      });
      buttons.push(button);
    });
    map.on('layeradd layerremove', sync);
    sync();
    return box;
  };
  control.addTo(map);
  if (!embedded) {
    const back = L.control({position: 'bottomleft'});
    back.onAdd = () => {
      const link = L.DomUtil.create('a', 'case-map-back');
      link.href = './#demo';
      link.textContent = 'Opis projektu';
      L.DomEvent.disableClickPropagation(link);
      return link;
    };
    back.addTo(map);
  }
  if (embedded && !location.hash) {
    map.fitBounds(layer_granica_miasta_0.getBounds(), {padding: [28, 36]});
  }
})();
