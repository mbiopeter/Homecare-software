import axios from 'axios';
export const AllClientsApi = async () => {
    try {
        const response = await axios.get('https://api.clockincare.com/Client/Size3/list', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });

        const rawData = Array.isArray(response.data)
            ? response.data
            : Array.isArray(response.data?.data)
                ? response.data.data
                : [];

        //console.log('All clients', JSON.stringify(rawData, null, 4))
        return rawData;



    } catch (error) {
        console.error('Failed to fetch Client:', error);
    }
};
export const AllClientDetailsApi = async () => {
    try {
        const response = await axios.get('https://api.clockincare.com/Client/Map/Size3/list?eccept=visits', {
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
        console.error('Failed to fetch Client Details:', error);
    }
};

