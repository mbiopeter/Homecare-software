import dayjs from "dayjs";
import { Check,CheckCheck, Clock } from "lucide-react";

//* Function to map API data to your desired format
export const mapApiMessages = (apiData, currentUserName) => {
    return apiData.map((msg, index, allMsgs) => {
        const dateObj = new Date(msg.timestamp);
        const hours = String(dateObj.getHours()).padStart(2, '0');
        const minutes = String(dateObj.getMinutes()).padStart(2, '0');
        const formattedTime = `${hours}:${minutes}`;
        const formattedDate = dateObj.toISOString().split('T')[0];

        // Handle replies
        let replyTo = undefined;
        if (msg.replyToMessageId) {
            const originalMsg = allMsgs.find(m => m.messageId === msg.replyToMessageId);
            if (originalMsg) {
                const replyDate = new Date(originalMsg.timestamp);
                const replyTime = `${String(replyDate.getHours()).padStart(2, '0')}:${String(replyDate.getMinutes()).padStart(2, '0')}`;
                const replyFormattedDate = replyDate.toISOString().split('T')[0];

                replyTo = {
                    id: originalMsg.messageId,
                    text: originalMsg.content || "",
                    time: replyTime,
                    date: replyFormattedDate,
                    sender: originalMsg.senderName === currentUserName ? 'me' : 'other',
                    attachment: originalMsg.comMessageAttachments?.length > 0 ? originalMsg.comMessageAttachments : undefined
                };
            }
        }

        return {
            id: msg.messageId || index + 1,
            text: msg.content,
            time: formattedTime,
            date: formattedDate,
            delivered: msg.messageSent || false,
            seen: msg.messageRead || false,
            read: msg.messageRead || false,
            sender: msg.senderName === currentUserName ? 'me' : 'other',
            attachment: msg.comMessageAttachments?.length > 0 ? msg.comMessageAttachments : undefined,
            replyTo: replyTo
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

export const getMessageStatus = (msg) => {
    if (!msg.delivered && !msg.read) return "pending";  
    if (msg.delivered && !msg.read) return "sent";  
    if (msg.delivered && msg.seen && !msg.read) return "delivered"; 
    if (msg.read) return "read";             
    return "sent";
};

export const MessageStatusIcon = ({ message }) => {
    const status = getMessageStatus(message);

    switch (status) {
        case "pending":
            // light grayish white — subtle but visible
            return <Clock size={14} className="text-gray-100" />;

        case "sent":
            // slightly brighter white for contrast
            return <Check size={14} className="text-blue-100" />;

        case "delivered":
            // warm amber — stands out on blue
            return <CheckCheck size={14} className="text-amber-300" />;

        case "read":
            // mint green — clear visual change, works on blue background
            return <CheckCheck size={14} className="text-emerald-300" />;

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

export const mapApiMessagesToPosts = (apiMessages, currentUserId = "u_me") => {
    // Basic emoji template for reactions
    const defaultReactions = [
        { emoji: "👍", count: 0, me: false },
        { emoji: "❤️", count: 0, me: false },
        { emoji: "🎉", count: 0, me: false },
        { emoji: "🔥", count: 0, me: false },
        { emoji: "😂", count: 0, me: false },
    ];

    // Map flat API data to flat post objects in your format
    const flatPosts = apiMessages.map((msg) => {
        const attachments =
            msg.comMessageAttachments && Array.isArray(msg.comMessageAttachments)
                ? msg.comMessageAttachments.map((a, i) => ({
                        id: a.fileId || `att_${i}_${msg.messageId}`,
                        name: a.fileName || "attachment",
                        url: a.fileUrl || "#",
                        type: a.fileType?.startsWith("image") ? "image" : "file",
                        sizeLabel: a.fileSizeInBytes
                            ? `${(parseInt(a.fileSizeInBytes) / 1024).toFixed(1)} KB`
                            : "",
                    }))
                : [];

        return {
            id: msg.messageId,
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
            reactions: [...defaultReactions],
            replyToMessageId: msg.replyToMessageId || "",
            replies: [],
        };
    });

    // Convert flat list to nested thread structure
    return buildNestedPosts(flatPosts);
}


