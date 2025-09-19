const MAPBOX_TOKEN = "pk.eyJ1IjoibWJpb3BldGVyIiwiYSI6ImNtZnAwb2V5ZDA2NHUyanNjODM3NzRkcnMifQ.HbCoE0WDTJdH2hnRO7c0NA";
const MAPBOX_BASE_URL = "https://api.mapbox.com/geocoding/v5/mapbox.places/";

async function fetchMapbox(query, types, token, country, proximity = null, bbox = null) {
    if (!query || query.length < 3) return [];
    try {
        let url = `${MAPBOX_BASE_URL}${encodeURIComponent(query)}.json?types=${types}&autocomplete=true&access_token=${token}`;
        if (country) {
            url += `&country=${country.toLowerCase()}`;
        }
        if (proximity) {
            url += `&proximity=${proximity.join(',')}`;
        }
        if (bbox) {
            url += `&bbox=${bbox.join(',')}`;
        }

        const response = await fetch(url);
        const data = await response.json();
        return data.features || [];
    } catch (error) {
        console.error("Mapbox API error:", error);
        return [];
    }
}

export async function suggestAddress(query, country, proximity = null) {
    return fetchMapbox(query, "address,place", MAPBOX_TOKEN, country, proximity);
}

export async function suggestCity(query, country) {
    return fetchMapbox(query, "place", MAPBOX_TOKEN, country);
}

export async function suggestState(query, country) {
    return fetchMapbox(query, "region", MAPBOX_TOKEN, country);
}

export async function suggestPostalCode(query, country) {
    return fetchMapbox(query, "postcode", MAPBOX_TOKEN, country);
}

export async function detectUserCountry() {
    return new Promise((resolve) => {
        if (!navigator.geolocation) {
            resolve(null);
            return;
        }
        navigator.geolocation.getCurrentPosition(
            async (pos) => {
                try {
                    const { latitude, longitude } = pos.coords;
                    const response = await fetch(`${MAPBOX_BASE_URL}${longitude},${latitude}.json?types=country&access_token=${MAPBOX_TOKEN}`);
                    const data = await response.json();
                    const countryFeature = data.features?.[0];
                    resolve(countryFeature?.properties?.short_code?.toUpperCase() || null);
                } catch {
                    resolve(null);
                }
            },
            () => resolve(null),
            { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
        );
    });
}

export async function reverseGeocode(lon, lat) {
    try {
        const response = await fetch(`${MAPBOX_BASE_URL}${lon},${lat}.json?types=address&access_token=${MAPBOX_TOKEN}`);
        const data = await response.json();
        return data.features?.[0] || null;
    } catch (error) {
        console.error("Mapbox reverse geocode error:", error);
        return null;
    }
}