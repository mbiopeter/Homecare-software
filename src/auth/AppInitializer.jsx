import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const AppInitializer = ({ setUser }) => {
    const navigate = useNavigate();

    useEffect(() => {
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
            console.log(decoded)
        }
        } catch (e) {
        localStorage.removeItem("token");
        navigate("/login");
        }
    }, [navigate, setUser]);

    return null;
};

export default AppInitializer;
