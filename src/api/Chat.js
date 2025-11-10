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
        console.log('')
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
        console.error(`Failed to fetch charts with id: ${chartId}`, error);
    }
};

export const SpecificChatMembersApi = async (chartId) => {
    try {
        const response = await axios.get(`https://api.clockincare.com/SYS/sys?chatId=${chartId}&desc=fetchingChatMembers&token=poDxcC%2BqSg5TC3yRbGqmMx3FKLporTHpceFe%2B8WtaOq6KTpt4QPzOgQIkqZIYFWjbozv6s%2FghSgayj%2BATo6S6LV%2FJwL6Av1Bqy425UhZ8mLYOsq4waabDNQQ7685F3J2k%2BmefcZneCCRvVkSXmGHc6hbbZwlCmEyOA1vENFz0N5D4sbW8N2cgy5RJD4z%2Fg3LRdJ5IcSlb%2B%2FErNX2IETB%2FvaM2JwosNocFZOMMya8zBa47YRl1Q5weWhvNgWjoEciiFPJNgQIS323VSr7oO5%2F2o3Fk00%2FPHckw0ne3fgWrCtH4l3Wxq6Ji9Xa7S8fKbUXmuszj8E497IvKmyWlJOOeX16EMu9xYeafQ%2F%2F9k8VTNgkwbtVAu9U8BceQ2FngKvU%2FzWdECg%2Fvexl5poKIKjOqwSzMM64UN3ekCyYfFpHKML88BHuU65OZz9EfPHvKNIoXttB3qEowUWyFwCZotoGhZq%2F1XdytMWFrNEan7wC6q76yegYWYpTrt3b0E7H7QEeou5f82M3A7tg7HaoZ9w%2FzpOzQbmk0dxxOhpk5kpxdEWkM2BDikoB6Q0YG1e%2F08L%2Fi804OfY6Qw%3D%3D`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });

        const rawData = Array.isArray(response.data)
            ? response.data
            : Array.isArray(response.data?.data)
                ? response.data.data
                : [];

        return rawData[0].members;



    } catch (error) {
        console.error(`Failed to fetch charts with id: ${chartId}`, error);
    }
};

export const handleFetchReactions = async () => {
    try {
        const response = await axios.get('https://api.clockincare.com/ComReaction/Size1/list', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
        });
        const rawData = Array.isArray(response.data) ? response.data : [];

        // allowed reactions
        const allowedReactions = ["👍", "❤️", "🎉", "🔥", "😂"];
        const allowedReplyReactions = ["👍", "❤️", "🎉"];

        // filter and map for REACTIONS
        const filteredReactions = rawData
            .filter(item => allowedReactions.includes(item.reaction))
            .map(item => ({
                comReactionId: item.comReactionId,
                emoji: item.reaction,
                count: 0,
                me: false
            }));

        // filter and map for REPLY_REACTIONS
        const filteredReplyReactions = rawData
            .filter(item => allowedReplyReactions.includes(item.reaction))
            .map(item => ({
                comReactionId: item.comReactionId,
                emoji: item.reaction,
                count: 0,
                me: false
            }));
        return {
            filteredReactions,
            filteredReplyReactions
        }

    } catch (error) {
        console.log('Error fetching reactions:', error);
    }
};

const fetchAttachments = async (id) => {
    try {
        const response = await axios.get(`https://api.clockincare.com/attachmentBytes/ComMessageAttachment/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
        });

        console.log()
    } catch (error) {
        console.log('Error fetching attacments:', error);
    }
}