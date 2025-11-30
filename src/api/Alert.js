import axios from "axios";

export const AllAlerts = async (userId) => {
    try {
        const response = await axios.get(
            `https://api.clockincare.com/SYS/sys?userID=${userId}&desc=FetchingUserNotificationsByUserId&token=8BNR07ZWn1uNledBWI5dVa3Y2GuU1z0xk%2FtUgsFScS3v17X3yiy5o%2BxSPsuvEgDYMND1e%2F87bVMyt%2FFVHisq258eOH7ZlTp0xqu7pwFjfeXDlZ19C%2FG3Ucf6uDjIl6T2FbBKrshEIRkA18Gx2bPSLccgEp8ZjARonVhZqgDS3d09ikSVBB9mPbcjvVzSRMMZTTdo%2B2TuZKjyO5I7%2Bz1ZWNBP%2BwXjQas9o%2F6wa6YXL62mfFP%2B8mNEN50x0ghUYt32rvkrKp%2B62h3HL0JRyLqsBN%2BS8B3lQ4TaIuU4cfrKLuRmXDMHLy4b83MNQ4b0AgCK8bv94Ex38vKgvNWzKOKs8Auf%2BvdMgEkxcbWnGFQXdtUhIz3dYH9tURnT%2Fijq`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            }
        );

        const rawData = response.data;

        return rawData;

    } catch (error) {
        console.error('Failed to fetch user alerts:', error);
        return [];
    }
};