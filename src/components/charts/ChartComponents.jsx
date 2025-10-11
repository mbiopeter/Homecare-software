import dayjs from "dayjs";

//* Function to map API data to your desired format
export const mapApiMessages = (apiData) => {
    return apiData.map((msg, index, allMsgs) => {
        const dateObj = new Date(msg.timestamp);
        const hours = String(dateObj.getHours()).padStart(2, '0');
        const minutes = String(dateObj.getMinutes()).padStart(2, '0');
        const formattedTime = `${hours}:${minutes}`;
        const formattedDate = dateObj.toISOString().split('T')[0];

        // If message is a reply, find the original message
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
                    sender: originalMsg.sender === 'ME' ? 'me' : 'other',
                    attachment: originalMsg.comMessageAttachments || undefined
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
            sender: msg.sender === 'ME' ? 'me' : 'other',
            attachment: msg.comMessageAttachments || undefined,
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

const handleMessageClick = (msg) => {
    setReplyTo(msg);
    const input = document.getElementById('popup-message-input');
    if (input) input.focus();
};

export const renderMessageBubble = (msg) => {
    const isSent = msg.sender === "me";

    return (
        <div key={msg.id} className={`flex flex-col ${isSent ? "items-end" : "items-start"} mb-3`}>
            <div className="text-[11px] text-gray-400 mb-1">
                {msg.time}
            </div>

            <div className={`relative px-3 py-2 rounded-2xl shadow-sm cursor-pointer max-w-[75%] break-words ${isSent ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-800"}`}
                onClick={() => handleMessageClick(msg)} title="Click to reply">
                {/* Reply preview */}
                {msg.replyTo && (
                    <div
                        className={`border-l-4 pl-2 mb-2 rounded-sm ${isSent ? "border-white/60 bg-blue-400/30" : "border-blue-500 bg-gray-200"}`}>
                        <div className="text-[11px] font-semibold">
                            {msg.replyTo.sender === "me" ? "You" : "Other"}
                        </div>
                        <div className="text-[12px] truncate">
                            {msg.replyTo.text ||
                                (msg.replyTo.attachment ? msg.replyTo.attachment.type?.startsWith("image") ? "Photo" : "Attachment": "")}
                        </div>
                    </div>
                )}

                {/* Image attachments */}
                {msg.attachment?.type?.startsWith("image") && (
                    <div className="mb-2">
                        <img
                            src={msg.attachment.uri}
                            alt={msg.attachment.name || "image"}
                            className="rounded-md w-full max-h-[300px] object-cover cursor-pointer"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleOpenAttachment(msg.attachment);
                            }}
                        />
                    </div>
                )}

                {/* File attachments */}
                {msg.attachment && !msg.attachment.type?.startsWith("image") && (
                    <div
                        className="flex items-center gap-2 mb-2 cursor-pointer" onClick={(e) => {e.stopPropagation(); handleOpenAttachment(msg.attachment);}}>
                        <InsertDriveFileIcon className={isSent ? "text-white" : "text-gray-700"} />
                        <div className="text-sm truncate">{msg.attachment.name || "Attachment"}</div>
                    </div>
                )}

                {/* Text */}
                {msg.text && <div className="text-[14px] leading-snug">{msg.text}</div>}
            </div>
        </div>
    );
};
