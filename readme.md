# OL Compact

1. A custom build process to create a smaller version of javascript file that includes OpenLayers, Proj4 and Turf.js.
2. A simple OpenLayers application to test the setup.

**Note:** This repository and approach is based on [this repo](https://github.com/geographika/ol-mapserver).

## Demo

To run:

    cd ol-compact
    npm start
    # http://localhost:5173

To generate a build:

    npm run build

This only uses the OpenLayers, Proj4 & Turf classes configured in ol.mjs.
Then deploy the contents of the `dist` directory to your server.
You can also run `npm run serve` to serve the results of the `dist` directory for preview.

## Custom OpenLayers Build

This approach is based on the links in [this issue](https://github.com/openlayers/openlayers/issues/15206),
and the [files here](https://github.com/phpmyadmin/phpmyadmin/blob/3c21a0e0d20affcd39171dc09d993c03a59b9ece/js/src/ol.mjs).

Many other methods are out-of-date with new versions of OpenLayers (10+) e.g. https://openlayers.org/workshop/fr/custom-builds/create.html.

Add/remove and files as required in `ol.mjs`.

To build:

    npx webpack --config webpack.config.js

To run tests:

    To run all tests:
        npx playwright test

    To run a test with a specific title:
        npx playwright test -g "drawGreatCircle"        
