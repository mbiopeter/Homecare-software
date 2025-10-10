import axios from 'axios';
export const MyChatsApi = async () => {
    try {
        const response = await axios.get('https://api.clockincare.com/chat/mychats  ', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });

        const rawData = Array.isArray(response.data)
            ? response.data
            : Array.isArray(response.data?.data)
                ? response.data.data
                : [];

        console.log('All my chat', JSON.stringify(rawData, null, 4))
        return rawData;



    } catch (error) {
        console.error('Failed to fetch Client:', error);
    }
};


export const SpecificChatsApi = async (chartId) => {
    try {
        const response = await axios.get(`https://api.clockincare.com/chat/messages/${chartId}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });

        const rawData = Array.isArray(response.data)
            ? response.data
            : Array.isArray(response.data?.data)
                ? response.data.data
                : [];

        console.log('All my chat', JSON.stringify(rawData, null, 4))
        return rawData;



    } catch (error) {
        console.error('Failed to fetch Client:', error);
    }
};