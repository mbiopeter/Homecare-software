import axios from 'axios';
export const AllClientsApi = async () => {
    try {
        const response = await axios.get('https://api.clockincare.com/Client/Size1/list', {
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

export const AllClientDetailsApi = async () => {
    try {
        const response = await axios.get(
            'https://api.clockincare.com/Client/Map/Size3/list?eccept=visits',
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            }
        );

        const rawData = Array.isArray(response.data)
            ? response.data
            : Array.isArray(response.data?.data)
                ? response.data.data
                : [];
        const formattedData = rawData.map((client, index) => ({
            ...client,
            id: `CI-${String(index + 1).padStart(3, '0')}`
        }));

        return formattedData;

    } catch (error) {
        console.error('Failed to fetch Client Details:', error);
    }
};

