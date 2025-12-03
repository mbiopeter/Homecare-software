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

        console.log('Caregiver Details Raw Data:', JSON.stringify(rawData, null, 4)); // Debugging log
        return rawData;


    } catch (error) {
        console.error('Failed to fetch Caregiver Details:', error);
    }
};


export const handleFetchSpecificDetails = async (caregiverId, type) => {
    try {
        const response = await axios.get(`https://api.clockincare.com/SYS/sys?caregiverId=${caregiverId}&value=${type}&desc=fetchingCaregiverVals&token=9zAtwVfHcG0jwc3ID%2Bl1HS9L9kv%2Bdd3IMPAoHrm1DZ2z9g%2B%2FPiAsGgwTMT0FnQYwWSy0xRbdt0wNkErlvCAyzqEBISF%2BAd403sEDVd2MYj2ofWpimPXxu0WdG%2B5t5WK2bddrsnCJwQCtKDmisTRE1%2FlVKGKjuc1xN9E5qGjenvQXqHFH93akjXBeyDtSp9XfKjuteBJKEiON8A95am4%2BaaVTmH5aNF6vOcn8vaBZNiJsL4Udd8EgW8N2KSsj1y1wSsPvrgvje1O0%2F0X8Pyuw2Ri7w5BJA3KBhII%3D`, {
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

        return rawData;
    } catch (error) {
        console.error('Failed to fetch Details:', error);
    }
}

