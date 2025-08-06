export const currentGeoData = async () => {
    return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const latitude = position.coords.latitude;
                    const longitude = position.coords.longitude;

                    const geoResponse = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
                    );
                    const geoData = await geoResponse.json();

                    const geolocation = {
                        country: geoData.address.country || 'Unknown',
                        state: geoData.address.state || 'Unknown',
                        city: geoData.address.city || 'Unknown',
                        zip: geoData.address.postcode || 'Unknown',
                        latitude: geoData.lat,
                        longitude: geoData.lon,
                    };

                    resolve(geolocation);
                } catch (error) {
                    console.error('Failed to fetch geolocation details:', error);
                    reject(error);
                }
            },
            (error) => {
                console.error('Geolocation error:', error.message);
                reject(error);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0,
            }
        );
    });
};