import axios from "axios";
//all post/aptch should have Custom

const fetchAdminName = async (adminId) => {
    if (!adminId) return null;
    try {
        const response = await axios.get(`https://api.clockincare.com/SYS/sys?adminId=${adminId}&desc=gettingAdminUserDetails&token=gIhKDDXTVXTC7mncbUTrWfCoJO%2B6zUFEoqIBS33wTGFsb7Y2IC4HsX8YQVyABeH64b5gXE1W9Cuf7pFgtwctJkqjJzu%2BUBGIim5QQBS2szKlPwxeOJZ8eceDIH3fjzHyuYZQYB4PwOSky%2FLAyaQracIYfh7jK2Qz1tVH1u9E5bLp2OsRTBSjL7ByBNNRp%2BIqJlTaZsn2UYZwYdfxDo1o4jb6ABe8GQzk7bsQK7ihMbPZyzXbBVT8iceQ78yhl9UI%2BjJO3vDZHuzoYmq75mIJ92ZKKe1wpKdoPWtsyJnFUYcerSlsf3Z8VVtTjqBDcxr%2BoJxL5Eypd4cCnDZAL0xR%2FJNpaIaF16lFLZ70aw%2FOYShim2iLkOTVGBaUaRncZBeKTm9sIAFyVtHyvlwUnZOqYLPk9se%2B7AwspgaDORH59%2FOkyVhtsrHE3jJpHfud3Gu8mw%3D%3D`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });
        const adminData = Array.isArray(response.data) ? response.data[0] : response.data?.[0];
        if (adminData) {
            return `${adminData.firstName} ${adminData.lastName}`;
        }
        return null;
    } catch (error) {
        console.error(`Failed to fetch admin ${adminId}:`, error?.response?.data?.message);
        return null;
    }
};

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

        const adminCache = {};

        const visitsWithAdminNames = await Promise.all(
            rawData.map(async (visit) => {
                if (visit.clientAdmin && !adminCache[visit.clientAdmin]) {
                    adminCache[visit.clientAdmin] = await fetchAdminName(visit.clientAdmin);
                }
                if (visit.caregiverAdmin && !adminCache[visit.caregiverAdmin]) {
                    adminCache[visit.caregiverAdmin] = await fetchAdminName(visit.caregiverAdmin);
                }

                return {
                    ...visit,
                    type: visit.status,
                    clientAdmin: adminCache[visit.clientAdmin] || visit.clientAdmin,
                    caregiverAdmin: adminCache[visit.caregiverAdmin] || visit.caregiverAdmin
                };
            })
        );

        console.log('All visits with admin names:', JSON.stringify(visitsWithAdminNames, null, 4));
        return visitsWithAdminNames;

    } catch (error) {
        console.error('Failed to fetch Visits:', error?.response?.data?.message);
        return [];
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

        console.log('Visits', JSON.stringify(rawData, null, 2));

        return rawData;



    } catch (error) {
        console.error('Failed to fetch Visits types:', error?.response?.data?.message);
    }
};