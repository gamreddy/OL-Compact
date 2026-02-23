let ol = olc.ol;
let turf = olc.turf;
let proj4 = olc.proj4;

// add a sample projection code not included by default in ol
if (!ol.proj.get('EPSG:32633')) {
  ol.proj.addProjection(new ol.proj.Projection({ code: 'EPSG:32633' }));
}

const mapserverUrl = 'https://demo.mapserver.org/cgi-bin/wms?';
const bounds = [-170.156250, 10.746969, -31.552734, 61.396719];

let style1 = new ol.style.Style({ //  olive color
  stroke: new ol.style.Stroke({ color: 'rgba(85,107,47,1)', width: 1.5, lineDash: [4, 8] }),
  zIndex: 1000
});

let fill1 = new ol.style.Fill({ color: 'rgba(255,255,255,0.1)' });
let style2 = new ol.style.Style({
  stroke: new ol.style.Stroke({ color: 'rgba(85,107,47,1)', width: 1.75 }), //  olive color,
  fill: fill1,
  // text: new ol.style.Text({
  //   text: 'label', overflow: true, stroke: new ol.style.Stroke({ color: 'rgba(255,255,255,0.75)', width: 3 })
  // }),
  zIndex: 1000
});

const p77Layer = new ol.layer.Vector({ source: new ol.source.Vector(), styles: [style2], zIndex: 100 });

let oasStyle = new ol.style.Style({
  image: new ol.style.Circle({
    radius: 3,
    fill: new ol.style.Fill({
      color: 'rgba(255,255,0,1.0)'
    }),
    stroke: new ol.style.Stroke({ color: 'rgba(0,0,0,0.8)', width: 1 })
  })
});
const oasLayer = new ol.layer.Vector({
  id: 'obstacles',
  style: oasStyle,
  source: new ol.source.Vector(), zIndex: 300
});

const wmsLayer = new ol.layer.Image({
  //extent: bounds,
  source: new ol.source.ImageWMS({
    url: mapserverUrl,
    params: { 'LAYERS': 'country_bounds,cities' },
    VERSION: '1.3.0',
    FORMAT: 'image/png',
    serverType: 'mapserver',
  }),
});

const map = new ol.Map({
  layers: [
    wmsLayer,
    p77Layer,
    oasLayer
  ],
  target: 'map',
  view: new ol.View({
    projection: 'EPSG:4326',
    center: ol.extent.getCenter(bounds),
    zoom: 4,
  }),
});

window.mapX = map;



