// Initialize the map and set its view
var map = L.map('map').setView([17.385044, 78.486671], 13); // Hyderabad as default

// Load tiles from OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
}).addTo(map);

// Add one marker
var marker = L.marker([17.385044, 78.486671]).addTo(map);
marker.bindPopup("<b>Hello Sir!</b><br>This is Hyderabad.").openPopup();

// Add multiple markers
var places = [
    { name: "Charminar", coords: [17.3616, 78.4747] },
    { name: "Hitech City", coords: [17.4483, 78.3915] },
    { name: "Hussain Sagar", coords: [17.4239, 78.4738] }
];

places.forEach(place => {
    L.marker(place.coords)
        .addTo(map)
        .bindPopup(`<b>${place.name}</b>`);
});

// Show popup when user clicks on map
map.on('click', function (e) {
    L.popup()
        .setLatLng(e.latlng)
        .setContent("You clicked at " + e.latlng.toString())
        .openOn(map);
});
