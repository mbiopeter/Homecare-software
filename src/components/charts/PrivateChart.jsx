import React, { useEffect, useRef, useState } from 'react';
import ImageIcon from '@mui/icons-material/Image';
import DownloadIcon from '@mui/icons-material/Download';
import { IconButton } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CloseIcon from '@mui/icons-material/Close';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import dayjs from 'dayjs';
import { motion, AnimatePresence } from 'framer-motion';
import { mapApiMessages, MessageStatusIcon } from './ChartComponents';
import { markMessageAsDelivered, markMessageAsRead, sendWebsocketMessage, subscribeToChat } from '../../api/useWebSocket';
import { Smile } from "lucide-react";
import Picker from 'emoji-picker-react';
import { SpecificChatsApi } from '../../api/Chat';
import CircularProgress from '@mui/material/CircularProgress';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const PrivateChart = ({ selectedChat, onClose, setShowConversation,user }) => {
    const [inputText, setInputText] = useState('');
    const [pendingAttachment, setPendingAttachment] = useState(null);
    const [viewerAttachment, setViewerAttachment] = useState(null);
    const [replyTo, setReplyTo] = useState(null);
    const [loading, setLoading] = useState(false);
    const [messagesMap, setMessagesMap] = useState({});
    const [editingMessage, setEditingMessage] = useState(null); 
    const [activeMenu, setActiveMenu] = useState(null); 
    const fileInputRef = useRef(null);
    const emojiPickerRef = useRef(null);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const currentUserName = user.userName;
    const chatRef = useRef(null);

    const scrollToBottom = (ref, smooth = true) => {
        if (!ref || !ref.current) return;

        const el = ref.current;
        el.scrollTo({
            top: el.scrollHeight,
            behavior: smooth ? "smooth" : "auto",
        });
    }

    useEffect(() => {
        scrollToBottom(chatRef);
    }, [messagesMap]);

    const handleFetchConversation = async () => {
        setLoading(true);
        try {
            const apiData = await SpecificChatsApi(selectedChat.chatId);
            const formattedMessages = apiData && Array.isArray(apiData)
                ? mapApiMessages(apiData, currentUserName)
                : [];
            setMessagesMap((prev) => ({
                ...prev,
                [selectedChat.name]: [...formattedMessages],
            }));
            formattedMessages.forEach((msg) => {
                if (msg.sender !== 'me' && !msg.seen) {
                    markMessageAsRead(msg.messageId, selectedChat.chatId);
                }
            });
            console.log('Chats message:', JSON.stringify(apiData, null, 4));
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        handleFetchConversation();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleEmojiClick = (emoji) => {
        setInputText((prev) => prev + emoji.emoji);
        setShowEmojiPicker(false);
    };

    const getCurrentMessages = () => {
        if (!selectedChat) return [];
        return messagesMap[selectedChat.name] || [];
    };

    const groupedMessages = (msgs) => {
        const sorted = [...msgs].sort((a, b) => {
            const aUnix = dayjs(`${a.date} ${a.time}`).unix();
            const bUnix = dayjs(`${b.date} ${b.time}`).unix();
            return aUnix - bUnix;
        });

        return sorted.reduce((acc, msg) => {
            const key = formatDateLabel(msg.date);
            if (!acc[key]) acc[key] = [];
            acc[key].push(msg);
            return acc;
        }, {});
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

    const fileToBase64 = (file) =>
        new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                const base64String = reader.result.split(',')[1];
                resolve(base64String);
            };
            reader.onerror = (error) => reject(error);
    });
    const tempId = Date.now().toString();

    const sendMessage = async () => {
        try {
            if (!selectedChat) return;
            if (!inputText.trim() && !pendingAttachment) return;

            // If editing a message: update locally and stop editing
            if (editingMessage) {
                setMessagesMap((prev) => {
                    const updated = { ...prev };
                    const msgs = updated[selectedChat.name] || [];
                    const idx = msgs.findIndex((m) => m.id === editingMessage.id);
                    if (idx !== -1) {
                        msgs[idx] = { ...msgs[idx], text: inputText.trim(), edited: true };
                    }
                    updated[selectedChat.name] = [...msgs];
                    return updated;
                });
                setEditingMessage(null);
                setInputText('');
                return;
            }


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
                id: tempId,
                tempId,
                text: inputText.trim() || undefined,
                time: dayjs().format('HH:mm'),
                date: dayjs().format('YYYY-MM-DD'),
                delivered: false,
                sent: false,  
                seen: false,
                sender: 'me',
                attachment: pendingAttachment || undefined,
                replyTo: replyTo
                    ? {
                        id: replyTo?.id,
                        text: replyTo.text,
                        time: replyTo.time,
                        date: replyTo.date,
                        sender: replyTo.sender,
                        attachment: replyTo.attachment
                    }
                    : undefined
            };

            setMessagesMap((prev) => {
                const chatMsgs = prev[selectedChat.name] ? [...prev[selectedChat.name]] : [];
                chatMsgs.push(newMsg);
                return { ...prev, [selectedChat.name]: chatMsgs };
            });

            setInputText('');
            setPendingAttachment(null);
            setReplyTo(null);
            //console.log('newMsg:', JSON.stringify(newMsg, null, 4));
            const messagePayload = {
                chatId: selectedChat.chatId || '',
                replyToMessageId: replyTo?.id || '',
                content: inputText.trim(),
                timestamp: new Date().toISOString(),
                comMessageAttachments: base64Data ? [fileInfo] : [],
                tempId
            };

            sendWebsocketMessage("/app/chat/sendmessage", messagePayload);
        
        } catch (error) {
            console.error('Error sending message via WebSocket:', error);
        }
    };

    useEffect(() => {
        if (!selectedChat || !currentUserName) return;

        const subscription = subscribeToChat(selectedChat.chatId, (parsedMessage) => {
            if (parsedMessage?.subject !== "new-message" || !parsedMessage?.data) return;

            const incomingMsg = parsedMessage.data;

            setMessagesMap((prev) => {
                const updated = { ...prev };
                const chatName = selectedChat.name;
                const chatMsgs = updated[chatName] ? [...updated[chatName]] : [];

                // 🔍 STEP 1: Find the message this one replies to (if any)
                let replyToMessage;
                if (incomingMsg.replyToMessageId) {
                    replyToMessage = chatMsgs.find(
                        (m) => m.id === incomingMsg.replyToMessageId
                    );
                }

                // 🕓 STEP 2: Format date/time
                const dateObj = new Date(incomingMsg.timestamp);
                const hours = String(dateObj.getHours()).padStart(2, "0");
                const minutes = String(dateObj.getMinutes()).padStart(2, "0");
                const formattedTime = `${hours}:${minutes}`;
                const formattedDate = dateObj.toISOString().split("T")[0];

                // 🧱 STEP 3: Build message object (includes reply if found)
                const mappedMsg = {
                    id: incomingMsg.messageId || Date.now(),
                    text: incomingMsg.content || "",
                    time: formattedTime,
                    date: formattedDate,
                    sent: incomingMsg.messageSent ?? (incomingMsg.senderName === currentUserName),
                    delivered: incomingMsg.messageDelivered ?? false,
                    read: incomingMsg.messageRead ?? false,
                    sender: incomingMsg.senderName === currentUserName ? "me" : "other",
                    attachment:
                        incomingMsg.comMessageAttachments?.length > 0
                            ? incomingMsg.comMessageAttachments
                            : undefined,
                    replyTo: replyToMessage
                        ? {
                            id: replyToMessage.id,
                            text: replyToMessage.text,
                            time: replyToMessage.time,
                            date: replyToMessage.date,
                            sender: replyToMessage.sender,
                            attachment: replyToMessage.attachment,
                        }
                        : undefined,
                };

                // 🧠 STEP 4: Handle ownership & deduplication
                const isFromMe = incomingMsg.senderName === currentUserName;

                if (isFromMe) {
                    // Handle echoed back messages (sent by me)
                    const idx = chatMsgs.findIndex(
                        (m) => m.sender === "me" && !m.sent && m.text === incomingMsg.content
                    );

                    if (idx !== -1) {
                        chatMsgs[idx] = {
                            ...chatMsgs[idx],
                            id: mappedMsg.id,
                            sent: true,
                            delivered: mappedMsg.delivered,
                            read: mappedMsg.read,
                        };
                        delete chatMsgs[idx].tempId;
                    } else {
                        const alreadyExists = chatMsgs.some(
                            (m) => m.id === mappedMsg.id
                        );
                        if (!alreadyExists) chatMsgs.push(mappedMsg);
                    }
                } else {
                    // Handle incoming message from others
                    const alreadyExists = chatMsgs.some(
                        (m) => m.id === mappedMsg.id
                    );
                    if (!alreadyExists) chatMsgs.push(mappedMsg);

                    // Mark message as read
                    markMessageAsRead(incomingMsg.messageId, selectedChat.chatId);
                }

                updated[chatName] = chatMsgs;
                return updated;
            });
        });

        return () => subscription?.unsubscribe?.();
    }, [selectedChat, currentUserName]);



    useEffect(() => {
        const handleClickOutside = (event) => {
            if (emojiPickerRef.current && emojiPickerRef.current.contains(event.target)) return;
            if (event.target.closest('.message-menu') || event.target.closest('.menu-trigger')) return;
            setShowEmojiPicker(false);
            setActiveMenu(null);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);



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

    const handleEdit = (msg) => {
        setInputText(msg.text || '');
        setEditingMessage(msg);
        setActiveMenu(null);
    };

    const handleDelete = (id) => {
        setEditingMessage(null);
        setReplyTo(null)
        setMessagesMap((prev) => {
            const updated = { ...prev };
            updated[selectedChat.name] = updated[selectedChat.name].filter((m) => m.id !== id);
            return updated;
        });
        setActiveMenu(null);
    };

    const renderMessageBubble = (msg) => {
        const isSent = msg.sender === "me";
        const showMenu = activeMenu === msg.id;

        return (
            <div
                key={msg.id}
                
                className={`flex flex-col ${isSent ? "items-end" : "items-start"} mb-3`}>
                <div
                    className={`relative p-4 rounded-md shadow-sm max-w-[75%] break-words ${isSent ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-800"}`}
                    title="Message options">
                    {/* Down arrow icon INSIDE bubble (left, vertically centered) */}
                    <div className={`absolute ${isSent ? 'left-1':'right-1'} top-1/2 -translate-y-1/2 flex items-center`}>
                        <KeyboardArrowDownIcon
                            fontSize="small"
                            className={`menu-trigger cursor-pointer  ${isSent ? 'text-white/80 hover:text-white':'text-gray-700 hover:text-gray-900'}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                setActiveMenu(showMenu ? null : msg.id);
                            }}/>

                        {/* MENU — now opens to the LEFT */}
                        {showMenu && (
                            <div className={`message-menu absolute ${isSent ? ' right-7' :' left-7'} top-1/2 -translate-y-1/2 bg-white text-gray-700 shadow-md rounded-md border border-gray-300 text-sm z-50`}>
                                {isSent &&<div
                                    className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
                                    onClick={() => handleEdit(msg)}>
                                    Edit
                                </div>}
                                {isSent &&<div
                                    className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
                                    onClick={() => handleDelete(msg.id)}>
                                    Delete
                                </div>}
                                <div
                                    className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
                                    onClick={() => handleMessageClick(msg)}>
                                    Reply
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Message content (with padding to avoid icon overlap) */}
                    <div className={` ${isSent ? 'pl-5':'pr-5'}`}>
                        {/* Reply preview */}
                        {msg.replyTo && (
                            <div
                                className={`border-l-4 pl-2 mb-2 rounded-sm ${isSent ? "border-white/60 bg-blue-400/30": "border-blue-500 bg-gray-200"}`}>
                                <div className="text-[11px] font-semibold">
                                    {msg.replyTo.sender === "me" ? "You" : "Other"}
                                </div>
                                <div className="text-[12px] truncate">
                                    {msg.replyTo.text || (msg.replyTo.attachment ? msg.replyTo.attachment.type?.startsWith("image") ? "Photo" : "Attachment": "")}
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
{/*                         {msg.attachment?.type?.startsWith("image") && (
                            <div
                                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg shadow-sm mb-2"
                                onClick={(e) => e.stopPropagation()}>

                                <div className="flex items-center gap-3">
                                    <ImageIcon sx={{ color: '#3b82f6', fontSize: 32 }} />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium text-gray-800">
                                            {msg.attachment.name || 'Image File'}
                                        </span>
                                        <span className="text-xs text-gray-500">
                                            {msg.attachment.size
                                                ? `${(msg.attachment.size / 1024).toFixed(1)} KB`
                                                : ''}
                                        </span>
                                    </div>
                                </div>

                                <a
                                    href={msg.attachment.uri}
                                    download={msg.attachment.name || true}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <IconButton color="primary">
                                        <DownloadIcon />
                                    </IconButton>
                                </a>
                            </div>
                        )} */}


                        {/* File attachments */}
                        {msg.attachment && !msg.attachment.type?.startsWith("image") && (
                            <div
                                className="flex items-center gap-2 mb-2 cursor-pointer"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleOpenAttachment(msg.attachment);
                                }}>
                                <InsertDriveFileIcon className={isSent ? "text-white" : "text-gray-700"}/>
                                <div className="text-sm truncate">
                                    {msg.attachment.name || "Attachment"}
                                </div>
                            </div>
                        )}

                        {/* Text */}
                        {msg.text && (
                            <div className="text-[14px] leading-snug">{msg.text}</div>
                        )}
                    </div>
                </div>

                {/* Time + status below bubble */}
                <div className="flex items-center gap-1 mt-1 text-[11px] text-gray-700">
                    <span>{msg.time}</span>
                    {msg.sender === "me" && <MessageStatusIcon message={msg} />}
                </div>
            </div>
        );
    };



    return (
        <div  className='w-full flex flex-col h-[95vh]'>
            {/* Conversation header */}
            <div className='flex items-center justify-between px-4 py-3 border-b border-gray-200 shadow'>
                <div className='flex items-center gap-3'>
                    <button
                        className="bg-blue-700 flex flex-row items-center gap-1 cursor-pointer rounded-sm py-1 px-2"
                        onClick={() => setShowConversation(false)}>
                        <ArrowBackIcon className='text-sm text-white' style={{ fontSize: '16px' }} />
                        <span className="text-[12px] text-white font-bold">Back</span>
                    </button>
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
                <button
                    className="bg-red-700 flex flex-row items-center gap-1 cursor-pointer rounded-sm px-2 py-1"
                    onClick={onClose}>
                    <CloseIcon className='text-white' style={{ fontSize: '16px' }} />
                    <span className="text-[12px] text-white font-bold">Close</span>
                </button>
            </div>

            {/* Messages area */}
            {loading ? (
                <div className='h-[90vh] w-full flex justify-center items-center'>
                    <CircularProgress sx={{ color: '#000080' }} size={40} />
                </div>
            ) : (
                <div ref={chatRef} className='flex-1 p-4 overflow-y-auto'>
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
            )}

            {/* Reply + Attachment preview */}
            {(replyTo || pendingAttachment) && !editingMessage && (
                <div className='px-4 py-2 border-t'>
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
            {editingMessage && (
                <div className="flex items-center justify-between bg-yellow-50 px-4 py-1 border-t border-b border-yellow-200 text-sm text-gray-700">
                    <span>Editing message</span>
                    <button
                        className="text-blue-600 font-semibold"
                        onClick={() => {
                            setEditingMessage(null);
                            setInputText('');
                        }}>
                        Cancel
                    </button>
                </div>
            )}

            {/* Input bar */}
            <div className='relative'>
                {/* Emoji Picker */}
                {showEmojiPicker && (
                    <div ref={emojiPickerRef} className="absolute bottom-full mb-1 z-50">
                        <Picker onEmojiClick={handleEmojiClick} />
                    </div>
                )}
                <div className='px-4 py-3 border-t border-gray-200 flex items-center gap-3'>
                    <input
                        ref={fileInputRef}
                        type='file'
                        style={{ display: 'none' }}
                        onChange={handleFilePick}
                    />
                    <Smile
                        size={20}
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowEmojiPicker((prev) => !prev);
                        }}
                    />

                    <button
                        className='text-gray-500 hover:text-gray-700'
                        onClick={() => fileInputRef.current && fileInputRef.current.click()}
                    >
                        <InsertDriveFileIcon />
                    </button>

                    <textarea
                        id='popup-message-input'
                        type='text'
                        className='flex-1 px-3 py-2 rounded-md border border-gray-300 outline-none resize-none text-sm'
                        placeholder='Type a message...'
                        value={inputText}
                        rows={1}
                        onChange={(e) => {
                            setInputText(e.target.value);
                            e.target.style.height = 'auto';
                            e.target.style.height = `${Math.min(e.target.scrollHeight, 20 * 24)}px`;
                        }}
                    ></textarea>

                    <button
                        className={`p-2 rounded-full ${inputText.trim() || pendingAttachment ? 'bg-blue-600 text-white' : 'bg-gray-300 text-white'}`}
                        onClick={sendMessage}>
                        <SendIcon fontSize='small' />
                    </button>
                </div>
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
                        onClick={() => setViewerAttachment(null)}>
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
        </div>
    );
};

export default PrivateChart;
