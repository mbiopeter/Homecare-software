import axios from "axios";

export const fetchAdminDetails = async (endpoint) => {
    try {
        const response = await axios.get(
            `https://api.clockincare.com/${endpoint}`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            }
        );
        return response.data;
    } catch (error) {
        throw error;
    }
} 