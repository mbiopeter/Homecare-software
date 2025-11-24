import axios from "axios";
import dayjs from "dayjs";
import { Check,CheckCheck, Clock } from "lucide-react";

//* Convert Base64 string to Blob and create a browser-accessible URL
const base64ToBlobUrl = (base64, contentType = 'application/octet-stream') => {
    if (!base64) return null;

    const base64Content = base64.includes(',') ? base64.split(',')[1] : base64;

    try {
        const byteCharacters = atob(base64Content);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: contentType });
        return URL.createObjectURL(blob);
    } catch (err) {
        console.warn('Failed to convert Base64 to Blob:', err);
        return null;
    }
};

//* Format attachments for display
export const formatAttachments = (attachments = []) => {
    if (!attachments?.length) return undefined;

    return attachments.map((file) => {
        const {
            fileName,
            fileExtension,
            fileData,
            fileUrl,
            fileType,
            fileSizeInBytes,
            tag,
        } = file || {};

        const cleanType =
            fileType || (fileExtension ? `image/${fileExtension}` : 'application/octet-stream');

        const category = cleanType.startsWith('image/')
            ? 'image'
            : cleanType.startsWith('video/')
            ? 'video'
            : cleanType.startsWith('audio/')
            ? 'audio'
            : 'file';

        let uri = null;

        // Prefer Base64 → Blob URL
        if (fileData && typeof fileData === 'string') {
            uri = base64ToBlobUrl(fileData, cleanType);
        }

        // Fallback to fileUrl only if it's HTTP(S) or valid in Expo
        else if (
            fileUrl &&
            typeof fileUrl === 'string' &&
            (fileUrl.startsWith('http://') || fileUrl.startsWith('https://') || fileUrl.startsWith('file://'))
        ) {
            uri = fileUrl;
        }

        if (!uri) {
            console.warn('⚠️ No valid attachment URL or base64 data for:', fileName || 'Unnamed file');
        }

        return {
            name: fileName || 'Unnamed file',
            uri,
            type: cleanType,
            extension: fileExtension || '',
            size: Number(fileSizeInBytes) || 0,
            tag: tag || '',
            category,
        };
    });
};

//* Map API messages to front-end structure
export const mapApiMessages = (apiData, currentUserName) => {
    if (!Array.isArray(apiData)) return [];

    return apiData.map((msg, index, allMsgs) => {
        const dateObj = new Date(msg.timestamp);
        const hours = String(dateObj.getHours()).padStart(2, '0');
        const minutes = String(dateObj.getMinutes()).padStart(2, '0');
        const formattedTime = `${hours}:${minutes}`;
        const formattedDate = dateObj.toISOString().split('T')[0];

        // Handle replies
        let replyTo = undefined;
        if (msg.replyToMessageId) {
            const originalMsg = allMsgs.find((m) => m.messageId === msg.replyToMessageId);
            if (originalMsg) {
                const replyDate = new Date(originalMsg.timestamp);
                const replyTime = `${String(replyDate.getHours()).padStart(2, '0')}:${String(
                    replyDate.getMinutes()
                ).padStart(2, '0')}`;
                const replyFormattedDate = replyDate.toISOString().split('T')[0];

                replyTo = {
                    id: originalMsg.messageId,
                    text: originalMsg.content || '',
                    time: replyTime,
                    date: replyFormattedDate,
                    sender: originalMsg.senderName === currentUserName ? 'me' : 'other',
                    attachment:
                        originalMsg.comMessageAttachments?.length > 0
                            ? formatAttachments(originalMsg.comMessageAttachments)
                            : undefined,
                };
            }
        }

        return {
            id: msg.messageId || index + 1,
            text: msg.content || '',
            time: formattedTime,
            date: formattedDate,
            sent: msg.messageSent ?? false,
            delivered: msg.messageDelivered ?? false,
            read: msg.messageRead ?? false,
            sender: msg.senderName === currentUserName ? 'me' : 'other',
            attachment:
                msg.comMessageAttachments?.length > 0
                    ? formatAttachments(msg.comMessageAttachments)
                    : undefined,
            replyTo,
        };
    });
};


//* format chat time display
export const formatChatTime = (timestamp) => {
    if (!timestamp) return "";

    const dateObj = new Date(timestamp);
    const now = new Date();

    const diffTime = now - dateObj;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    // Format time as hh:mm AM/PM
    const hours = dateObj.getHours();
    const minutes = String(dateObj.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
    const formattedTime = `${formattedHours}:${minutes} ${ampm}`;

    if (diffDays === 0) return formattedTime; // Today
    if (diffDays === 1) return `Yesterday ${formattedTime}`; // Yesterday

    // Format as "Thursday 22nd May"
    const day = dateObj.getDate();
    const daySuffix = (d) => {
        if (d > 3 && d < 21) return 'th';
        switch (d % 10) {
            case 1: return 'st';
            case 2: return 'nd';
            case 3: return 'rd';
            default: return 'th';
        }
    };

    const options = { weekday: 'long', month: 'long' };
    const formattedDate = dateObj.toLocaleDateString('en-US', options);

    return `${formattedDate} ${day}${daySuffix(day)}`;
};

export const allUsers = [
    {
        id:1,
        email: "michaelbrown@masyopnet.com",
        name: "michaelbrown@masyopnet.com"
    },
    {
        id:1,
        email: "jamesdoe@gmail.com",
        name: "jamesdoe@gmail.com"
    },
    {
        id:2,
        email: "usertwo002@gmail.com",
        name: "usertwo002@gmail.com"
    },
    {
        id:3,
        email: "usertest@gmail.com",
        name: "usertest@gmail.com"
    },
    {
        id:4,
        email: "susanjane@masyopnet.com",
        name: "susanjane@masyopnet.com"
    },
    {
        id:5,   
        email: "jemima@gmail.com",
        name: "clockincare_demo"
    },
    {
        id:6,
        email: "jamesanderson@gmail.com",
        name: "jamesanderson@gmail.com"
    },
    {
        id:7,
        email: "jamesandersonrock@gmail.com",
        name: "jamesandersonrock@gmail.com"
    },
    {
        id:8,
        email: "mmpeter9@masyopnet.com",
        name: "mmpeter9@masyopnet.com"
    },
    {
        id:9,
        email: "jamesdoe@gmail.com",
        name: "mbiopeter"
    },
    {
        id:10,
        email: "userone001@gmail.com",
        name: "userone001@gmail.com"
    }
]

export const handleFetchUser = async () => {
    try {
        const response = await axios.get(
            `https://api.clockincare.com/SYS/sys?desc=fetchingUserDetails&token=uZBeupw3rmC0KSTWgu3822esca8%2BrOlVVn5is32VHiIXBpOu7nqKqaj9u48AUaPQUOLdDDW8wJjMTenhd%2BZxotspCK9fN65GCYUTYHr6PenIWcumq6CpeaY83YmGbINp4aW7DrovEWtquYD%2FS9o0c%2B5dUCBSOkmZE%2FhZYdFYw6eKcJknnShzTPy5btyGP7PvRpSsdQu2qmn9KyvOxKMcbl6nfQyITTra6Z2NF99M3pUb8LdMLVfSV6gBfwsu9pxQnUj1p9GKWpeET8yA0qjGNpFCxCv%2F54DzIJHoqQyOXn2vrMeq0kKUmnKU0aSBh%2FKMy%2FPwEZy4SFlKLosffquoYhUzlFG2gcg2RiLKNQUGjW0yXgo%3D`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            }
        );

        if (response && response.data) {
            const formattedData = response.data.map((user, index) => ({
                id: user.id,
                email: user.email,
                firstName:user.firstName,
                lastName:user.lastName,
                middleName:user.middleName,
                name:`${user.firstName || ''} ${user.lastName || ''}`.trim(),
                username: user.userName, 
            }));
            return formattedData;
        }
    } catch (error) {
        console.error("Error fetching user details:", error);
        return [];
    }
};


// Determine message delivery status
export const getMessageStatus = (msg) => {
    if (msg.read) return "read";
    if (msg.delivered) return "delivered";
    if (msg.sent) return "sent";
    return "pending";
};

//Visual status indicator (with icons)
export const MessageStatusIcon = ({ message }) => {
    const status = getMessageStatus(message);

    switch (status) {
        case "pending":
            return <Clock size={14} className="text-gray-400" />;
        case "sent":
            return <Check size={14} className="text-gray-400" />;
        case "delivered":
            return <CheckCheck size={14} className="text-gray-400" />;
        case "read":
            return <CheckCheck size={14} className="text-blue-700" />;
        default:
            return null;
    }
};

function buildNestedPosts(flatPosts) {
    const postsMap = {};
    const rootPosts = [];

    flatPosts.forEach((item) => {
        postsMap[item.id] = { ...item, replies: [] };
    });

    flatPosts.forEach((item) => {
        const parentId = item.replyToMessageId;
        if (!parentId) {
            rootPosts.push(postsMap[item.id]);
        } else if (postsMap[parentId]) {
            postsMap[parentId].replies.push(postsMap[item.id]);
        } else {
            rootPosts.push(postsMap[item.id]);
        }
    });

    return rootPosts;
}



// Helper: fetchAttachments (as discussed before)
export const fetchAttachments = async (id) => {
    try {
        const response = await axios.get(
            `https://api.clockincare.com/attachmentBytes/ComMessageAttachment/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
                responseType: 'arraybuffer', // required for image bytes
            }
        );

        const contentType = response.headers['content-type'];
        const blob = new Blob([response.data], { type: contentType });
        const fileURL = URL.createObjectURL(blob);

        return fileURL; // usable as <img src={fileURL} />
    } catch (error) {
        console.error(`Error fetching attachment (${id}):`, error);
        return null;
    }
};



// Main function
export const mapApiMessagesToPosts = async (
    apiMessages,
    currentUserId = "u_me",
    defaultReactions = [
        { emoji: "👍", comReactionId: "1" },
        { emoji: "❤️", comReactionId: "2" },
        { emoji: "🎉", comReactionId: "3" },
        { emoji: "🔥", comReactionId: "4" },
        { emoji: "😂", comReactionId: "5" },
    ]
) => {
    // Step 1: Fetch reactions for each message
    const reactionPromises = apiMessages.map(async (msg) => {
        try {
            const res = await axios.get(
                `https://api.clockincare.com/Custom/ComMessageReaction/ReactionsDetails/${msg.messageId}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            const data = Array.isArray(res.data) ? res.data : [];

            const reactionDetails = data.length
                ? data.reduce((acc, item) => {
                    const [reactionId, details] = Object.entries(item)[0];
                    acc[reactionId] = details;
                    return acc;
                }, {})
                : {};

            return { messageId: msg.messageId, reactions: reactionDetails };
        } catch (error) {
            console.error(`Error fetching reactions for message ${msg.messageId}:`, error);
            return { messageId: msg.messageId, reactions: {} };
        }
    });

    const reactionsList = await Promise.all(reactionPromises);
    const reactionsMap = reactionsList.reduce((acc, { messageId, reactions }) => {
        acc[messageId] = reactions;
        return acc;
    }, {});

    // Step 2: Map messages to posts
    const flatPosts = await Promise.all(
        apiMessages.map(async (msg) => {
            const messageId = msg.messageId;

            // Safely process attachments
            const attachments =
                msg.comMessageAttachments && Array.isArray(msg.comMessageAttachments)
                    ? await Promise.all(
                            msg.comMessageAttachments.map(async (a, i) => {
                                const attachmentId = a.comMessageAttachmentId || a.id || a.attachmentId || null;

                                if (!attachmentId) {
                                    console.warn(`⚠️ Missing attachment ID for message ${messageId}`, a);
                                    return {
                                        id: `att_${i}_${messageId}`,
                                        name: a.fileName || "unknown file",
                                        url: "#",
                                        type: "file",
                                        sizeLabel: "",
                                    };
                                }

                                const fileUrl = await fetchAttachments(attachmentId);
                                return {
                                    id: attachmentId,
                                    name: a.fileName || "attachment",
                                    url: fileUrl || "#",
                                    type: a.fileType?.startsWith("image") ? "image" : "file",
                                    sizeLabel: a.fileSizeInBytes
                                        ? `${(parseInt(a.fileSizeInBytes) / 1024).toFixed(1)} KB`
                                        : "",
                                };
                            })
                        )
                    : [];

            // Merge reactions from API with defaults
            const messageReactions = reactionsMap[messageId] || {};
            const updatedReactions =
                defaultReactions && defaultReactions.length > 0
                        ? defaultReactions.map((r) => {
                            const details = messageReactions[r.comReactionId] || { count: "0", me: false };
                            return {
                                ...r,
                                count: parseInt(details.count) || 0,
                                me: !!details.me,
                            };
                        })
                        : [
                            { emoji: "👍", count: 0, me: false },
                            { emoji: "❤️", count: 0, me: false },
                            { emoji: "🎉", count: 0, me: false },
                            { emoji: "🔥", count: 0, me: false },
                            { emoji: "😂", count: 0, me: false },
                        ];

            // Build post object
            return {
                id: messageId,
                author: {
                    id: msg.sender === "ME" ? currentUserId : msg.senderId || "u_unknown",
                    name: msg.senderName || "Unknown",
                    avatar:
                        msg.sender === "ME"
                            ? "https://i.pravatar.cc/64?img=12"
                            : "https://i.pravatar.cc/64?img=5",
                    role: msg.sender === "ME" ? "Member" : "User",
                    online: true,
                },
                createdAt: msg.timestamp,
                text: msg.content,
                attachments,
                checklist: [],
                type: msg.type || "text",
                reactions: updatedReactions,
                replyToMessageId: msg.replyToMessageId || "",
                replies: [],
                temp: false,
            };
        })
    );

    console.log("✅ Mapped posts with attachments + reactions:", flatPosts);

    return buildNestedPosts(flatPosts);
};

