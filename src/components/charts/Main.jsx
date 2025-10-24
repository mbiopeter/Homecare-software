// PopupMenu.jsx
import React, { useContext, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    MessageSquare,
    Users,
    Building2,
    Plus,
    X,
    Search,
} from "lucide-react";
import axios from "axios";
import { ItemsContext } from "../../api/FetchContextApi";
import {
    connect,
    subscribeToChat,
    unsubscribe,
} from "../../api/useWebSocket";
import { allUsers, formatChatTime, mapApiMessages } from "./ChartComponents";
import GroupChart from "./GroupChart";
import PrivateChart from "./PrivateChart";
import CircularProgress from '@mui/material/CircularProgress';
import { SpecificChatsApi } from "../../api/Chat";
export default function PopupMenu({ isOpen, onClose,user }) {
    const { allMyChats } = useContext(ItemsContext);
    const [loading, setLoading] = useState(false);

    //console.log('Current User:',JSON.stringify(user, null ,4))

    const [initialMessages, setInitialMessages] = useState([]);
    const [activeTab, setActiveTab] = useState("Messages");
    const [showConversation, setShowConversation] = useState(false);
    const [selectedChat, setSelectedChat] = useState(null);
    const [searchVisible, setSearchVisible] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [createSearchQuery, setCreateSearchQuery] = useState("");
    const [chats, setChats] = useState([]);
    const [showCreatePopup, setShowCreatePopup] = useState(false);
    const [chatNameInput, setChatNameInput] = useState("");
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [viewUsersPopup, setViewUsersPopup] = useState(false);
    const [subscription, setSubscription] = useState(null);
    const [messagesMap, setMessagesMap] = useState({});

    const chatType =
        activeTab === "Messages"
            ? "normal"
            : activeTab === "Groups"
            ? "group"
            : "team";

    useEffect(() => {
        connect(
            () => console.log("STOMP connected"),
            (err) => console.error("STOMP connection error:", err)
        );
    }, []);


    useEffect(() => {
        const currentUserName = user?.userName;

        if (!allMyChats || allMyChats.length === 0) return;

        const formattedChats = allMyChats.map((chat) => {
            let name = chat.chatName || "Unknown User";

            if (chat.chatType === "PRIVATE") {
                // Ensure exactly 2 members exist
                const members = Array.isArray(chat.members)
                    ? chat.members.slice(0, 2)
                    : [];

                // Find the member that is NOT the current user
                const otherUser =
                    members.find((m) => m !== currentUserName) ||
                    chat.userName2 ||
                    "Unknown User";

                name = otherUser;
            }

            return {
                chatId: chat.chatId,
                name,
                lastMessage: chat.lastMessage || "No messages yet",
                time: formatChatTime(chat.time),
                profileUri: chat.profileUrl || "https://i.pravatar.cc/150?img=1",
                lastMessageStatus: chat.lastMessageStatus || "unread",
                isPinned: chat.isPinned || false,
                type:
                    chat.chatType === "GROUP"
                        ? "group"
                        : chat.chatType === "TEAM"
                        ? "team"
                        : "private",
                members:
                    chat.chatType === "PRIVATE" && Array.isArray(chat.members)
                        ? chat.members.slice(0, 2)
                        : chat.members || [],
            };
        });

        setChats(formattedChats);
        //console.log("formattedChats:", JSON.stringify(formattedChats, null, 4));
    }, [allMyChats, user]);


    useEffect(() => {
        if (selectedChat && selectedChat.chatId) {
            const newSub = subscribeToChat(selectedChat.chatId, (incomingMessage) => {
                const msgData = incomingMessage.data;
                if (!msgData) return;
                const dateObj = new Date(msgData.timestamp || Date.now());
                const formattedMessage = {
                    id: initialMessages.length + 1,
                    text: msgData.content || "",
                    time: dateObj.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    }),
                    date: dateObj.toISOString().split("T")[0],
                    delivered: msgData.messageSent || false,
                    seen: msgData.messageRead || false,
                    sender: msgData.senderName === "clockincare_demo" ? "me" : "other",
                };
                setInitialMessages((prev) => [...prev, formattedMessage]);
            });
            setSubscription(newSub);
        }
        return () => subscription && unsubscribe(subscription);
    }, [selectedChat]);

    const toggleUser = (id) => {
        if (chatType === "normal") {
            setSelectedUsers((prev) => (prev.includes(id) ? [] : [id]));
        } else {
            setSelectedUsers((prev) =>
                prev.includes(id)
                    ? prev.filter((uid) => uid !== id)
                    : [...prev, id]
            );
        }
    };

    const handleCreateChat = async () => {
        setLoading(true);
        try {
            if (chatType === "normal" && selectedUsers.length !== 1)
                return alert("Select exactly one user for private chat.");
            if (chatType !== "normal" && selectedUsers.length === 0)
                return alert("Select at least one participant.");

            const apiChatType = chatType === "normal" ? "PRIVATE" : chatType.toUpperCase();

            const finalChatName =
                chatType === "team"
                    ? chatNameInput.startsWith("Team -")
                        ? chatNameInput
                        : `Team - ${chatNameInput}`
                    : chatNameInput;

            const chatName =
                chatType === "normal"
                    ? allUsers.find((u) => u.id === selectedUsers[0])?.name || "New Chat"
                    : finalChatName || `New ${chatType === "group" ? "Group" : "Team"}`;

            const membersUserNames = selectedUsers.map((id) => {
                const user = allUsers.find((u) => u.id === id);
                return user?.username || user?.email || user?.name;
            });

            const body = {
                chatType: apiChatType,
                chatName,
                membersUserNames,
                chatPurpose: "",
                isPinned: false,
                comChatAttachments: [],
            };

            const token = localStorage.getItem("token");
            const response = await axios.post(
                "https://api.clockincare.com/chat/newchat",
                body,
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = response.data;
            const newChat = {
                chatId: data.id || Date.now(),
                name: chatName,
                type: chatType,
                members: selectedUsers,
                profileUri: "https://i.pravatar.cc/154?img=67",
                lastMessage: "New conversation created",
                time: "Just now",
                unreadCount: 0,
            };

            setChats((prev) => [newChat, ...prev]);
            setSelectedUsers([]);
            setChatNameInput("");
            setShowCreatePopup(false);

            if (chatType === "normal") {
                await startConversation({ ...newChat, type: "private" });
            } else {
                await startConversation(newChat);
            }
        } catch (error) {
            console.error("Error creating chat:", error);
        } finally{
            setLoading(false);
        }
    };

    const tabs = [
        { name: "Messages", icon: <MessageSquare className="w-4 h-4" /> },
        { name: "Groups", icon: <Users className="w-4 h-4" /> },
        { name: "Teams", icon: <Building2 className="w-4 h-4" /> },
    ];

    const unreadCounts = useMemo(() => {
        const counts = { Messages: 0, Groups: 0, Teams: 0 };
        chats.forEach((c) => {
            if (c.unreadCount > 0) {
                if (c.type === "private") counts.Messages += c.unreadCount;
                if (c.type === "group") counts.Groups += c.unreadCount;
                if (c.type === "team") counts.Teams += c.unreadCount;
            }
        });
        return counts;
    }, [chats]);

    const filteredChatsOrUsers = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        const base = chats.filter((c) => {
            if (activeTab === "Messages") return c.type === "private";
            if (activeTab === "Groups") return c.type === "group";
            if (activeTab === "Teams") return c.type === "team";
            return true;
        });
        if (!q) return base;
        return base.filter(
            (c) =>
                c.name.toLowerCase().includes(q) ||
                c.lastMessage.toLowerCase().includes(q)
        );
    }, [searchQuery, chats, activeTab]);

    const filteredUsersForCreate = useMemo(() => {
        const q = createSearchQuery.trim().toLowerCase();
        return allUsers.filter(
            (u) =>
                u.name.toLowerCase().includes(q) ||
                (u.email && u.email.toLowerCase().includes(q))
        );
    }, [createSearchQuery]);

    const startConversation = (chat) => {
        try {
            setSelectedChat(chat);
            setShowConversation(true);
        } catch (error) {
            setSelectedChat(chat);
            setShowConversation(true);
        }
    };

    useEffect(() => {
        setSearchVisible(showCreatePopup);
    }, [showCreatePopup]);

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 flex justify-end items-start mt-10 mr-0 z-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="relative bg-white shadow-xl border-r-4 border-l border-l-gray-300  w-[520px] h-[95vh] overflow-hidden ">
                        <div className="absolute top-0 z-51 left-0 w-full h-[6px] animate-[gradientMove_3s_linear_infinite]"
                            style={{background: "linear-gradient(90deg, #3b82f6, #9333ea, #ec4899, #3b82f6)",
                            backgroundSize: "200% 100%",}}>
                        </div>
                        {/* Header */}
                        {!showConversation && (
                            <div className="p-4 border-b border-gray-200 bg-white sticky top-0 z-10">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex gap-4">
                                        {tabs.map((tab) => (
                                            <motion.div
                                                key={tab.name}
                                                whileHover={{ scale: 1.05 }}
                                                onClick={() => setActiveTab(tab.name)}
                                                className={`relative flex items-center gap-2 px-3 py-1.5 rounded-md border cursor-pointer transition-all ${
                                                    activeTab === tab.name
                                                        ? "bg-blue-50 border-blue-500 text-blue-600"
                                                        : "border-gray-200 text-gray-600 hover:text-blue-600"
                                                }`}>
                                                {tab.icon}
                                                <span className="text-sm font-medium">{tab.name}</span>
                                                {unreadCounts[tab.name] > 0 && (
                                                    <motion.span
                                                        animate={{
                                                            scale: [1, 1.5, 1],
                                                        }}
                                                        transition={{
                                                            duration: 0.8,
                                                            repeat: Infinity,
                                                        }}
                                                        className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"/>
                                                )}
                                            </motion.div>
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => setSearchVisible((v) => !v)}
                                            className="text-gray-500 hover:text-blue-600">
                                            <Search className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={onClose}
                                            className="text-white font-bold flex flex-row items-center gap-1 py-1 px-2 rounded-sm bg-red-700 ">
                                            <X className="w-3 h-3" />
                                            <span className="text-[12px]">Close</span>

                                        </button>
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {searchVisible && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="overflow-hidden">
                                            <input
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                placeholder={`Search chats...`}
                                                className="w-[98%] mt-2 px-4 py-2 m-1 rounded-full border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-300 text-sm"/>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )}

                        {/* Body */}
                        <div className="flex bg-gray-50/30 relative">
                            <AnimatePresence mode="wait">
                                {!showConversation && (
                                    <motion.div
                                        key={activeTab}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.25 }}
                                        className="w-full max-h-[80vh] overflow-y-auto">
                                        <div className="sticky top-0 mb-2 bg-gray-50 z-10 px-4 py-2 border-b border-gray-200 flex justify-between items-center">
                                            <h3 className="text-sm font-semibold text-gray-700">{activeTab}</h3>
                                            <button
                                                onClick={() => setShowCreatePopup(true)}
                                                className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-sm text-sm hover:bg-blue-700 transition">
                                                <Plus className="w-4 h-4" />{activeTab === 'Messages' ? 'New Conversation': activeTab === 'Groups' ? 'Create a Group':'Create a Team'}
                                            </button>
                                        </div>

                                        {filteredChatsOrUsers.length === 0 ? (
                                            <div className="p-6 text-center text-gray-500">
                                                No chats available
                                            </div>
                                        ) : (
                                            filteredChatsOrUsers.map((c, idx) => (
                                                <motion.div
                                                    key={idx}
                                                    onClick={() => startConversation(c)}
                                                    className="flex  mx-2  items-center gap-3 p-4 mb-2 bg-white border border-gray-300 shadow-sm cursor-pointer hover:bg-slate-300">
                                                    <img
                                                        src={c.profileUri}
                                                        alt={c.name}
                                                        className="w-12 h-12 rounded-full object-cover shadow-sm"/>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex justify-between items-center">
                                                            <span className="font-semibold text-gray-800 truncate">
                                                                {c.name}
                                                            </span>
                                                            <span className="text-xs text-gray-400">{c.time}</span>
                                                        </div>
                                                        <p className="text-sm text-gray-500 truncate">
                                                            {c.lastMessage}
                                                        </p>
                                                    </div>
                                                </motion.div>
                                            ))
                                        )}
                                    </motion.div>
                                )}

                                {showConversation && selectedChat && (
                                    <>
                                        {selectedChat.type === "private" ? (
                                            <PrivateChart
                                                selectedChat={selectedChat}
                                                onClose={onClose}
                                                setShowConversation={setShowConversation}
                                                user={user}
                                            />
                                        ) : (
                                            <GroupChart
                                                setShowConversation={setShowConversation}
                                                onClose={onClose}
                                                selectedChat={selectedChat}
                                            />
                                        )}
                                    </>
                                )}
                            </AnimatePresence>

                            {/* Create Chat Modal */}
                            <AnimatePresence>
                                {showCreatePopup && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.25 }}
                                        className="absolute -top-20 z-10 border border-gray-300 inset-4 bg-white flex flex-col p-6 rounded-lg shadow-2xl">

                                        <div className="flex justify-between items-center mb-5">
                                            <h3 className="text-lg font-semibold text-gray-700">
                                                {chatType === "normal"
                                                    ? "Start Private Chat"
                                                    : chatType === "group"
                                                    ? "Create Group"
                                                    : "Create Team"}
                                            </h3>
                                            <button
                                                onClick={() => {
                                                    setShowCreatePopup(false);
                                                    setCreateSearchQuery("");
                                                    setSelectedUsers([]);
                                                }}
                                                className="text-white flex flex-row items-center gap-1 py-1 px-2 rounded-sm bg-red-700 ">
                                                <X className="w-3 h-3" />
                                                <span className="text-[12px] font-bold">Close</span>
                                            </button>
                                        </div>

                                        {(chatType === "group" || chatType === "team") && (
                                            <div className="mb-4">
                                                <label className="block text-sm font-medium text-gray-600 mb-1">
                                                    {chatType === "team" ? "Team Name" : "Group Name"}
                                                </label>
                                                <input
                                                    value={chatNameInput}
                                                    onChange={(e) => setChatNameInput(e.target.value)}
                                                    placeholder={`Enter ${chatType === "team" ? "team" : "group"} name`}
                                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none"
                                                />
                                            </div>
                                        )}

                                        {/* Selected Users Counter & View Button */}
                                        {(chatType === "group" || chatType === "team") && (
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-sm font-medium text-gray-700">
                                                    Selected Users: {selectedUsers.length}
                                                </span>
                                                {selectedUsers.length > 0 && (
                                                    <button
                                                        onClick={() => setViewUsersPopup(true)}
                                                        className="px-2 py-1 text-xs bg-gray-300 rounded-md hover:bg-gray-300">
                                                        View Selected Users
                                                    </button>
                                                )}
                                            </div>
                                        )}

                                        <div className="flex-1 overflow-y-auto border border-gray-100 rounded-md p-2 bg-gray-50">
                                            <input
                                                value={createSearchQuery}
                                                onChange={(e) => setCreateSearchQuery(e.target.value)}
                                                placeholder="Search users..."
                                                className="w-full mb-2 px-3 py-2 rounded-full border border-gray-300 shadow-sm outline-none text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"/>
                                            {filteredUsersForCreate.map((user) => {
                                                const selected = selectedUsers.includes(user.id);
                                                return (
                                                    <div
                                                        key={user.id}
                                                        onClick={() => toggleUser(user.id)}
                                                        className={`flex items-center gap-3 p-3 rounded-md cursor-pointer mb-1 transition ${ selected ? "bg-blue-200 border border-blue-300" : "bg-white hover:bg-gray-100 border border-transparent" }`}>
                                                        <img
                                                            src={user.avatar || "https://i.pravatar.cc/40"}
                                                            alt={user.name}
                                                            className="w-8 h-8 rounded-full object-cover shadow-sm"
                                                        />
                                                        <div className="flex flex-col">
                                                            <span className="text-sm font-medium text-gray-800">
                                                                {user.name}
                                                            </span>
                                                            <span className="text-xs text-gray-500">
                                                                {user.email || "No email"}
                                                            </span>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        <button
                                            onClick={handleCreateChat}
                                            className="mt-4 w-full bg-blue-600 text-white py-2 rounded-sm hover:bg-blue-700 transition text-sm font-medium">
                                            {loading ? <CircularProgress sx={{ color: '#ffffff' }} size={18}/> : chatType === "normal" ? "Start Chat" : chatType === "group" ? "Create Group" : "Create Team"}
                                        </button>

                                        {/* View Users Modal */}
                                        <AnimatePresence>
                                            {viewUsersPopup && (
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.95 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.95 }}
                                                    transition={{ duration: 0.25 }}
                                                    className="absolute inset-0 z-20 bg-white border border-gray-200 rounded-lg p-4 shadow-2xl flex flex-col">
                                                    <div className="flex justify-between items-center mb-4">
                                                        <h4 className="text-md font-semibold">Selected Users</h4>
                                                        <button
                                                            onClick={() => setViewUsersPopup(false)}
                                                            className="text-gray-400 hover:text-gray-600">
                                                            <X className="w-5 h-5"/>
                                                        </button>
                                                    </div>
                                                    <div className="flex-1 overflow-y-auto">
                                                        {allUsers
                                                            .filter((u) => selectedUsers.includes(u.id))
                                                            .map((user) => (
                                                                <div key={user.id} className="flex items-center gap-3 p-2 border-b border-gray-100">
                                                                    <img
                                                                        src={user.avatar || "https://i.pravatar.cc/40"}
                                                                        alt={user.name}
                                                                        className="w-8 h-8 rounded-full object-cover"
                                                                    />
                                                                    <div className="flex flex-col">
                                                                        <span className="text-sm font-medium">{user.name}</span>
                                                                        <span className="text-xs text-gray-500">{user.email}</span>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
