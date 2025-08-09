import axios from "axios";

export const DeleteCaregiverApi = async (userId, datatype) => {
    try {
        const response = await axios.delete(`https://api.clockincare.com/${datatype}/${userId} `, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });
        return response;
    } catch (error) {
        console.error(`Failed to delete ${datatype}:`, error);
    }
};
