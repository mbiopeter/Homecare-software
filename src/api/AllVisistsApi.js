import axios from "axios";

export const AllVisitsApi = async () => {
    console.log('Fetching visits...');
    try {
        const response = await axios.get('https://api.clockincare.com/Custom/Visit/schedules?filterTime=THIS_YEAR', {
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
        console.error('Failed to fetch Client:', error);
    }
};