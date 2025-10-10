// PopupMenu.jsx
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dayjs from 'dayjs';
import CloseIcon from '@mui/icons-material/Close';
import MessageIcon from '@mui/icons-material/Message';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import Diversity1Icon from '@mui/icons-material/Diversity1';
import GroupsIcon from '@mui/icons-material/Groups';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import PushPinIcon from '@mui/icons-material/PushPin';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import SendIcon from '@mui/icons-material/Send';
import AddIcon from '@mui/icons-material/Add';
import axios from 'axios';
import {MessageSquare,Users,Building2,User,UserCheck,PlusCircle} from "lucide-react";
import { ItemsContext } from '../../api/FetchContextApi';
import { connect, sendWebsocketMessage } from '../../api/useWebSocket';
import { SpecificChatsApi } from '../../api/Chat';

const initialChats = [
    {
        name: 'You',
        lastMessage: 'Profile photo updated',
        time: 'Yesterday',
        profileUri: 'https://i.pravatar.cc/150?img=60',
        lastMessageStatus: 'read',
        isPinned: true,
        type: 'all'
    },
    {
        name: 'Sarah Johnson',
        lastMessage: 'Could we reschedule the meeting for tomorrow?',
        time: '11:30 AM',
        profileUri: 'https://i.pravatar.cc/150?img=58',
        lastMessageStatus: 'delivered',
        unreadCount: 0,
        type: 'all'
    },
    {
        name: 'Raul Martinez',
        lastMessage: '👍 Sounds good to me.',
        time: '10:17 AM',
        profileUri: 'https://i.pravatar.cc/150?img=59',
        type: 'all'
    },
    {
        name: 'Daniel Kim',
        lastMessage: 'I’ve reviewed the document, looks solid.',
        time: '09:38 AM',
        profileUri: 'https://i.pravatar.cc/150?img=57',
        type: 'all'
    },
    {
        name: 'Emily Roberts',
        lastMessage: 'Please collect the stamped copies from the registrar.',
        time: '09:15 AM',
        profileUri: 'https://i.pravatar.cc/150?img=56',
        type: 'all'
    },
    {
        name: 'Michael Brown',
        lastMessage: 'Reminder: Project deadline is tomorrow!',
        time: '10:00 AM',
        profileUri: 'https://i.pravatar.cc/150?img=55',
        unreadCount: 3,
        type: 'all'
    },
    {
        name: 'Roberts Family',
        lastMessage: 'Holiday itinerary confirmed and shared.',
        time: 'Yesterday',
        profileUri: 'https://i.pravatar.cc/150?img=54',
        type: 'group'
    },
    {
        name: 'Product Team',
        lastMessage: 'Next sprint planning starts Monday.',
        time: 'Mon',
        profileUri: 'https://i.pravatar.cc/150?img=53',
        isMuted: true,
        type: 'group'
    },
    {
        name: 'Design Team',
        lastMessage: 'UI concepts ready for review.',
        time: 'Tue',
        profileUri: 'https://i.pravatar.cc/150?img=51',
        type: 'team'
    },
    {
        name: 'Engineering Team',
        lastMessage: 'Backend API deployment scheduled.',
        time: 'Fri',
        profileUri: 'https://i.pravatar.cc/150?img=50',
        type: 'team'
    }
];

const initialMessages = [
    {
        id: 1,
        text: 'Hey there! 👋',
        time: '09:15',
        date: '2025-09-24',
        delivered: true,
        seen: true,
        read: true,
        sender: 'other',
    },
    {
        id: 2,
        text: 'Hi! How are you?',
        time: '09:17',
        date: '2025-09-24',
        delivered: true,
        seen: true,
        read: true,
        sender: 'me',
        replyTo: {
            id: 1,
            text: 'Hey there! 👋',
            time: '09:15',
            date: '2025-09-24',
            delivered: true,
            seen: true,
            read: true,
            sender: 'other',
        },
    },
    {
        id: 3,
        text: 'Did you see the latest update?',
        time: '10:05',
        date: '2025-09-25',
        delivered: true,
        seen: true,
        read: true,
        sender: 'other',
    },
    {
        id: 4,
        text: 'Yes, it looks great!',
        time: '10:07',
        date: '2025-09-25',
        delivered: true,
        seen: true,
        read: true,
        sender: 'me',
        replyTo: {
            id: 3,
            text: 'Did you see the latest update?',
            time: '10:05',
            date: '2025-09-25',
            delivered: true,
            seen: true,
            read: true,
            sender: 'other',
        },
    },
    {
        id: 5,
        text: 'Here’s an image for you.',
        time: '14:30',
        date: '2025-09-26',
        delivered: true,
        seen: true,
        read: false,
        sender: 'other',
        attachment: {
            uri: 'https://picsum.photos/300/300',
            type: 'image/jpeg',
            name: 'image.jpg',
        },
    },
    {
        id: 6,
        text: 'Got it, thanks!',
        time: '14:32',
        date: '2025-09-26',
        delivered: true,
        seen: false,
        read: false,
        sender: 'me',
        replyTo: {
            id: 5,
            text: 'Here’s an image for you.',
            time: '14:30',
            date: '2025-09-26',
            delivered: true,
            seen: true,
            read: false,
            sender: 'other',
            attachment: {
                uri: 'https://picsum.photos/300/300',
                type: 'image/jpeg',
                name: 'image.jpg',
            },
        },
    },
    {
        id: 7,
        text: 'Here is the document you requested.',
        time: '16:45',
        date: '2025-09-27',
        delivered: true,
        seen: true,
        read: false,
        sender: 'other',
        attachment: {
            uri: 'file:///path/to/document.pdf',
            type: 'application/pdf',
            name: 'proposal.pdf',
        },
    },
    {
        id: 8,
        text: 'Thank you! I will review it.',
        time: '16:50',
        date: '2025-09-27',
        delivered: true,
        seen: false,
        read: false,
        sender: 'me',
        replyTo: {
            id: 7,
            text: 'Here is the document you requested.',
            time: '16:45',
            date: '2025-09-27',
            delivered: true,
            seen: true,
            read: false,
            sender: 'other',
            attachment: {
                uri: 'file:///path/to/document.pdf',
                type: 'application/pdf',
                name: 'proposal.pdf',
            },
        },
    },
    {
        id: 9,
        text: 'Good morning!',
        time: '08:00',
        date: '2025-09-28',
        delivered: true,
        seen: true,
        read: true,
        sender: 'other',
    },
    {
        id: 10,
        text: 'Morning! How’s everything?',
        time: '08:05',
        date: '2025-09-28',
        delivered: true,
        seen: true,
        read: true,
        sender: 'me',
        replyTo: {
            id: 9,
            text: 'Good morning!',
            time: '08:00',
            date: '2025-09-28',
            delivered: true,
            seen: true,
            read: true,
            sender: 'other',
        },
    },
    {
        id: 11,
        text: 'Let’s catch up later today.',
        time: '11:20',
        date: '2025-09-29',
        delivered: true,
        seen: true,
        read: false,
        sender: 'other',
    },
    {
        id: 12,
        text: 'Sure, sounds good.',
        time: '11:25',
        date: '2025-09-29',
        delivered: true,
        seen: false,
        read: false,
        sender: 'me',
        replyTo: {
            id: 11,
            text: 'Let’s catch up later today.',
            time: '11:20',
            date: '2025-09-29',
            delivered: true,
            seen: true,
            read: false,
            sender: 'other',
        },
    },
    {
        id: 13,
        text: 'Did you finish the report?',
        time: '15:40',
        date: '2025-09-30',
        delivered: true,
        seen: true,
        read: false,
        sender: 'other',
    },
    {
        id: 14,
        text: 'Almost done, sending soon.',
        time: '15:45',
        date: '2025-09-30',
        delivered: true,
        seen: false,
        read: false,
        sender: 'me',
        replyTo: {
            id: 13,
            text: 'Did you finish the report?',
            time: '15:40',
            date: '2025-09-30',
            delivered: true,
            seen: true,
            read: false,
            sender: 'other',
        },
    },
];

const allUsers = [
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
export default function PopupMenu({ isOpen, onClose }) {
    const { allMyChats } = useContext(ItemsContext);

    useEffect(() => {
        connect(() => console.log("STOMP connected"),(err) => console.error("STOMP connection error:", err)
        );
    }, []);

    const [activeTab, setActiveTab] = useState('All');
    const [showConversation, setShowConversation] = useState(false);
    const [selectedChat, setSelectedChat] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [chats, setChats] = useState([]);
    const [newChart, setNewChart] = useState(false);
    const [chatNameInput, setChatNameInput] = useState('');

    const [chatType, setChatType] = useState('normal');
    const [selectedUsers, setSelectedUsers] = useState([]);

    useEffect(() => {
        if (!allMyChats || allMyChats.length === 0) return;
        const formattedChats = allMyChats.map((chat) => ({
            chatId:chat.chatId,
            name: chat.chatName || chat.userName2 || "Unknown User",
            lastMessage: chat.lastMessage || "No messages yet",
            time: chat.time || "",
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



    // per-chat message store
    const [messagesMap, setMessagesMap] = useState({});
    const [inputText, setInputText] = useState('');
    const [pendingAttachment, setPendingAttachment] = useState(null);
    const [viewerAttachment, setViewerAttachment] = useState(null);
    const [replyTo, setReplyTo] = useState(null);
    const fileInputRef = useRef(null);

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

    const startConversation = async(chat) => {
        await SpecificChatsApi(chat.chatId);
        setSelectedChat(chat);
        setMessagesMap(prev => {
            if (prev && prev[chat.name]) return prev;
            return {
                ...prev,
                [chat.name]: [...initialMessages]
            };
        });
        //console.log('specificUserChats:', specificUserChats);
        setShowConversation(true);
        setReplyTo(null);
        setPendingAttachment(null);
        setInputText('');
    };

    const getCurrentMessages = () => {
        if (!selectedChat) return [];
        return messagesMap[selectedChat.name] || [];
    };

    const formatDateLabel = (dateString) => {
        const now = dayjs().startOf('day');
        const msgDate = dayjs(dateString).startOf('day');
        const diffDays = now.diff(msgDate, 'day');

        if (diffDays === 0) return 'TODAY';
        if (diffDays === 1) return 'YESTERDAY';
        if (diffDays < 7) return msgDate.format('dddd').toUpperCase();
        return msgDate.format('D/M/YYYY');
    };

    const groupedMessages = (msgs) => {
        // expects msgs with .date and .time fields (strings)
        const sorted = [...msgs].sort((a, b) => {
            const aUnix = dayjs(`${a.date} ${a.time}`, 'YYYY-MM-DD HH:mm').unix ? dayjs(`${a.date} ${a.time}`).unix() : 0;
            const bUnix = dayjs(`${b.date} ${b.time}`).unix ? dayjs(`${b.date} ${b.time}`).unix() : 0;
            return aUnix - bUnix;
        });

        return sorted.reduce((acc, msg) => {
            const key = formatDateLabel(msg.date);
            if (!acc[key]) acc[key] = [];
            acc[key].push(msg);
            return acc;
        }, {});
    };

    const handleFilePick = (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const url = URL.createObjectURL(f);
        setPendingAttachment({
            uri: url,
            name: f.name,
            type: f.type || null,
            file: f
        });
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    // Helper: Convert File or Blob to Base64
    const fileToBase64 = (file) =>
        new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                // Remove the "data:*/*;base64," prefix
                const base64String = reader.result.split(',')[1];
                resolve(base64String);
            };
            reader.onerror = (error) => reject(error);
    });

    const sendMessage = async () => {
        try {
            if (!selectedChat) return;
            if (!inputText.trim() && !pendingAttachment) return;

            let base64Data = '';
            let fileInfo = {};

            if (pendingAttachment && pendingAttachment.file) {
                const file = pendingAttachment.file;
                base64Data = await fileToBase64(file);

                fileInfo = {
                    fileName: file.name,
                    fileExtension: file.name.split('.').pop() || '',
                    fileData: base64Data,
                    fileUrl: URL.createObjectURL(file),
                    fileType: file.type,
                    fileSizeInBytes: file.size.toString(),
                    tag: ''
                };
            }

            const newMsg = {
                id: Date.now(),
                text: inputText.trim() || undefined,
                time: dayjs().format('HH:mm'),
                date: dayjs().format('YYYY-MM-DD'),
                delivered: true,
                seen: false,
                read: false,
                sender: 'me',
                attachment: pendingAttachment || undefined,
                replyTo: replyTo
                    ? {
                        id: replyTo.id,
                        text: replyTo.text,
                        time: replyTo.time,
                        date: replyTo.date,
                        sender: replyTo.sender,
                        attachment: replyTo.attachment
                    }
                    : undefined
            };

            setMessagesMap((prev) => {
                const chatMsgs = prev[selectedChat.name]
                    ? [...prev[selectedChat.name]]
                    : [];
                chatMsgs.push(newMsg);
                return {
                    ...prev,
                    [selectedChat.name]: chatMsgs
                };
            });


            setInputText('');
            setPendingAttachment(null);
            setReplyTo(null);

            // Prepare message payload for WebSocket
            const messagePayload = {
                chatId: selectedChat.chatId || '',
                replyToMessageId: replyTo?.id || '',
                content: inputText.trim(),
                timestamp: new Date().toISOString(),
                comMessageAttachments: base64Data ? [fileInfo] : []
            };


            sendWebsocketMessage("/app/chat/sendmessage", messagePayload);

        } catch (error) {
            console.error('Error sending message via WebSocket:', error);
        }
    };




    const handleOpenAttachment = (att) => {
        setViewerAttachment(att);
    };

    const handleDownloadAttachment = (att) => {
        if (!att) return;
        if (att.file instanceof File) {
            const link = document.createElement('a');
            link.href = att.uri;
            link.download = att.name || 'file';
            document.body.appendChild(link);
            link.click();
            link.remove();
            return;
        }
        window.open(att.uri, '_blank');
    };

    const handleMessageClick = (msg) => {
        setReplyTo(msg);
        const input = document.getElementById('popup-message-input');
        if (input) input.focus();
    };

    const renderMessageBubble = (msg) => {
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
                                        className='w-full rounded-full border px-4 py-2 outline-none text-sm'
                                    />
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

                            {showConversation && selectedChat && !newChart && (
                                <div className='w-full flex flex-col h-[72vh]'>
                                    {/* Conversation header */}
                                    <div className='flex items-center justify-between px-4 py-3 border-b '>
                                        <div className='flex items-center gap-3'>
                                            <ArrowBackIcon className='cursor-pointer text-black' onClick={() => setShowConversation(false)} />
                                            <div className='flex items-center gap-3'>
                                                <div className='w-10 h-10 rounded-full overflow-hidden'>
                                                    {selectedChat.profileUri ? (
                                                        <img src={selectedChat.profileUri} alt={selectedChat.name} className='w-full h-full object-cover' />
                                                    ) : (
                                                        <div className='w-full h-full flex items-center justify-center text-white font-bold'>
                                                            {selectedChat.name[0]}
                                                        </div>
                                                    )}
                                                </div>
                                                <div>
                                                    <div className='text-sm font-semibold'>{selectedChat.name}</div>
                                                    <div className='text-xs text-gray-500'>online</div>
                                                </div>
                                            </div>
                                        </div>
                                        <CloseIcon className='cursor-pointer text-gray-500' onClick={onClose} />
                                    </div>

                                    {/* Messages area grouped by date */}
                                    <div className='flex-1 p-4 overflow-y-auto '>
                                        {(() => {
                                            const msgs = getCurrentMessages();
                                            const groups = groupedMessages(msgs);
                                            return Object.entries(groups).map(([dateLabel, mlist]) => (
                                                <div key={dateLabel}>
                                                    <div className='flex items-center justify-center my-3'>
                                                        <div className='bg-gray-200 text-xs text-gray-600 px-3 py-1 rounded-full'>{dateLabel}</div>
                                                    </div>
                                                    {mlist.map(renderMessageBubble)}
                                                </div>
                                            ));
                                        })()}
                                    </div>

                                    {/* Reply + Attachment preview */}
                                    {(replyTo || pendingAttachment) && (
                                        <div className='px-4 py-2 border-t '>
                                            {replyTo && (
                                                <div className='flex items-center justify-between mb-2'>
                                                    <div className='flex items-center gap-3'>
                                                        <div className='w-1 h-8 bg-blue-500' />
                                                        <div className='text-sm text-gray-700 truncate'>
                                                            Replying to: {replyTo.text ? (replyTo.text.length > 80 ? replyTo.text.slice(0, 80) + '…' : replyTo.text) : 'attachment'}
                                                        </div>
                                                    </div>
                                                    <div className='cursor-pointer text-gray-400' onClick={() => setReplyTo(null)}>
                                                        <CloseIcon />
                                                    </div>
                                                </div>
                                            )}

                                            {pendingAttachment && (
                                                <div className='flex items-center justify-between'>
                                                    <div className='flex items-center gap-3'>
                                                        {pendingAttachment.type && pendingAttachment.type.startsWith('image') ? (
                                                            <img src={pendingAttachment.uri} alt={pendingAttachment.name} className='w-12 h-12 object-cover rounded-md' />
                                                        ) : (
                                                            <InsertDriveFileIcon />
                                                        )}
                                                        <div className='text-sm text-gray-700'>{pendingAttachment.name}</div>
                                                    </div>
                                                    <div className='cursor-pointer text-gray-400' onClick={() => setPendingAttachment(null)}>
                                                        <CloseIcon />
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* Input bar */}
                                    <div className='px-4 py-3 border-t border-gray-200 flex items-center gap-3'>
                                        <input
                                            ref={fileInputRef}
                                            type='file'
                                            style={{ display: 'none', border:'black' } }
                                            onChange={handleFilePick}/>
                                        <button
                                            className='text-gray-500 hover:text-gray-700'
                                            onClick={() => fileInputRef.current && fileInputRef.current.click()}>
                                            <InsertDriveFileIcon />
                                        </button>
                                        <input
                                            id='popup-message-input'
                                            type='text'
                                            className='flex-1 px-3 py-2 rounded-full border border-gray-200 outline-none text-sm'
                                            placeholder='Type a message...'
                                            value={inputText}
                                            onChange={(e) => setInputText(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                                        />
                                        <button
                                            className={`p-2 rounded-full ${inputText.trim() || pendingAttachment ? 'bg-blue-600 text-white' : 'bg-gray-300 text-white'}`}
                                            onClick={sendMessage}
                                        >
                                            <SendIcon fontSize='small' />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Viewer modal */}
                        <AnimatePresence>
                            {viewerAttachment && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.12 }}
                                    className='fixed inset-0 z-60 flex items-center justify-center bg-black/70'
                                    onClick={() => setViewerAttachment(null)}
                                >
                                    <div onClick={(e) => e.stopPropagation()} className='max-w-[90%] max-h-[90%]'>
                                        {viewerAttachment.type && viewerAttachment.type.startsWith('image') ? (
                                            <img src={viewerAttachment.uri} alt={viewerAttachment.name} className='max-w-full max-h-[80vh] rounded-md' />
                                        ) : (
                                            <div className='bg-white p-6 rounded-md flex flex-col gap-4 items-center'>
                                                <InsertDriveFileIcon style={{ fontSize: 72 }} />
                                                <div className='text-lg font-semibold'>{viewerAttachment.name}</div>
                                                <div className='text-sm text-gray-500'>{viewerAttachment.type || 'Unknown'}</div>
                                                <div className='flex gap-2 mt-3'>
                                                    <button className='px-4 py-2 bg-blue-600 text-white rounded' onClick={() => handleDownloadAttachment(viewerAttachment)}>Download</button>
                                                    <button className='px-4 py-2 border rounded' onClick={() => setViewerAttachment(null)}>Close</button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
