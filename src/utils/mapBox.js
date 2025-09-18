const MAPBOX_TOKEN = "pk.eyJ1IjoibWJpb3BldGVyIiwiYSI6ImNtZnAwb2V5ZDA2NHUyanNjODM3NzRkcnMifQ.HbCoE0WDTJdH2hnRO7c0NA";
const MAPBOX_BASE_URL = "https://api.mapbox.com/geocoding/v5/mapbox.places/";

async function fetchMapbox(query, types, token) {
    if (!query || query.length < 3) return [];
    try {
        const response = await fetch(
            `${MAPBOX_BASE_URL}${encodeURIComponent(query)}.json?types=${types}&autocomplete=true&access_token=${token}`
        );
        const data = await response.json();
        return data.features || [];
    } catch (error) {
        console.error("Mapbox API error:", error);
        return [];
    }
}

// Suggest full addresses
export async function suggestAddress(query) {
    return fetchMapbox(query, "address", MAPBOX_TOKEN);
}

// Suggest streets
export async function suggestStreet(query) {
    return fetchMapbox(query, "street", MAPBOX_TOKEN);
}

// Suggest cities or states
export async function suggestCityState(query) {
    return fetchMapbox(query, "place,region", MAPBOX_TOKEN);
}

// Suggest postal codes / ZIP codes
export async function suggestPostalCode(query) {
    return fetchMapbox(query, "postcode", MAPBOX_TOKEN);
}
