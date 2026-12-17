
console.log("FlowWay Map.js loaded");

console.log("Listing data:", listing);

// Get coordinates
const coordinates = listing.geometry.coordinates;

// Check coordinates
if (!coordinates || coordinates.length !== 2) {
    console.error("Invalid listing coordinates");
} else {

    // Initialize Mapbox
    const map = new mapboxgl.Map({
        container: "map",
        style: "mapbox://styles/mapbox/streets-v12",
        center: coordinates,
        zoom: 9
    });

    const popup = new mapboxgl.Popup({
    offset: 25,
    closeButton: true,
    closeOnClick: false
}).setHTML(`
    <h5>${listing.title}</h5>
    <p>${listing.location}, ${listing.country}</p>
    <strong>Price: ₹${listing.price}</strong>
`);

    // Wait until map loads
    map.on("load", () => {

        console.log("Map loaded successfully!");

        
        // Add marker
        new mapboxgl.Marker({ color: "red" })
            .setLngLat(coordinates)
            .setPopup(
                new mapboxgl.Popup({ offset: 25 })
                    .setHTML("<p>Exact location provided after booking</p>")
            )
            .addTo(map);

    });

    // Check Mapbox errors
    map.on("error", (e) => {
        console.error("Mapbox error:", e.error);
    });
}
