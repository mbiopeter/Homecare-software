// PopupMenu.jsx
import React, { useContext, useEffect, useMemo, useState, useRef } from "react";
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
import { formatChatTime, handleFetchUser, mapApiMessages } from "./ChartComponents";
import GroupChart from "./GroupChart";
import PrivateChart from "./PrivateChart";
import CircularProgress from '@mui/material/CircularProgress';

export default function PopupMenu({ isOpen, onClose, user }) {
    const { allMyChats } = useContext(ItemsContext);
    const [loading, setLoading] = useState(false);

    const [initialMessages, setInitialMessages] = useState([]);
    const [activeTab, setActiveTab] = useState("Messages");
    const [showConversation, setShowConversation] = useState(false);
    const [selectedChat, setSelectedChat] = useState(null);
    const [searchVisible, setSearchVisible] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [createSearchQuery, setCreateSearchQuery] = useState(" ");
    const [chats, setChats] = useState([]);
    const [showCreatePopup, setShowCreatePopup] = useState(false);
    const [chatNameInput, setChatNameInput] = useState("");
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [viewUsersPopup, setViewUsersPopup] = useState(false);
    const [subscription, setSubscription] = useState(null);
    const [messagesMap, setMessagesMap] = useState({});
    const [hoveredChatId, setHoveredChatId] = useState(null);
    const [profileModalData, setProfileModalData] = useState(null);
    const [filesModalData, setFilesModalData] = useState(null);
    const [allUsers, setAllUsers] = useState([]);
    const rootRef = useRef();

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

    const fetchusers = async () => {
        try{
            setLoading(true);
            const users = await handleFetchUser();
            setAllUsers(users);
        }catch(error){
            console.log(error);
        } finally{
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchusers();
    },[])
    // format chats from context into a consistent structure
    useEffect(() => {
        
        const currentUserName = user?.userName;

        if (!allMyChats || allMyChats.length === 0) {
            setChats([]);
            return;
        }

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
                unreadCount: chat.unreadCount || 0,
            };
        });

        setChats(formattedChats);
    }, [allMyChats, user]);

    // subscribe to a selected chat's messages (preserve behavior)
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

    // toggle user selection for creating chats (keeps old semantics)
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

    // create chat API call preserved, with loading handling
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
                const found = allUsers.find((u) => u.id === id) || {};
                return found?.username || found?.email || found?.name || id;
            });

            const body = {
                chatType: apiChatType,
                chatName,
                membersUserNames,
                chatPurpose: "",
                isPinned: false,
                comChatAttachments: [],
            };

            console.log('Rq Body', JSON.stringify(body, null, 2))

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
            console.log('Response Data:',JSON.stringify(data, null , 4))
            const newChat = {
                chatId: data.data.chatId || Date.now(),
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
                startConversation({ ...newChat, type: "private" });
            } else {
                startConversation(newChat);
            }
        } catch (error) {
            console.error("Error creating chat:", error);
            alert("There was an error creating the chat. See console for details.");
        } finally {
            setLoading(false);
        }
    };

    // tabs content + icons (kept)
    const tabs = [
        { name: "Messages", icon: <MessageSquare className="w-4 h-4" /> },
        { name: "Groups", icon: <Users className="w-4 h-4" /> },
        { name: "Teams", icon: <Building2 className="w-4 h-4" /> },
    ];

    // unread counts memoized (same logic)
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

    // filtering logic preserved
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

    // create user search filter preserved
    const filteredUsersForCreate = useMemo(() => {
        const q = createSearchQuery.trim().toLowerCase();
        return allUsers.filter(
            (u) =>
                u.name.toLowerCase().includes(q) ||
                (u.email && u.email.toLowerCase().includes(q))
        );
    }, [createSearchQuery]);

    // start conversation function preserved
    const startConversation = (chat) => {
        try {
            setSelectedChat(chat);
            setShowConversation(true);
        } catch (error) {
            setSelectedChat(chat);
            setShowConversation(true);
        }
    };

    // toggle search visible when create popup toggles (preserve)
    useEffect(() => {
        setSearchVisible(showCreatePopup);
    }, [showCreatePopup]);

    // helper: open profile modal with user info (derived from chat item)
    const openProfileModal = (chat) => {
        const matched = allUsers.find((u) => {
            if (!u) return false;
            const userIdentifiers = [u.name, u.username, u.email].filter(Boolean).map(s => String(s).toLowerCase());
            return userIdentifiers.includes(String(chat.name).toLowerCase());
        });

        const modalData = matched || {
            name: chat.name || "Unknown",
            avatar: chat.profileUri || "https://i.pravatar.cc/150",
            username: chat.name?.toLowerCase().replace(/\s+/g, ".") || "unknown",
            email: (matched && matched.email) || `${(chat.name || "user").toLowerCase().replace(/\s+/g, ".")}@example.com`,
            lastSeen: "Unknown",
            location: "Unknown",
            status: chat.unreadCount > 0 ? "Active" : "Away"
        };
        setProfileModalData(modalData);
    };

    const openFilesModal = (chat) => {
        const files = [
            { name: "Logo_Concept_v3.fig", size: "2.1 MB", date: "Oct 30", icon: "fig" },
            { name: "UI_Kit_Guide.pdf", size: "5.6 MB", date: "Oct 28", icon: "pdf" },
            { name: "Design_Assets.zip", size: "17 MB", date: "Oct 25", icon: "zip" },
        ];
        setFilesModalData({
            owner: chat.name,
            files
        });
    };

    useEffect(() => {
        const onDocClick = (e) => {
            if (!rootRef.current) return;
            if (!rootRef.current.contains(e.target)) {
                setHoveredChatId(null);
            }
        };
        document.addEventListener("click", onDocClick);
        return () => document.removeEventListener("click", onDocClick);
    }, []);

    return (
        <AnimatePresence>
            {isOpen && (
                <div ref={rootRef} className="fixed inset-0 flex justify-end items-start mt-10 mr-0 z-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="relative bg-white shadow-xl border-r-4 border-l border-l-gray-300 w-[520px] h-[95vh] overflow-hidden rounded-md">
                        <div
                            className="absolute top-0 z-50 left-0 w-full h-[6px] animate-[gradientMove_3s_linear_infinite]"
                            style={{
                                background: "linear-gradient(90deg, #3b82f6, #9333ea, #ec4899, #3b82f6)",
                                backgroundSize: "200% 100%",
                            }}
                        />

                        {/* Header */}
                        {!showConversation && (
                            <div className="p-4 border-b border-gray-200 bg-white sticky top-0 z-10">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex gap-4">
                                        {tabs.map((tab) => (
                                            <motion.div
                                                key={tab.name}
                                                whileHover={{ scale: 1.02 }}
                                                onClick={() => setActiveTab(tab.name)}
                                                className={`relative flex items-center gap-2 px-3 py-1.5 rounded-md border cursor-pointer transition-all ${
                                                    activeTab === tab.name
                                                        ? "bg-blue-50 border-blue-500 text-blue-600"
                                                        : "border-gray-200 text-gray-600 hover:text-blue-600"
                                                }`}
                                            >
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
                                                        className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"
                                                    />
                                                )}
                                            </motion.div>
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => setSearchVisible((v) => !v)}
                                            className="text-gray-500 hover:text-blue-600"
                                            aria-label="Toggle search"
                                        >
                                            <Search className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={onClose}
                                            className="text-white font-bold flex flex-row items-center gap-1 py-1 px-2 rounded-sm bg-red-700 "
                                        >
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
                                            className="overflow-hidden"
                                        >
                                            <input
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                placeholder={`Search chats...`}
                                                className="w-[98%] mt-2 px-4 py-2 m-1 rounded-full border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-300 text-sm"
                                                aria-label="Search chats"
                                            />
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
                                                <Plus className="w-4 h-4" />
                                                {activeTab === 'Messages' ? 'New Conversation' : activeTab === 'Groups' ? 'Create a Group' : 'Create a Team'}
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
                                                    className="relative group flex mx-2 items-center gap-3 p-4 mb-2 bg-white border border-gray-300 shadow-sm cursor-pointer hover:bg-slate-50 rounded-md">
                                                    {/* Avatar */}
                                                    <div className="relative"
                                                        onMouseEnter={() => setHoveredChatId(c.chatId)}
                                                        onMouseLeave={() => setHoveredChatId((prev) => (prev === c.chatId ? null : prev))}>
                                                        <img
                                                            src={c.profileUri}
                                                            alt={c.name}
                                                            className=" w-12 h-12 rounded-full object-cover shadow-sm"
                                                        />
{/*                                                         {c.unreadCount > 0 && (
                                                            <span className="absolute left-[74px] top-1 z-10 min-w-[280px] max-w-[380px] scale-95 opacity-0 transition group-hover:opacity-100 group-hover:scale-100 origin-top-left bg-white border border-gray-200 rounded-xl p-3 shadow-2xl pointer-events-auto group-hover:pointer-events-auto">
                                                                {c.unreadCount}
                                                            </span>
                                                        )} */}
                                                    </div>

                                                    {/* Primary info */}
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

                                                    {/* Hover Preview Card (appears for each chat on hover) */}
                                                    <div
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                        }}
                                                        className={`cursor-default absolute left-[70px] top-1 z-20 min-w-[280px] max-w-[380px] transform transition-all origin-top-left bg-white border border-gray-200 rounded-md p-3 shadow-2xl ${
                                                            hoveredChatId === c.chatId ? "opacity-100 scale-100 pointer-events-auto": "opacity-0 scale-95"}`}>
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-9 h-9 rounded-full overflow-hidden">
                                                                <img src={c.profileUri} alt={c.name} className="w-full h-full object-cover"/>
                                                            </div>
                                                            <div className="flex flex-col">
                                                                <div className="font-semibold text-gray-800">{c.name}</div>
                                                                <div className="text-xs text-blue-600 font-medium">@{String(c.name).toLowerCase().replace(/\s+/g, ".")}</div>
                                                            </div>
                                                            <div className="ml-auto">
                                                                <span className={`px-2 py-0.5 text-[11px] rounded-full border ${c.unreadCount > 0 ? "bg-emerald-100 border-emerald-300 text-emerald-800" : "bg-gray-50 border-gray-200 text-gray-600"}`}>
                                                                    {c.unreadCount > 0 ? "Online" : "Away"}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        <div className="flex gap-2 flex-wrap mt-3" >
                                                            <button
                                                                onClick={(e) => {openProfileModal(c); e.stopPropagation();}}
                                                                className="flex cursor-pointer items-center gap-1.5 border border-gray-200 bg-gray-50 px-2.5 py-1.5 rounded-lg text-xs hover:bg-gray-100">
                                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4 0-8 2-8 6v1h16v-1c0-4-4-6-8-6Z"/></svg>
                                                                Profile
                                                            </button>

                                                            <button
                                                                onClick={() => openFilesModal(c)}
                                                                className="flex cursor-pointer items-center gap-1.5 border border-gray-200 bg-gray-50 px-2.5 py-1.5 rounded-lg text-xs hover:bg-gray-100">
                                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M4 7a3 3 0 0 1 3-3h5l5 5v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7Z"/></svg>
                                                                Files
                                                            </button>

                                                            <button
                                                                onClick={() => {
                                                                    startConversation(c);
                                                                    setSelectedChat(c);
                                                                }}
                                                                className="flex cursor-pointer items-center gap-1.5 border border-gray-200 bg-blue-600 text-white px-2.5 py-1.5 rounded-lg text-xs hover:bg-blue-700">
                                                                Message
                                                            </button>
                                                        </div>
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
                                        className="absolute -top-20 z-10 border min-h-[80vh] border-gray-300 inset-4 bg-white flex flex-col p-6 rounded-lg shadow-2xl">
                                        <div className="flex justify-between items-center mb-5">
                                            <h3 className="text-lg font-semibold text-gray-700">
                                                {chatType === "normal" ? "Start Private Chat" : chatType === "group" ? "Create Group" : "Create Team"}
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
                                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none"/>
                                            </div>
                                        )}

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
                                                className="w-full mb-2 px-3 py-2 rounded-full border border-gray-300 shadow-sm outline-none text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
                                            />
                                            {filteredUsersForCreate.map((u) => {
                                                const selected = selectedUsers.includes(u.id);
                                                return (
                                                    <div
                                                        key={u.id}
                                                        onClick={() => toggleUser(u.id)}
                                                        className={`flex items-center gap-3 p-3 rounded-md cursor-pointer mb-1 transition ${selected ? "bg-blue-100 border border-blue-200" : "bg-white hover:bg-gray-100 border border-transparent"}`}
                                                    >
                                                        <img
                                                            src={u.avatar || "https://i.pravatar.cc/40"}
                                                            alt={u.name}
                                                            className="w-8 h-8 rounded-full object-cover shadow-sm"
                                                        />
                                                        <div className="flex flex-col">
                                                            <span className="text-sm font-medium text-gray-800">{u.name}</span>
                                                            <span className="text-xs text-gray-500">{u.email || "No email"}</span>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        <button
                                            onClick={handleCreateChat}
                                            className="mt-4 w-full bg-blue-600 text-white py-2 rounded-sm hover:bg-blue-700 transition text-sm font-medium"
                                        >
                                            {loading ? <CircularProgress sx={{ color: '#ffffff' }} size={18} /> : chatType === "normal" ? "Start Chat" : chatType === "group" ? "Create Group" : "Create Team"}
                                        </button>

                                        {/* View Users Modal */}
                                        <AnimatePresence>
                                            {viewUsersPopup && (
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.95 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.95 }}
                                                    transition={{ duration: 0.25 }}
                                                    className="absolute inset-0 z-20 bg-white border border-gray-200 rounded-lg p-4 shadow-2xl flex flex-col"
                                                >
                                                    <div className="flex justify-between items-center mb-4">
                                                        <h4 className="text-md font-semibold">Selected Users</h4>
                                                        <button
                                                            onClick={() => setViewUsersPopup(false)}
                                                            className="text-gray-400 hover:text-gray-600">
                                                            <X className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                    {loading ? (
                                                        <div className='h-[50vh] w-full flex justify-center items-center'>
                                                            <CircularProgress sx={{ color: '#0000FFFF' }} size={40} />
                                                        </div>) :
                                                        (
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
                                                        )}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Profile Modal (React-controlled) */}
                        <AnimatePresence>
                            {profileModalData && (
                                <ProfileModal
                                    data={profileModalData}
                                    selectedChat={selectedChat}
                                    onClose={() => setProfileModalData(null)}
                                    startConversation={startConversation}
                                />
                            )}
                        </AnimatePresence>

                        {/* Files Modal (React-controlled) */}
                        <AnimatePresence>
                            {filesModalData && (
                                <FilesModal
                                    data={filesModalData}
                                    onClose={() => setFilesModalData(null)}
                                />
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}

function ProfileModal({ data,selectedChat, onClose, startConversation }) {
    // data: { name, avatar, username, email, lastSeen, location, status }
    return (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40">
            <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 w-96 shadow-xl relative"
                role="dialog"
                aria-modal="true">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                    aria-label="Close profile">
                    &times;
                </button>

                <div className="text-center">
                    <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-tr from-blue-400 via-blue-500 to-cyan-300 flex items-center justify-center text-white font-bold text-2xl overflow-hidden">
                        {data.avatar ? (
                            <img src={data.avatar} alt={data.name} className="w-full h-full object-cover" />
                        ) : (
                            (data.name || "U").slice(0, 2).toUpperCase()
                        )}
                    </div>

                    <h2 className="mt-3 text-lg font-bold text-gray-800">{data.name}</h2>
                    <p className="text-sm text-blue-600">@{data.username}</p>
                    <p className="mt-1 text-xs text-gray-500">{data.status || "Status unknown"}</p>

                    <div className="mt-4 text-sm space-y-1 text-left">
                        <p><span className="text-gray-400">Email:</span> <span className="text-gray-700">{data.email}</span></p>
                        <p><span className="text-gray-400">Last seen:</span> <span className="text-gray-700">{data.lastSeen || "just now"}</span></p>
                        <p><span className="text-gray-400">Location:</span> <span className="text-gray-700">{data.location || "Unknown"}</span></p>
                    </div>

                    <button
                        onClick={() => {
                            startConversation(selectedChat);
                            onClose();
                        }}
                        className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm">
                        Send Message
                    </button>
                </div>
            </motion.div>
        </div>
    );
}


function FilesModal({ data, onClose }) {
    return (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40">
            <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 w-[420px] shadow-xl relative"
                role="dialog"
                aria-modal="true">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                    aria-label="Close files">
                    &times;
                </button>

                <h2 className="text-lg font-bold mb-4 text-gray-800">Shared Files — {data.owner}</h2>
                <ul className="space-y-3 text-sm">
                    {data.files.map((f, idx) => (
                        <li key={idx} className="flex items-center justify-between border-b border-gray-100 pb-2">
                            <div className="flex items-center gap-2">
                                <FileIcon type={f.icon} />
                                <span className="text-gray-700">{f.name}</span>
                            </div>
                            <span className="text-gray-400 text-xs">{f.size} • {f.date}</span>
                        </li>
                    ))}
                </ul>
            </motion.div>
        </div>
    );
}

function FileIcon({ type }) {
    const t = (type || "").toLowerCase();
    if (t === "pdf") {
        return (
            <svg className="w-5 h-5 text-pink-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden>
                <path d="M12 20h9" />
                <path d="M16.5 3A2.5 2.5 0 0 1 19 5.5V20l-7-4-7 4V5.5A2.5 2.5 0 0 1 7.5 3h9Z" />
            </svg>
        );
    }
    if (t === "fig") {
        return (
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden>
                <path d="M12 20h9" />
                <path d="M16.5 3A2.5 2.5 0 0 1 19 5.5V20l-7-4-7 4V5.5A2.5 2.5 0 0 1 7.5 3h9Z" />
            </svg>
        );
    }
    if (t === "zip") {
        return (
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden>
                <path d="M4 7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7Z" />
            </svg>
        );
    }
    // default icon
    return (
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden>
            <path d="M4 7a3 3 0 0 1 3-3h5l5 5v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7Z" />
        </svg>
    );
}
