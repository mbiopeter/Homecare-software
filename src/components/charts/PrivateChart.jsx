import React,{useEffect, useRef, useState} from 'react';
import SendIcon from '@mui/icons-material/Send';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CloseIcon from '@mui/icons-material/Close';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import dayjs from 'dayjs';
import { motion, AnimatePresence } from 'framer-motion';
import { mapApiMessages, MessageStatusIcon } from './ChartComponents';
import { sendWebsocketMessage, subscribeToChat } from '../../api/useWebSocket';
import {Smile} from "lucide-react";
import Picker from 'emoji-picker-react';
import { SpecificChatsApi } from '../../api/Chat';
import CircularProgress from '@mui/material/CircularProgress';
const PrivateChart = ({
    selectedChat,
    onClose,
    setShowConversation,
}) => {
    // per-chat message store
    const [inputText, setInputText] = useState('');
    const [pendingAttachment, setPendingAttachment] = useState(null);
    const [viewerAttachment, setViewerAttachment] = useState(null);
    const [replyTo, setReplyTo] = useState(null);
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef(null);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [messagesMap, setMessagesMap] = useState({});
    const currentUserName = 'clockincare_demo';

    const emojiPickerRef = useRef(null);


    const handleFetchConversation = async () => {
        setLoading(true);
        try{
            const apiData = await SpecificChatsApi(selectedChat.chatId);
            const formattedMessages = apiData && Array.isArray(apiData) ? mapApiMessages(apiData, currentUserName) : [];
            setMessagesMap((prev) => ({
                ...prev,
                [selectedChat.name]: [...formattedMessages],
            }));
        }catch(error){

        }finally{
            setLoading(false);
        }
    }

    useEffect(() => {
        handleFetchConversation();
    },[])

    const handleEmojiClick = (emoji) => {
        setInputText((prev) => prev + emoji.emoji);
        setShowEmojiPicker(false);
    };

    const getCurrentMessages = () => {
        if (!selectedChat) return [];
        return messagesMap[selectedChat.name] || [];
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

/*             const newMsg = {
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
                        id: replyTo?.id,
                        text: replyTo.text,
                        time: replyTo.time,
                        date: replyTo.date,
                        sender: replyTo.sender,
                        attachment: replyTo.attachment
                    }
                    : undefined
            }; */

/*             setMessagesMap((prev) => {
                const chatMsgs = prev[selectedChat.name] ? [...prev[selectedChat.name]] : [];
                chatMsgs.push(newMsg);
                return {
                    ...prev,
                    [selectedChat.name]: chatMsgs
                };
            }); */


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

    useEffect(() => {
        if (!selectedChat || !currentUserName) return;

        const subscription = subscribeToChat(selectedChat.chatId, (parsedMessage) => {
            if (parsedMessage?.subject === "new-message" && parsedMessage?.data) {
                const incomingMsg = parsedMessage.data;

                // Map the message correctly
                const [mappedMsg] = mapApiMessages([incomingMsg], currentUserName);

                // Immediately update the message state
                setMessagesMap((prev) => {
                    const chatMsgs = prev[selectedChat.name] ? [...prev[selectedChat.name]] : [];
                    chatMsgs.push(mappedMsg);
                    return {
                        ...prev,
                        [selectedChat.name]: chatMsgs
                    };
                });
            }
        });

        return () => {
            if (subscription) subscription.unsubscribe();
        };
    }, [selectedChat, currentUserName]);


    useEffect(() => {
        const handleClickOutside = (event) => {
            if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target)) {
            setShowEmojiPicker(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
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
        console.log('Replying to message:', JSON.stringify(msg, null, 4));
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

                <div className={`relative px-3 py-2 rounded-md shadow-sm cursor-pointer max-w-[75%] break-words ${isSent ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-800"}`}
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
                    
                    {msg.sender === "me" && 
                        <div className='w-full flex justify-end mt-1'>
                            <MessageStatusIcon message={msg} />
                        </div>
                    }
                </div>
            </div>
        );
    };

    return (
        <div className='w-full flex flex-col h-[95vh]'>
            {/* Conversation header */}
            <div className='flex items-center justify-between px-4 py-3 border-b border-gray-200 shadow'>
                <div className='flex items-center gap-3'>
                    <button className="bg-blue-700 flex flex-row items-center gap-1 cursor-pointer rounded-sm py-1 px-2" onClick={() => setShowConversation(false)}>
                        <ArrowBackIcon className='text-sm text-white'  style={{fontSize:'16px'}}/>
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
                <button className="bg-red-700 flex flex-row items-center gap-1 cursor-pointer rounded-sm px-2 py-1" onClick={onClose}>
                    <CloseIcon className='text-white' style={{fontSize:'16px'}}/>
                    <span className="text-[12px] text-white font-bold">Close</span>
                </button>
            </div>

            {loading ?(
            <div className='h-[90vh] w-full flex justify-center items-center'>
                <CircularProgress sx={{ color: '#000080' }} size={40} />
            </div>):
            (<div className='flex-1 p-4 overflow-y-auto '>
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
            </div>)}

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
                        style={{ display: 'none', border:'black' } }
                        onChange={handleFilePick}/>
                    <Smile size={20} onClick={(e) => {
                        e.stopPropagation();
                        setShowEmojiPicker((prev) => !prev)}
                    } />

                    <button
                        className='text-gray-500 hover:text-gray-700'
                        onClick={() => fileInputRef.current && fileInputRef.current.click()}>
                        <InsertDriveFileIcon />
                    </button>
                    <textarea
                        id='popup-message-input'
                        type='text'
                        className='flex-1 px-3 py-2 rounded-md border border-gray-300 outline-none resize-none text-sm focus:outline-none focus:ring-2 focus:ring-sky-300'
                        placeholder='Type a message...'
                        value={inputText}
                        rows={1}
                        onChange={(e) => {
                            setInputText(e.target.value);
                            e.target.style.height = 'auto';
                            e.target.style.height = `${Math.min(e.target.scrollHeight, 20 * 24)}px`;
                        }}></textarea>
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
        </div>
    )
}

export default PrivateChart
