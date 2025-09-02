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

        return rawData;



    } catch (error) {
        console.error('Failed to fetch Client:', error);
    }
};
//https://api.clockincare.com/FQL/sys?token=PlDziKWMKMF3Z5B0QRCpAuVhhtsncP%2BgxE5Uahdo%2Fg1KQAdnbtAtAdUTREMQoRux%2FQlstvBOV1rX2%2BXlM%2BuPy6%2FVfx9R8VuRrDvhFg6MOixwQKmwnjRpfaOZs%2BVZ9JTPM0s8r1IRWlCgctqxr%2FltMKgaZJC4rR00bPgHNSSNtNcAGkx5JatDA47z5YdVWbs%2BVLKy3GR67wkg&visitId=5d1e37d4-9733-411a-8012-8a0130ffcb37
//5d1e37d4-9733-411a-8012-8a0130ffcb37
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

