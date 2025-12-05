import axios from "axios";

export const fetchAdminDetails = async (endpoint) => {
    try {
        const response = await axios.get(
            `https://api.clockincare.com/${endpoint}`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            }
        );
        return response.data;
    } catch (error) {
        throw error;
    }
} 

export const handleFetchUserId = async () => {
    try {
        const response = await axios.get('https://api.clockincare.com/SYS/sys?desc=gettingCurrentLoggedInUserId&token=wpUxZq090%2BvDHui4oKxu2V%2BGSmTRL5ilIS6MOSaZ5WzvuVv3JP785jr%2Bmtx44zzQOCcSTDvJzYgrvwFbKvyIsvvyOhCx6mDmb4dbTuECS3pukR%2F82Niw%2BNAXZ8vp6slOfML2Kfm5G5nzAVoKVbda42PdYhhN4tju%2F0%2BklBVmlONzUQSO7MP3D55EpW2UQFd197%2F9dEEh4IYU0POX4dleft%2By8dDf0DcpqO72I8xsaA%3D%3D', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });
        const currentId = response.data[0].userId;
        return currentId;

    } catch (error) {
        console.error('Failed to fetch Caregiver Details:', error);
    }
};

export const handleFetchUserName = async () => {
    try {
        const response = await axios.get('https://api.clockincare.com/SYS/sys?desc=gettingCurrentLoggedInUserId&token=wpUxZq090%2BvDHui4oKxu2V%2BGSmTRL5ilIS6MOSaZ5WzvuVv3JP785jr%2Bmtx44zzQOCcSTDvJzYgrvwFbKvyIsvvyOhCx6mDmb4dbTuECS3pukR%2F82Niw%2BNAXZ8vp6slOfML2Kfm5G5nzAVoKVbda42PdYhhN4tju%2F0%2BklBVmlONzUQSO7MP3D55EpW2UQFd197%2F9dEEh4IYU0POX4dleft%2By8dDf0DcpqO72I8xsaA%3D%3D', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });
        const currentId = response.data[0].email;
        return email;

    } catch (error) {
        console.error('Failed to fetch Caregiver Details:', error);
    }
};