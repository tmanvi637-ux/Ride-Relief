const map = L.map('map').setView([30.5255, 76.6052], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
}).addTo(map);
let customerLocation = { lat: 30.5255, lng: 76.6052 };

function updateCustomerLocation(location) {
    if (customerMarker) {
        map.removeLayer(customerMarker); 
    }

    customerMarker = L.marker([location.lat, location.lng]).addTo(map)
        .bindPopup("Customer Location").openPopup();

    map.setView([location.lat, location.lng], 15);
}


let customerMarker = L.marker([customerLocation.lat, customerLocation.lng]).addTo(map)
    .bindPopup("Customer Location").openPopup();

setInterval(() => {
    customerLocation.lat += 0.0001; 
    updateCustomerLocation(customerLocation);
}, 5000); 


if (navigator.geolocation) {
    navigator.geolocation.watchPosition((position) => {
        const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
        };

        fetch('/update-location', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(location),
        });
    });
} else {
    alert("Geolocation is not supported.");
}