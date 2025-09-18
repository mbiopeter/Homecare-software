import React, { useState } from "react";

const MAPBOX_TOKEN = "pk.eyJ1IjoibWJpb3BldGVyIiwiYSI6ImNtZnAwb2V5ZDA2NHUyanNjODM3NzRkcnMifQ.HbCoE0WDTJdH2hnRO7c0NA";

function MapBoxApi() {
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);

    const handleChange = async (e) => {
        const value = e.target.value;
        setQuery(value);

        if (value.length > 2) { // Start suggesting after 3 characters
            const response = await fetch(
                `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
                    value
                )}.json?autocomplete=true&access_token=${MAPBOX_TOKEN}`
            );
            const data = await response.json();
            setSuggestions(data.features || []);
        } else {
            setSuggestions([]);
        }
    };

    const handleSelect = (place) => {
        setQuery(place.place_name);
        setSuggestions([]);
    };

    return (
        <div style={{ position: "relative", width: "300px" }}>
            <input
                type="text"
                value={query}
                className="retro-input"
                onChange={handleChange}
                placeholder="Enter address"
            />
            {suggestions.length > 0 && (
                <ul
                    style={{
                        listStyle: "none",
                        margin: 0,
                        padding: "8px",
                        border: "1px solid #ccc",
                        position: "absolute",
                        width: "100%",
                        background: "#fff",
                        maxHeight: "200px",
                        overflowY: "auto",
                        zIndex: 10,
                    }}
                >
                    {suggestions.map((place) => (
                        <li
                            key={place.id}
                            onClick={() => handleSelect(place)}
                            style={{ padding: "5px", cursor: "pointer" }}
                        >
                            {place.place_name}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default MapBoxApi;
