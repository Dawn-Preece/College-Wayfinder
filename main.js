import {LeafletMap, TileLayer, Marker, Circle, Polygon, Popup} from 'leaflet';

const map = new LeafletMap('map').setView([51.4563359, -2.5931831], 15);

new TileLayer('https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=cb1_5q2g_1_0cce823808bbf8ffd277752d', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> | &copy; <a href="https://carto.com/attribution/">CARTO</a>'
}).addTo(map);

const college = new Polygon([
    [51.456428, -2.593202],
    [51.456235, -2.593449],
    [51.456110, -2.593327],
    [51.456157, -2.593205],
    [51.456037, -2.593019],
    [51.456123, -2.592863],
    [51.456276, -2.593059],
    [51.456426, -2.593186]
    ]).addTo(map)
    .bindPopup('<a href="https://www.accesscreative.ac.uk/">ACC Bristol</a>')
    .openPopup();

const popup = new Popup();

function offerDirections(e) {
		popup
			.setLatLng(e.latlng)
			.setContent(`<a href="https://www.google.com/maps/dir/?api=1&destination=${e.latlng.toString().replace("LatLng(", "").replace(")", "")}&travelmode=walking">Get Directions</a>`)
			.openOn(map);
}

map.on('dblclick', offerDirections);