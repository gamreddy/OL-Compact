

function drawGreatCircle() {

    if (olc.turf) {
        let turf = olc.turf;
        var start = turf.point([-122, 48]);
        var end = turf.point([-77, 39]);

        var greatCircle = turf.greatCircle(start, end, {
            properties: { name: "Seattle to DC" },
        });

        let formatter = new ol.format.GeoJSON();
        const marker = formatter.readFeature(greatCircle);
        p77Layer.getSource().addFeatures([marker]);
    }

}

function drawSimplePolygon() {

    let formatter = new ol.format.GeoJSON();

    var polygon = turf.polygon(
        [
            [
                [
                    -111.2695313,
                    44.6217541
                ],
                [
                    -111.3134766,
                    44.6217541
                ],
                [
                    -111.3574219,
                    34.5970415
                ],
                [
                    -92.6806641,
                    35.8890501
                ],
                [
                    -93.1201172,
                    44.7779359
                ],
                [
                    -111.2695313,
                    44.6217541
                ]
            ],
        ],
        { name: "poly1" },
    );
    const feature = formatter.readFeature(polygon);
    // feature.set("FACILITY_NAME", "$item.FACILITY_NAME");
    // feature.set("FACILITY_ID", "$item.FACILITY_ID");    

    p77Layer.getSource().addFeatures([feature]);

}

function drawSimplePolygon2() {

    var polygon = new ol.geom.Polygon(
        [[
            [
                -111.2695313,
                44.6217541
            ],
            [
                -111.3134766,
                44.6217541
            ],
            [
                -111.3574219,
                34.5970415
            ],
            [
                -99.6806641,
                36.8890501
            ],
            [
                -100.1201172,
                44.7779359
            ],
            [
                -111.2695313,
                44.6217541
            ]
        ]]
    );

    var feature = new ol.Feature(polygon);

    // Style for the polygon
    feature.setStyle(
        new ol.style.Style({
            stroke: new ol.style.Stroke({
                color: 'blue',
                width: 2
            }),
            fill: new ol.style.Fill({
                color: 'rgba(0, 0, 255, 0.2)'
            })
        })
    );

    p77Layer.getSource().addFeatures([feature]);

}

function drawObstacles() {

    console.log("drawObstacles");
    const points = [[-108.122420, 34.794375], [-112.873535,46.073231], [-109.460996,35.434021], [-89.726954,41.782843], [-90.862388, 44.985840]];
    console.log(points);
    const features = points.map((point, index) => new ol.Feature({
            'geometry': new ol.geom.Point(
                //project2(
                    [
                        point[0],
                        point[1],
                    ]
                //)                
            ),
            'i': index,
            'size': index % 2 ? 10 : 20,            
        }));
    console.log(features);
    oasLayer.getSource().addFeatures(features);

}

function combineAndDraw() {

    const data = {
        'type': 'FeatureCollection',
        'crs': {
            'type': 'name',
            'properties': {
                'name': 'EPSG:3857',
            },
        },
        'features': [
            {
                'type': 'Feature',
                'geometry': {
                    'type': 'Polygon',
                    'coordinates': [
                        [
                            [-5e6, 6e6],
                            [-5e6, 8e6],
                            [-3e6, 8e6],
                            [-3e6, 6e6],
                            [-5e6, 6e6],
                        ],
                    ],
                },
            },
            {
                'type': 'Feature',
                'geometry': {
                    'type': 'Polygon',
                    'coordinates': [
                        [
                            [-2e6, 6e6],
                            [-2e6, 8e6],
                            [0, 8e6],
                            [0, 6e6],
                            [-2e6, 6e6],
                        ],
                    ],
                },
            },
            {
                'type': 'Feature',
                'geometry': {
                    'type': 'Polygon',
                    'coordinates': [
                        [
                            [1e6, 6e6],
                            [1e6, 8e6],
                            [3e6, 8e6],
                            [3e6, 6e6],
                            [1e6, 6e6],
                        ],
                    ],
                },
            },
            {
                'type': 'Feature',
                'geometry': {
                    'type': 'Polygon',
                    'coordinates': [
                        [
                            [-2e6, -1e6],
                            [-1e6, 1e6],
                            [0, -1e6],
                            [-2e6, -1e6],
                        ],
                    ],
                },
            },
        ],
    };

    let formatter = new ol.format.GeoJSON();
    try {
        if (data != undefined) {
            let features = formatter.readFeatures(data, {
                dataProjection: 'EPSG:3857',
                featureProjection: map.getView().getProjection() //'EPSG:3857'
            });

            var mergedFeatures = combineFeatures(features);

            //p77Layer.getSource().clear();
            p77Layer.getSource().addFeatures(mergedFeatures);

        }

    } catch (err) {
        console.error('GeoJSON Parsing Error in retrieveAirspaceBoundaries:\n', err.message, data);
        return;
    }
}

function project(coordinates) {
    // Define projections
    const firstProjection = 'EPSG:4326';
    const secondProjection = '+proj=utm +zone=33 +datum=WGS84 +units=m +no_defs';

    // Transform coordinates
    //const coordinates = [12.4924, 41.8902]; // Longitude, Latitude
    const transformedCoordinates = proj4(firstProjection, secondProjection, coordinates);

    //console.log(transformedCoordinates);
    return transformedCoordinates;
}

function project2(coordinates) {
    // Define projections
    const firstProjection = 'EPSG:4326';
    const secondProjection = '+proj=utm +zone=33 +datum=WGS84 +units=m +no_defs';

    // Transform coordinates
    const transformedCoordinates = proj4(secondProjection, firstProjection, coordinates);
    return transformedCoordinates;
}

function combineFeatures(features) {

    var mergedFeatures = [];
    if (features && olc.turf) {
        let formatter = new ol.format.GeoJSON();
        var result;
        features.forEach(function (feature) {
            var turfPolygon = formatter.writeFeatureObject(feature);
            if (!result) {
                result = turfPolygon;
            } else {
                result = olc.turf.union(result, turfPolygon);
            }
        });
        if (result) {
            var olResult = formatter.readFeature(result);
            if (olResult.getGeometry().getType() === 'MultiPolygon') {
                olResult.getGeometry().getPolygons().forEach(function (polygon) {
                    mergedFeatures.push(new ol.Feature(polygon));
                });
            } else {
                mergedFeatures.push(olResult);
            }
        }
    }
    return mergedFeatures;
}

function addContextMenu() {
    if (ol.ContextMenu) {
        const contextmenu = new ol.ContextMenu({
            width: 170,
            defaultItems: true, // Includes Zoom In/Zoom Out
            items: [
                {
                    text: 'Center map here',
                    callback: (obj, map) => {
                        map.getView().setCenter(obj.coordinate);
                    },
                },
                {
                    text: 'Add a Marker',
                    icon: 'img/marker.png',
                    callback: () => {
                        alert('Action clicked!');
                    },
                },
                '-', // Separator
            ],
        });

        map.addControl(contextmenu);
    }
}