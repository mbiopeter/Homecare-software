// PopupMenu.jsx
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    MessageSquare,
    Users,
    Building2,
    User,
    UserCheck,
    Plus,
    EllipsisVertical,
    X,
    Search
} from "lucide-react";
import axios from 'axios';
import { ItemsContext } from '../../api/FetchContextApi';
import { connect, subscribeToChat, unsubscribeFromChat } from '../../api/useWebSocket';
import { SpecificChatsApi } from '../../api/Chat';
import { allUsers, formatChatTime, mapApiMessages } from './ChartComponents';
import GroupChart from './GroupChart';
import PrivateChart from './PrivateChart';
GroupChart
export default function PopupMenu({ isOpen, onClose }) {
    const { allMyChats } = useContext(ItemsContext);

    const [initialMessages, setInitialMessages] = useState([]);
    const [activeTab, setActiveTab] = useState('Private');
    const [showConversation, setShowConversation] = useState(false);
    const [selectedChat, setSelectedChat] = useState(null);
    const [searchVisible, setSearchVisible] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [chats, setChats] = useState([]);
    const [newChart, setNewChart] = useState(false);
    const [chatNameInput, setChatNameInput] = useState('');
    const [conversationType, setConversationType] = useState('private');
    const [chatType, setChatType] = useState('normal');
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [subscription, setSubscription] = useState(null);
    const [messagesMap, setMessagesMap] = useState({});

    useEffect(() => {
        connect(() => console.log("STOMP connected"), (err) => console.error("STOMP connection error:", err));
    }, []);

    useEffect(() => {
        if (!allMyChats || allMyChats.length === 0) return;
        const formattedChats = allMyChats.map((chat) => ({
            chatId: chat.chatId,
            name: chat.chatName || chat.userName2 || "Unknown User",
            lastMessage: chat.lastMessage || "No messages yet",
            time: formatChatTime(chat.time),
            profileUri: chat.profileUrl || "https://i.pravatar.cc/150?img=1",
            lastMessageStatus: chat.lastMessageStatus || "unread",
            isPinned: chat.isPinned || false,
            type: chat.chatType === 'GROUP'
                ? "group"
                : chat.chatType === 'TEAM'
                    ? "team"
                    : "private"
        }));
        setChats(formattedChats);
    }, [allMyChats]);

    useEffect(() => {
        if (selectedChat && selectedChat.chatId) {
            const newSub = subscribeToChat(selectedChat.chatId, (incomingMessage) => {
                const msgData = incomingMessage.data;
                if (!msgData) return;
                const dateObj = new Date(msgData.timestamp || Date.now());
                const formattedMessage = {
                    id: initialMessages.length + 1,
                    text: msgData.content || "",
                    time: dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    date: dateObj.toISOString().split('T')[0],
                    delivered: msgData.messageSent || false,
                    seen: msgData.messageRead || false,
                    sender: msgData.senderName === 'clockincare_demo' ? 'me' : 'other',
                };
                setInitialMessages(prev => [...prev, formattedMessage]);
            });
            setSubscription(newSub);
        }
        return () => subscription && unsubscribeFromChat(subscription);
    }, [selectedChat]);

    const toggleUser = (id) => {
        setSelectedUsers((prev) =>
            prev.includes(id) ? prev.filter((uid) => uid !== id) : [...prev, id]
        );
    };

    const handleCreateChat = async () => {
        try {
            if (!chatType) return alert('Please select a chat type.');
            if (chatType === 'normal' && selectedUsers.length !== 1)
                return alert('Select exactly one user for private chat.');
            if (chatType !== 'normal' && selectedUsers.length === 0)
                return alert('Select at least one participant.');

            const apiChatType = chatType === 'normal' ? 'PRIVATE' : chatType.toUpperCase();
            const chatName =
                chatType === 'normal'
                    ? allUsers.find((u) => u.id === selectedUsers[0])?.name || 'New Chat'
                    : chatNameInput || `New ${chatType === 'group' ? 'Group' : 'Team'}`;

            const membersUserNames = selectedUsers.map((id) => {
                const user = allUsers.find((u) => u.id === id);
                return user?.username || user?.email || user?.name;
            });

            const body = {
                chatType: apiChatType,
                chatName,
                membersUserNames,
                chatPurpose: '',
                isPinned: false,
                comChatAttachments: [],
            };

            const token = localStorage.getItem('token');
            const response = await axios.post('https://api.clockincare.com/chat/newchat', body, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
            });

            const data = response.data;
            const newChat = {
                chatId: data.id || Date.now(),
                name: chatName,
                type: chatType,
                members: selectedUsers,
                profileUri: 'https://i.pravatar.cc/154?img=67',
                lastMessage: 'New conversation created',
                time: 'Just now',
                unreadCount: 0,
            };

            // Update chat list
            setChats((prev) => [newChat, ...prev]);

            // Reset form fields
            setSelectedUsers([]);
            setChatNameInput('');
            setNewChart(false);

            // Automatically start the conversation
            await startConversation(newChat);
        } catch (error) {
            console.error('Error creating chat:', error);
        }
    };


    const tabs = [
        { name: 'Messages', icon: <MessageSquare className="w-4 h-4" /> },
        { name: 'Groups', icon: <Users className="w-4 h-4" /> },
        { name: 'Teams', icon: <Building2 className="w-4 h-4" /> },
    ];

    const filteredChats = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        const base = chats.filter((c) => {
            if (activeTab === 'Messages') return c.type === 'private';
            if (activeTab === 'Groups') return c.type === 'group';
            if (activeTab === 'Teams') return c.type === 'team';
            return true;
        });
        if (!q) return base;
        return base.filter(c =>
            c.name.toLowerCase().includes(q) ||
            c.lastMessage.toLowerCase().includes(q)
        );
    }, [chats, activeTab, searchQuery]);

    const startConversation = async (chat) => {
        try {
            const apiData = await SpecificChatsApi(chat.chatId);

            const formattedMessages = apiData && Array.isArray(apiData)
                ? mapApiMessages(apiData)
                : [];

            setConversationType(chat.type);
            setInitialMessages(formattedMessages);
            setSelectedChat(chat);
            setMessagesMap((prev) => ({ ...prev, [chat.name]: [...formattedMessages] }));
            setShowConversation(true);
        } catch (error) {
            console.error("Error starting conversation:", error);
            setConversationType(chat.type);
            setInitialMessages([]);
            setSelectedChat(chat);
            setShowConversation(true);
        }
    };


    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 flex justify-end items-start mt-10 mr-5 z-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="bg-white shadow-xl border border-gray-200 rounded-md w-[520px] overflow-hidden">
                        
                        {/* Header */}
                        {!showConversation && (
                            <div className="p-4 shadow-sm border-b border-gray-200 bg-white">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex gap-4">
                                        {tabs.map((tab) => (
                                            <motion.div
                                                key={tab.name}
                                                whileHover={{ scale: 1.05 }}
                                                onClick={() => {
                                                    setActiveTab(tab.name);
                                                    setNewChart(false);
                                                }}
                                                className={`flex items-center gap-2 px-3 py-1.5 rounded-sm border border-gray-200 cursor-pointer transition-all ${activeTab === tab.name ? 'bg-blue-50 text-blue-700 shadow-sm' : 'text-gray-500 hover:text-blue-600'}`}>
                                                    {tab.icon}
                                                <span className="text-sm font-medium">{tab.name}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => setSearchVisible((v) => !v)}
                                            className="text-gray-500 hover:text-blue-600">
                                            <Search className="w-5 h-5" />
                                        </button>
{/*                                         <button
                                            onClick={() => setNewChart(true)}
                                            className="text-gray-500 hover:text-blue-700">
                                            <Plus className="w-5 h-5" />
                                        </button> */}
                                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {searchVisible && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="overflow-hidden">
                                            <input
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                placeholder="Search..."
                                                className="w-full mt-2 px-4 py-2 rounded-full border border-gray-300 shadow-sm outline-none text-sm"/>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )}

                        {/* Body */}
                        <div className="flex bg-gray-50/30">
                            <AnimatePresence mode="wait">
                                {!showConversation && !newChart && (
                                    <motion.div
                                        key={activeTab}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.25 }}
                                        className="w-full max-h-[72vh] overflow-y-auto p-2">
                                        {filteredChats.length === 0 ? (
                                            <div className="p-6 text-center text-gray-500">No chats</div>
                                        ) : (
                                            filteredChats.map((c, idx) => (
                                                <motion.div
                                                    key={idx}
                                                    whileHover={{ scale: 1.01 }}
                                                    onClick={() => startConversation(c)}
                                                    className="flex items-center gap-3 p-4 mb-2 bg-white  shadow-sm hover:shadow-md transition cursor-pointer">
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
                                                        <p className="text-sm text-gray-500 truncate">{c.lastMessage}</p>
                                                    </div>
                                                </motion.div>
                                            ))
                                        )}
                                    </motion.div>
                                )}

                                {!showConversation && newChart && (
                                    <motion.div
                                        key="newChat"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.25 }}
                                        className="p-5 bg-white w-full shadow-inner rounded-xl">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-base font-semibold text-gray-600 flex items-center gap-2">
                                                <MessageSquare className="w-4 h-4 text-blue-600" />
                                                Start a New Chat
                                            </h3>
                                        </div>

                                        <div className="flex items-center justify-between mb-4">
                                            <label className="text-sm font-medium text-gray-700">Chat Type</label>
                                            <select
                                                value={chatType}
                                                onChange={(e) => setChatType(e.target.value)}
                                                className="w-1/2 p-2  shadow-sm border border-gray-300 focus:ring-2 focus:ring-blue-200 outline-none">
                                                <option value="normal">Private Chat</option>
                                                <option value="group">Group Chat</option>
                                                <option value="team">Team Chat</option>
                                            </select>
                                        </div>

                                        {(chatType === "group" || chatType === "team") && (
                                            <div className="flex flex-row items-center justify-between mb-4">
                                                <label className="text-sm font-semibold">Chat Name</label>
                                                <input
                                                    type="text"
                                                    placeholder="Enter chat name..."
                                                    className="w-1/2 p-2 border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-200 outline-none"
                                                    value={chatNameInput}
                                                    onChange={(e) => setChatNameInput(e.target.value)}
                                                />
                                            </div>
                                        )}

                                        <div className="shadow-inner rounded-lg mb-4 max-h-60 overflow-y-auto p-3 bg-gray-50">
                                            <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide flex items-center gap-2">
                                                <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                                                Select Participant{chatType !== "normal" ? "s" : ""}
                                            </div>
                                            {allUsers.map((user) => (
                                                <label
                                                    key={user.id}
                                                    className="flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-gray-100 transition cursor-pointer">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-semibold text-xs">
                                                            <User className="w-4 h-4" />
                                                        </div>
                                                        <span className="text-sm text-gray-700">{user.name}</span>
                                                    </div>
                                                    {chatType === "normal" ? (
                                                        <input
                                                            type="radio"
                                                            name="selectedUser"
                                                            checked={selectedUsers.includes(user.id)}
                                                            onChange={() => setSelectedUsers([user.id])}
                                                            className="accent-blue-500 cursor-pointer"
                                                        />
                                                    ) : (
                                                        <input
                                                            type="checkbox"
                                                            checked={selectedUsers.includes(user.id)}
                                                            onChange={() => toggleUser(user.id)}
                                                            className="accent-blue-500 cursor-pointer"
                                                        />
                                                    )}
                                                </label>
                                            ))}
                                        </div>

                                        <button
                                            onClick={handleCreateChat}
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg shadow-md transition flex items-center justify-center gap-2">
                                            {chatType === "group" ? (
                                                <>
                                                    <Users className="w-4 h-4" /> Create Group Chat
                                                </>
                                            ) : chatType === "team" ? (
                                                <>
                                                    <Building2 className="w-4 h-4" /> Create Team Chat
                                                </>
                                            ) : (
                                                <>
                                                    <User className="w-4 h-4" /> Start Private Chat
                                                </>
                                            )}
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {showConversation && selectedChat && !newChart && conversationType === 'private' && (
                                <PrivateChart
                                    selectedChat={selectedChat}
                                    onClose={onClose}
                                    messagesMap={messagesMap}
                                    setMessagesMap={setMessagesMap}
                                    setShowConversation={setShowConversation}
                                    startConversation={startConversation}
                                />
                            )}
                            {showConversation && selectedChat && !newChart && (conversationType === 'group' || conversationType === 'team') && (
                                <GroupChart
                                    setShowConversation={setShowConversation}
                                    onClose={onClose}
                                    selectedChat={selectedChat}
                                />
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
