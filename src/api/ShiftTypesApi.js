import axios from 'axios';
export const ShiftTyppesApi = async () => {
    try {
        const response = await axios.get('https://api.clockincare.com/VisitShiftType/Size1/list', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });

        const rawData = Array.isArray(response.data)
            ? response.data
            : Array.isArray(response.data?.data)
                ? response.data.data
                : [];
        return rawData;
    } catch (error) {
        console.error('Failed to fetch Shifts:', error);
    }
};
