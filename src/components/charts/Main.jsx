// PopupMenu.jsx
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CloseIcon from '@mui/icons-material/Close';
import MessageIcon from '@mui/icons-material/Message';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import Diversity1Icon from '@mui/icons-material/Diversity1';
import GroupsIcon from '@mui/icons-material/Groups';
import PushPinIcon from '@mui/icons-material/PushPin';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import AddIcon from '@mui/icons-material/Add';
import axios from 'axios';
import {MessageSquare,Users,Building2,User,UserCheck} from "lucide-react";
import { ItemsContext } from '../../api/FetchContextApi';
import { connect,subscribeToChat, unsubscribeFromChat } from '../../api/useWebSocket';
import { SpecificChatsApi } from '../../api/Chat';
import { allUsers, formatChatTime, mapApiMessages } from './ChartComponents';
import GroupChart from './groupChart';
import PrivateChart from './PrivateChart';


export default function PopupMenu({ isOpen, onClose }) {
    const { allMyChats } = useContext(ItemsContext);

    useEffect(() => {
        connect(() => console.log("STOMP connected"),(err) => console.error("STOMP connection error:", err));
    }, []);

    const [initialMessages, setInitialMessages] = useState([]);
    const [activeTab, setActiveTab] = useState('All');
    const [showConversation, setShowConversation] = useState(false);
    const [selectedChat, setSelectedChat] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [chats, setChats] = useState([]);
    const [newChart, setNewChart] = useState(false);
    const [chatNameInput, setChatNameInput] = useState('');
    const [conversationType, setConversationType] = useState('all');

    const [chatType, setChatType] = useState('normal');
    const [selectedUsers, setSelectedUsers] = useState([]);

    const [subscription, setSubscription] = useState(null);

    const [messagesMap, setMessagesMap] = useState({});

    //* Subscribe to selected chat
    useEffect(() => {
        if (selectedChat && selectedChat.chatId) {
            const newSub = subscribeToChat(selectedChat.chatId, (incomingMessage) => {

                const msgData = incomingMessage.data; 

                if (!msgData) return;

                let formattedTime = "";
                let formattedDate = "";

                if (msgData.timestamp) {
                    const dateObj = new Date(msgData.timestamp);

                    if (!isNaN(dateObj.getTime())) {
                        const hours = String(dateObj.getHours()).padStart(2, '0');
                        const minutes = String(dateObj.getMinutes()).padStart(2, '0');
                        formattedTime = `${hours}:${minutes}`;
                        formattedDate = dateObj.toISOString().split('T')[0];
                    } else {
                        console.warn("Invalid timestamp:", msgData.timestamp);
                    }
                }

                const formattedMessage = {
                    id: initialMessages.length + 1,
                    text: msgData.content || "",
                    time: formattedTime,
                    date: formattedDate,
                    delivered: msgData.messageSent || false,
                    seen: msgData.messageRead || false,
                    read: msgData.messageRead || false,
                    sender: msgData.senderName === 'clockincare_demo' ? 'me' : 'other',
                };

                setInitialMessages(prev => [...prev, formattedMessage]);
            });
            setSubscription(newSub);
        }
        return () => {
            if (subscription) {
                unsubscribeFromChat(subscription);
            }
        };
    }, [selectedChat]);


    useEffect(() => {
        if (!allMyChats || allMyChats.length === 0) return;
        const formattedChats = allMyChats.map((chat) => ({
            chatId:chat.chatId,
            name: chat.chatName || chat.userName2 || "Unknown User",
            lastMessage: chat.lastMessage || "No messages yet",
            time: formatChatTime(chat.time),
            profileUri: chat.profileUrl || "https://i.pravatar.cc/150?img=1",
            lastMessageStatus: chat.lastMessageStatus || "unread",
            isPinned: chat.isPinned || false,
            type: chat.chatType === 'GROUP' ? "group" : chat.chatType === 'TEAM' ? "team" : "all"
        }));

        setChats(formattedChats);
    }, [allMyChats]);


    const toggleUser = (id) => {
        setSelectedUsers((prev) =>
            prev.includes(id) ? prev.filter((uid) => uid !== id) : [...prev, id]
        );
    };

    // Handle chat creation
    const handleCreateChat = async () => {
        try {
            if (!chatType) {
                alert('Please select a chat type.');
                return;
            }

            if (chatType === 'normal') {
                if (selectedUsers.length !== 1) {
                    alert('Please select exactly one user for a private chat.');
                    return;
                }
            } else {
                if (selectedUsers.length === 0) {
                    alert('Please select at least one participant.');
                    return;
                }
            }

            const apiChatType = chatType === 'normal' ? 'PRIVATE' : chatType.toUpperCase(); 

            const chatName =
                chatType === 'normal'
                    ? allUsers.find((u) => u.id === selectedUsers[0])?.name || 'New Chat': chatType === 'group' ? chatNameInput || 'New Group' :chatNameInput || 'New Team';
            const membersUserNames = selectedUsers.map((id) => {
                const user = allUsers.find((u) => u.id === id);
                return user?.username || user?.email || user?.name;
            });

            const body = {
                chatType: apiChatType,
                chatName: chatName,
                membersUserNames,
                chatPurpose: '',
                isPinned: false,
                comChatAttachments: [],
            };

            console.log('chat creation payload:', JSON.stringify(body, null, 4));
            const token = localStorage.getItem('token');
            const response = await axios.post('https://api.clockincare.com/chat/newchat',body, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
            });

            if (!response) {
                console.error('Chat creation failed:', response);
                return;
            }

            console.log('Chat created successfully:', response.data);
            const data = response.data;
            const newChat = {
                id: data.id || Date.now(),
                name: chatName,
                type: chatType,
                members: selectedUsers,
                profileUri: 'https://i.pravatar.cc/154?img=67',
                lastMessage: 'New conversation created',
                time: 'Just now',
                unreadCount: 0,
            };

            setChats((prev) => [newChat, ...prev]);
            setSelectedUsers([]);
            setChatNameInput('');
            alert(`${chatType === 'group' ? 'Group' : chatType === 'team' ? 'Team' : 'Private chat'} created successfully!`);
        } catch (error) {
            console.error('Error creating chat:', error);
            alert('An unexpected error occurred while creating the chat.');
        }
    };

    const tabs = useMemo(() => [
        { name: 'All', icon: <MessageIcon className='text-blue-800' /> },
        { name: 'Unread', icon: <SmartToyIcon className='text-gray-500' /> },
        { name: 'Groups', icon: <Diversity1Icon className='text-gray-500' /> },
        { name: 'Teams', icon: <GroupsIcon className='text-gray-500' /> }
    ], []);

    const filteredChats = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        const base = chats.filter(c => {
            if (activeTab === 'All') return true;
            if (activeTab === 'Unread') return !!(c.unreadCount && c.unreadCount > 0);
            if (activeTab === 'Groups') return c.type === 'group';
            if (activeTab === 'Teams') return c.type === 'team';
            return true;
        });
        if (!q) return base;
        return base.filter(c => c.name.toLowerCase().includes(q) || c.lastMessage.toLowerCase().includes(q));
    }, [chats, activeTab, searchQuery]);


    const startConversation = async (chat) => {
        const apiData = await SpecificChatsApi(chat.chatId);
        const formattedMessages = mapApiMessages(apiData);

        setConversationType(chat.type);

        setInitialMessages(formattedMessages);

        setSelectedChat(chat);
        setMessagesMap((prev) => {
            if (prev && prev[chat.name]) return prev;
            return {
                ...prev,
                [chat.name]: [...formattedMessages],
            };
        });

        setShowConversation(true);
    };
    return (
        <AnimatePresence>
            {isOpen && (
                <div className='fixed inset-0 flex justify-end items-start mt-10 mr-5 z-50'>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.18 }}
                        className='bg-white shadow-2xl border w-[520px] overflow-hidden'>
                        {/* Header (tabs + search) - only in chat list */}
                        {!showConversation && (
                            <div className='px-4 py-3 border-b border-gray-200'>
                                <div className='flex justify-between'>
                                    <div className='flex justify-center w-full gap-4'>
                                        {tabs.map(tab => (
                                            <div
                                                key={tab.name}
                                                className={`flex flex-col items-center cursor-pointer px-2 py-1 rounded-full ${activeTab === tab.name ? 'bg-blue-50 text-blue-700' : 'text-gray-500'}`}
                                                onClick={() => {
                                                    setNewChart(false);
                                                    setActiveTab(tab.name)
                                                }}>
                                                {tab.icon}
                                                <span className='text-xs font-medium mt-1'>{tab.name}</span>
                                            </div>
                                        ))}
                                        <div
                                            onClick={() => setNewChart(true)}
                                            className={`flex flex-col items-center cursor-pointer px-2 py-1 rounded-full`} >
                                            <AddIcon className='text-gray-500' />
                                            <span className='text-xs font-medium mt-1 text-gray-600'>New Chart</span>
                                        </div>                                        
                                    </div>
                                    <CloseIcon className='text-gray-500 cursor-pointer' onClick={onClose} />
                                </div>
                                <div className='mt-3'>
                                    <input
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder='Search...'
                                        className='w-full rounded-full border px-4 py-2 outline-none text-sm'/>
                                </div>
                            </div>
                        )}

                        {/* Body */}
                        
                        <div className='flex'>
                            {!showConversation && !newChart && (
                                <div className='w-full max-h-[72vh] overflow-y-auto'>
                                    {filteredChats.length === 0 ? (
                                        <div className='p-6 text-center text-gray-500'>No chats</div>
                                    ) : (
                                        filteredChats.map((c, idx) => (
                                            <div
                                                key={idx}
                                                className='flex items-center gap-3 p-4 border-b  hover:bg-gray-50 cursor-pointer'
                                                onClick={() => startConversation(c)}>
                                                <div className='w-12 h-12 rounded-full overflow-hidden'>
                                                    {c.profileUri ? (
                                                        <img src={c.profileUri} alt={c.name} className='w-full h-full object-cover' />
                                                    ) : (
                                                        <div className='w-full h-full  flex items-center justify-center text-white font-bold'>
                                                            {c.name[0]}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className='flex-1'>
                                                    <div className='flex items-center justify-between'>
                                                        <div className='flex items-center gap-2'>
                                                            <div className='text-sm font-semibold text-gray-800'>{c.name}</div>
                                                            {c.isPinned && <PushPinIcon className='text-gray-400 text-xs' />}
                                                        </div>
                                                        <div className='text-xs text-gray-400'>{c.time}</div>
                                                    </div>
                                                    <div className='flex items-center justify-between mt-1'>
                                                        <div className='text-[13px] text-gray-500 truncate'>{c.lastMessage}</div>
                                                        <div className='flex items-center gap-2'>
                                                            {c.isMuted && <VolumeOffIcon className='text-gray-400 text-sm' />}
                                                            {c.unreadCount > 0 && (
                                                                <div className='bg-blue-500 text-white text-[11px] px-2 py-0.5 rounded-full'>
                                                                    {c.unreadCount}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}

                            {/*Create Chat Interface */}
                            {!showConversation && newChart && (
                                <div className="p-5 border-b bg-gradient-to-r from-gray-50 to-white shadow-sm w-full">
                                    {/* Header */}
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                                            <MessageSquare className="w-4 h-4 text-blue-600" />
                                            Start a New Chat
                                        </h3>
                                        <span className="text-xs text-gray-400">Quick setup</span>
                                    </div>

                                    {/* Select chat type */}
                                    <div className="flex items-center justify-between mb-4">
                                        <label className="text-sm font-medium text-gray-700">Chat Type</label>
                                        <select
                                            value={chatType}
                                            onChange={(e) => setChatType(e.target.value)}
                                            className="retro-input w-1/2">
                                            <option value="normal">Normal Chat</option>
                                            <option value="group">Group Chat</option>
                                            <option value="team">Team Chat</option>
                                        </select>
                                    </div>

                                    {/* Show user list */}
                                    {(chatType === "group" || chatType === "team" || chatType === "normal") && (
                                        <>
                                            {/* Group/Team Name input */}
                                            {(chatType === "group" || chatType === "team") && (
                                                <div className="flex flex-row items-center justify-between mb-4">
                                                    <label className="text-sm font-semibold">Chat Name</label>
                                                    <input
                                                        type="text"
                                                        placeholder="Enter chat name..."
                                                        className="w-1/2 retro-input py-1"
                                                        value={chatNameInput}
                                                        onChange={(e) => setChatNameInput(e.target.value)}
                                                    />
                                                </div>
                                            )}

                                            {/* Participants */}
                                            <div className="border  shadow-inner mb-4 max-h-70 overflow-y-auto p-3 bg-white">
                                                <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide flex items-center gap-2">
                                                    <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                                                    Select Participant{chatType !== "normal" ? "s" : ""}
                                                </div>

                                                {allUsers.map((user) => (
                                                    <label
                                                        key={user.id}
                                                        className="flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-gray-100 transition-colors cursor-pointer">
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

                                                {allUsers.length === 0 && (
                                                    <p className="text-center text-gray-400 text-sm py-3">
                                                        No users available
                                                    </p>
                                                )}
                                            </div>
                                        </>
                                    )}

                                    {/* Action button */}
                                    <button
                                        onClick={handleCreateChat}
                                        className="w-full retro-btn py-2 back-color flex flex-row gap-2 items-center justify-center text-white">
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
                                </div>
                            )}

                            {showConversation && selectedChat && !newChart && conversationType === 'all' && (
                                <PrivateChart
                                    selectedChat={selectedChat}
                                    onClose={onClose}
                                    messagesMap={messagesMap} 
                                    setMessagesMap={setMessagesMap}
                                    setShowConversation={setShowConversation}
                                    startConversation={startConversation}/>
                            )}
                            {showConversation && selectedChat && !newChart && (conversationType === 'group' || conversationType === 'team') && (
                                <GroupChart
                                    setShowConversation={setShowConversation}
                                    onClose={onClose}
                                    selectedChat={selectedChat}/>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
