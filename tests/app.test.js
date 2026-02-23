import { test, expect } from "@playwright/test";
import MapPage from "./map-page";

let mapPage;

test.describe("index.html with openlayers map", () => {

    test.beforeEach(async ({ page }) => {

        // Listen for all console logs
        page.on('console', msg => console.log(msg.text()));

        mapPage = new MapPage(page, 0);
        await mapPage.goto('http://localhost:5173/index.html');
        console.log('Navigated to the homepage before each test');

        await mapPage.waitUntilReady();
        await mapPage.waitUntilCanvasLoaded();
    });

    test.afterEach(async ({ page }) => {
        await page.close();
    });

    test('has a default title "OpenLayers And JS Custom Build', async ({ page }) => {
        await expect(page).toHaveTitle(/OpenLayers And JS Custom Build/);
    });

    test('has div map with child containing class ol-viewport', async ({ page }) => {
        const locator = await page.locator('.ol-viewport');
        expect(locator).not.toBeNull();
    });

    test('ol-map', async () => {
        await mapPage.checkCanvasScreenshot();
    });

    test('drawGreatCircle', async ({ page }) => {

        // Access the variable from the page context

        await page.evaluate(() => {
            window.drawGreatCircle(); // This runs in the browser
        });

        await mapPage.checkCanvasScreenshot();
    });

    // drawSimplePolygon();
    test('drawSimplePolygon', async ({ page }) => {
        await page.evaluate(() => {
            window.drawSimplePolygon(); // This runs in the browser
        });
        await mapPage.checkCanvasScreenshot();
    });
    // drawSimplePolygon2();
    test('drawSimplePolygon2', async ({ page }) => {
        await page.evaluate(() => {
            window.drawSimplePolygon2(); // This runs in the browser
        });
        await mapPage.checkCanvasScreenshot();
    });
    // project();
    test('project', async ({ page }) => {
        const transformedCoordinates = await page.evaluate(() => {
            const coordinates = [12.4924, 41.8902]; // Longitude, Latitude
            return window.project(coordinates); // This runs in the browser

        });
        console.log(transformedCoordinates);
        expect(transformedCoordinates).toStrictEqual([291962.5878898144, 4640626.1119269105]);
    });
    // project2();
    test('project2', async ({ page }) => {
        const transformedCoordinates = await page.evaluate(() => {
            const coordinates = [291962.5878898144, 4640626.1119269105]; // Longitude, Latitude
            return window.project2(coordinates); // This runs in the browser

        });
        console.log(transformedCoordinates);
        expect(transformedCoordinates).toStrictEqual([12.492399999999993, 41.8902]);
    });
    // combineAndDraw();    
    test('combineAndDraw', async ({ page }) => {
        await page.evaluate(() => {
            window.combineAndDraw(); // This runs in the browser
        });
        await mapPage.checkCanvasScreenshot();
    });
    // drawObstacles();
    test('drawObstacles', async ({ page }) => {
        await page.evaluate(() => {
            window.drawObstacles(); // This runs in the browser
        });
        await mapPage.checkCanvasScreenshot();
    });
    //add contextmenu
    test('contextmenu', async ({ page }) => {
        await page.evaluate(() => {
            window.addContextMenu(); // This runs in the browser
        });
        await mapPage.rightClickOnCanvas([400, 400], []);
        await mapPage.checkCanvasScreenshot();
    });

});
