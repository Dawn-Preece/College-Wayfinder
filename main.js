import {LeafletMap, TileLayer, Marker, Circle, Polygon, Popup, Icon} from 'leaflet';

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
    .bindPopup('<a href="https://www.accesscreative.ac.uk/">ACC Bristol</a>');

const popup = new Popup();

const busIcon = new Icon({
    iconUrl: 'icons/bus_icon.png',
    iconSize: [19, 19],
    iconAnchor: [10, 10]
});

const shopIcon = new Icon({
    iconUrl: 'icons/shop_icon.png',
    iconSize: [19, 19],
    iconAnchor: [10, 10]
});

const cafeIcon = new Icon({
    iconUrl: 'icons/cafe_icon.png',
    iconSize: [19, 19],
    iconAnchor: [10, 10]
});

const foodIcon = new Icon({
    iconUrl: 'icons/food_icon.png',
    iconSize: [19, 19],
    iconAnchor: [10, 10]
});

let busMarkers = [

];

let shopMarkers = [
    
];

let cafeMarkers = [

];

let foodMarkers = [

];

let miscMarkers = [

];

async function loadLocations() {
    let locs = await fetch("locations.json");
    locs = await locs.json();

    let buses = locs.buses;
    let cafes = locs.cafes;
    let shops = locs.shops;
    let food = locs.food;
    let misc = locs.other;
    let green = locs.green;

    for (let i = 0; i < buses.length; i++) {
        busMarkers.push(
            new Marker(
                buses[i][0], {icon: busIcon}
            ).bindPopup(buses[i][1]).addTo(map)
        );
    }

    for (let i = 0; i < shops.length; i++) {
        shopMarkers.push(
            new Marker(
                shops[i][0], {icon: shopIcon}
            ).bindPopup(shops[i][1]).addTo(map)
        );
    }

    for (let i = 0; i < cafes.length; i++) {
        cafeMarkers.push(
            new Marker(
                cafes[i][0], {icon: cafeIcon}
            ).bindPopup(cafes[i][1]).addTo(map)
        );
    }

    for (let i = 0; i < food.length; i++) {
        foodMarkers.push(
            new Marker(
                food[i][0], {icon: foodIcon}
            ).bindPopup(food[i][1]).addTo(map)
        );
    }

    for (let i = 0; i < misc.length; i++) {
        miscMarkers.push(
            new Marker(
                misc[i][0], {icon: new Icon({
                    iconUrl: misc[i][2],
                    iconSize: [19, 19],
                    iconAnchor: [10, 10]
                })}
            ).bindPopup(misc[i][1]).addTo(map)
        );
    }

    for (let i=0; i < green.length; i++) {
        new Polygon(
            green[i][0], {color: "green"}
        ).bindPopup(green[i][1]).addTo(map)
    }
}

loadLocations();

let busState = 1;
let shopState = 1;
let cafeState = 1;
let foodState = 1;
let miscState = 1;

const col_hidden = "#675b8b"
const col_shown = "#845df4"


function toggleBuses() {
    if (busState == 1) {
        busState = 0;
        document.getElementById("toggle_buses").style.backgroundColor = col_hidden;
        document.getElementById("toggle_buses").innerHTML = "show bus stops";
        for (let i = 0; i < busMarkers.length; i++) {
            busMarkers[i].removeFrom(map);
        }
    } else {
        busState = 1;
        document.getElementById("toggle_buses").style.backgroundColor = col_shown;
        document.getElementById("toggle_buses").innerHTML = "hide bus stops";
        for (let i = 0; i < busMarkers.length; i++) {
            busMarkers[i].addTo(map);
        }
    }
}

function toggleShops() {
    if (shopState == 1) {
        shopState = 0;
        document.getElementById("toggle_shops").style.backgroundColor = col_hidden;
        document.getElementById("toggle_shops").innerHTML = "show convenience stores";
        for (let i = 0; i < shopMarkers.length; i++) {
            shopMarkers[i].removeFrom(map);
        }
    } else {
        shopState = 1;
        document.getElementById("toggle_shops").style.backgroundColor = col_shown;
        document.getElementById("toggle_shops").innerHTML = "hide convenience stores";
        for (let i = 0; i < shopMarkers.length; i++) {
            shopMarkers[i].addTo(map);
        }
    }
}

function toggleCafes() {
    if (cafeState == 1) {
        cafeState = 0;
        document.getElementById("toggle_cafes").style.backgroundColor = col_hidden;
        document.getElementById("toggle_cafes").innerHTML = "show cafe&#769;s";
        for (let i = 0; i < cafeMarkers.length; i++) {
            cafeMarkers[i].removeFrom(map);
        }
    } else {
        cafeState = 1;
        document.getElementById("toggle_cafes").style.backgroundColor = col_shown;
        document.getElementById("toggle_cafes").innerHTML = "hide cafe&#769;s";
        for (let i = 0; i < cafeMarkers.length; i++) {
            cafeMarkers[i].addTo(map);
        }
    }
}

function toggleFood() {
    if (foodState == 1) {
        foodState = 0;
        document.getElementById("toggle_food").style.backgroundColor = col_hidden;
        document.getElementById("toggle_food").innerHTML = "show food shops";
        for (let i = 0; i < foodMarkers.length; i++) {
            foodMarkers[i].removeFrom(map);
        }
    } else {
        foodState = 1;
        document.getElementById("toggle_food").style.backgroundColor = col_shown;
        document.getElementById("toggle_food").innerHTML = "hide food shops";
        for (let i = 0; i < foodMarkers.length; i++) {
            foodMarkers[i].addTo(map);
        }
    }
}

function toggleMisc() {
    if (miscState == 1) {
        miscState = 0;
        document.getElementById("toggle_misc").style.backgroundColor = col_hidden;
        document.getElementById("toggle_misc").innerHTML = "show other";
        for (let i = 0; i < miscMarkers.length; i++) {
            miscMarkers[i].removeFrom(map);
        }
    } else {
        miscState = 1;
        document.getElementById("toggle_misc").style.backgroundColor = col_shown;
        document.getElementById("toggle_misc").innerHTML = "hide other";
        for (let i = 0; i < miscMarkers.length; i++) {
            miscMarkers[i].addTo(map);
        }
    }
}

document.getElementById("toggle_buses").addEventListener("click", toggleBuses);
document.getElementById("toggle_shops").addEventListener("click", toggleShops);
document.getElementById("toggle_cafes").addEventListener("click", toggleCafes);
document.getElementById("toggle_food").addEventListener("click", toggleFood);
document.getElementById("toggle_misc").addEventListener("click", toggleMisc);

function offerDirections(e) {
		popup
			.setLatLng(e.latlng)
			.setContent(`<a href="https://www.google.com/maps/dir/?api=1&destination=${e.latlng.toString().replace("LatLng(", "").replace(")", "")}&travelmode=walking">Get Directions</a>`)
			.openOn(map);
}

map.on('dblclick', offerDirections);