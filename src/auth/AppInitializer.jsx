import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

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

        try {
            const decoded = jwtDecode(token);
            const currentTime = Math.floor(Date.now() / 1000);

            if (decoded.exp < currentTime) {
                localStorage.removeItem("token");
                navigate("/login");
            } else {
                setUser(decoded);
            }
        } catch (e) {
            localStorage.removeItem("token");
            navigate("/login");
        }
    }, [navigate, setUser, location]);

    return null;
};

export default AppInitializer;
