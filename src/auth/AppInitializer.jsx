import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import axios from "axios";

const AppInitializer = ({ setUser }) => {
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        // Allow access if it's a public client form link
        if (location.pathname.startsWith("/public/form")) {
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        const fetchUserData = async () => {
            try {
                const decoded = jwtDecode(token);
                const currentTime = Math.floor(Date.now() / 1000);

                if (decoded.exp < currentTime) {
                    localStorage.removeItem("token");
                    navigate("/login");
                    return;
                }

                // Fetch user data using Axios with Authorization header
                const response = await axios.get(
                    "https://api.clockincare.com/SYS/sys?desc=gettingCurrentAuthenticatedUserCareiverDetails&token=szWZHJtPITQqovQ%2BXGPHJTBYUpznRzCPbm7OXsMXt1pME%2F5ySj%2F2nVgViCcCqrSLvK%2B0ESW%2BlyO%2BRdg%2FD12spGesjtHquf5OIG1yQOtJ%2FhVUjsa5iZjofQUdOvowYdLeZBouA%2FR5XaBHCsyPBcrwPHHNq84Cc6xlZSCB4zzoAOT0ZPhfiIxsDE5zXn9LFGMJlY4h6tMZE4jKK%2F8rHUu6TS05eXJROM8jkX2KX7RdgcB00n%2FxMZ1PnzN30OuYibiO0XCylolDtTlLk0CdXDLrV1x%2BsWJ1JgpCUg4jpFUhwjlYgIu%2FBrIqbtI1ezfYairlTn11tqGLrpKloLyf7LMPVQew4ptDC1OzTVwnmzjQQUeBzkWCLlKKemw2AEnhA2RaTGxn4bc5PL2LK0MbSKdktHbuphLzhgs%3D",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = response.data;

                if (Array.isArray(data) && data.length > 0) {
                    const apiUser = data[0];
                    // Merge decoded token data with username from API
                    const mergedUser = {
                        ...decoded,
                        userName: apiUser.userName,
                    };
                    setUser(mergedUser);
                } else {
                    // fallback to just decoded data
                    setUser(decoded);
                }
            } catch (e) {
                console.error("Error during initialization:", e);
                localStorage.removeItem("token");
                navigate("/login");
            }
        };

        fetchUserData();
    }, [navigate, setUser, location]);

    return null;
};

export default AppInitializer;
