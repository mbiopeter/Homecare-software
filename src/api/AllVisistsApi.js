import axios from "axios";
//all post/aptch should have Custom
export const AllVisitsApi = async () => {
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
        console.log('all AllVisitsApi', JSON.stringify(rawData[0], null, 2));
        return rawData;


    } catch (error) {
        console.error('Failed to fetch Visits:', error?.response?.data?.message);
    }
};

export const AllVisitTypesApi = async () => {
    try {
        const response = await axios.get('https://api.clockincare.com/VisitType/Size1/list', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });

        const rawData = Array.isArray(response.data)
            ? response.data
            : Array.isArray(response.data?.data)
                ? response.data.data
                : [];

        //console.log('Visits', JSON.stringify(rawData, null, 2));

        return rawData;



    } catch (error) {
        console.error('Failed to fetch Visits types:', error?.response?.data?.message);
    }
};