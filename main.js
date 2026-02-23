import './style.css';

import Map from 'ol/Map.js';
import View from 'ol/View.js';
import { getCenter } from 'ol/extent.js';
import ImageLayer from 'ol/layer/Image.js';
import { addProjection, Projection, get } from 'ol/proj.js';
import ImageWMS from 'ol/source/ImageWMS.js';

// add a sample projection code not included by default in ol
if (!get('EPSG:32633')) {
    addProjection(new Projection({ code: 'EPSG:32633' }));
}

const mapserverUrl = 'https://demo.mapserver.org/cgi-bin/wms?';
const bounds = [-170.156250,10.746969,-31.552734,61.396719];

  const wmsLayer = new ImageLayer({
    //extent: bounds,
    source: new ImageWMS({
      url: mapserverUrl,
      params: {'LAYERS': 'country_bounds,cities'},
      VERSION: '1.3.0',
      FORMAT: 'image/png',
      serverType: 'mapserver',      
    }),
  });

const map = new Map({
  layers: [
    wmsLayer],
  target: 'map',
  view: new View({
    projection: 'EPSG:4326',
    center: getCenter(bounds),
    zoom: 4,
  }),
});
