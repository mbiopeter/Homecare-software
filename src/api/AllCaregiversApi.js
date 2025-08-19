import axios from 'axios';
export const AllCaregiversApi = async () => {
    try {
        const response = await axios.get('https://api.clockincare.com/Caregiver/Size1/list', {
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
        console.error('Failed to fetch caregivers:', error);
    }
};

export const AllCaregiverDetailsApi = async () => {
    try {
        const response = await axios.get('https://api.clockincare.com/Caregiver/Map/Size3/list?eccept=caregiverAttachments', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });

        const rawData =
            Array.isArray(response?.data)
                ? response.data
                : Array.isArray(response?.data?.data)
                    ? response.data.data
                    : [];

        console.log('caregiver details', JSON.stringify(rawData, null, 2));
        return rawData;

    } catch (error) {
        console.error('Failed to fetch Caregiver Details:', error);
    }
};


