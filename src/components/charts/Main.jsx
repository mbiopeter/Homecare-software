import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CloseIcon from '@mui/icons-material/Close';
import MessageIcon from '@mui/icons-material/Message';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import Diversity1Icon from '@mui/icons-material/Diversity1';
import GroupsIcon from '@mui/icons-material/Groups';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const PopupMenu = ({ isOpen, onClose }) => {
    const [activeTab, setActiveTab] = useState('Conversations');
    const [showChatList, setShowChatList] = useState(false);
    const [showConversation, setShowConversation] = useState(false);
    const [selectedUser, setSelectedUser] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [messages, setMessages] = useState([
        { text: "I'm sure he'll be so glad. Thanks for the way you take care of him!", sentByUser: true, time: "Nov 12 2:16 PM" },
        { text: "No problem. He's not just my client, he's my friend.", sentByUser: false, time: "Nov 12 2:16 PM" },
        { text: "Did you finish your ADLs today?", sentByUser: true, time: "Nov 17 4:27 PM" },
        { text: "Yes. Wasn't easy, but got it done. Thanks.", sentByUser: false, time: "Nov 18 5:13 PM" }
    ]);
    const [newMessage, setNewMessage] = useState('');

    const tabs = [
        { name: 'Conversations', icon: <MessageIcon className='text-blue-800' /> },
        { name: 'Bots', icon: <SmartToyIcon className='text-gray-500' /> },
        { name: 'Teams', icon: <Diversity1Icon className='text-gray-500' /> },
        { name: 'Groups', icon: <GroupsIcon className='text-gray-500' /> },
    ];

    const users = [
        'Burt Reynolds - CAREGIVER', 'conference - USER', 'Johnny Marketing Rep - USER', 'Kely Braswell - USER',
        'Kely Braswell - CAREGIVER', 'Mr. Director - USER', 'Mrs. Executive Director - USER', 'Randy Scheduler - USER'
    ];

    const filteredUsers = users.filter((user) =>
        user.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSendMessage = () => {
        if (newMessage.trim()) {
            setMessages([...messages, { text: newMessage, sentByUser: true, time: "Just now" }]);
            setNewMessage('');
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className='fixed inset-0 flex justify-end items-start mt-10 mr-5 z-50'>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                        className='bg-white shadow-lg rounded-md w-120 p-4'>
                        {!showChatList && !showConversation ? (
                            <>
                                <div className='flex relative justify-center items-center border-b border-[#ddd] pb-2'>
                                    <div className='flex justify-center items-center space-x-8'>
                                        {tabs.map((tab, index) => (
                                            <div
                                                key={index}
                                                className={`flex flex-col items-center cursor-pointer ${activeTab === tab.name ? 'text-blue-800' : 'text-gray-500'}`}
                                                onClick={() => setActiveTab(tab.name)}>
                                                {tab.icon}
                                                <span className='text-xs font-semibold'>{tab.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <CloseIcon className='text-gray-500 cursor-pointer absolute top-2 right-2' onClick={onClose} />
                                </div>
                                <div className='text-center mt-4'>
                                    <button 
                                        className='bg-blue-600 text-white py-1 px-4 rounded-md' 
                                        onClick={() => setShowChatList(true)}>
                                        New Conversation
                                    </button>
                                    <p className='text-gray-500 text-sm mt-2'>No recent conversations</p>
                                    <button className='mt-2 text-blue-600 text-sm'>Load older conversations</button>
                                </div>
                            </>
                        ) : showChatList && !showConversation ? (
                            <div>
                                <input 
                                    type='text' 
                                    placeholder='Type to search...' 
                                    className='w-full p-2 border-b border-[#ddd] outline-none text-gray-700'
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                <div className='p-2 bg-gray-100 text-xs text-gray-600'>
                                    Caregivers only receive messages if they have installed the AxisCare mobile app and enabled push notifications.
                                </div>
                                <div className='mt-2'>
                                    {filteredUsers.length > 0 ? (
                                        filteredUsers.map((item, index) => (
                                            <div 
                                                key={index} 
                                                className='p-2 border-b flex items-center cursor-pointer hover:bg-gray-100'
                                                onClick={() => { setShowConversation(true); setSelectedUser(item.split(' - ')[0]); }}>
                                                <div className='w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-700 text-sm font-bold mr-3'>
                                                    {item.split(' ')[0][0]}
                                                </div>
                                                <div className='text-sm text-gray-700'>{item}</div>
                                            </div>
                                        ))
                                    ) : (
                                        <p className='text-center text-gray-500 mt-2'>No results found</p>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className=''>
                                <div className='border-b border-[#ddd] pb-2 flex justify-between items-center'>
                                    <ArrowBackIcon className='text-gray-500 cursor-pointer' onClick={() => {
                                        setShowChatList(true);
                                        setShowConversation(false); 
                                    }} />
                                    <h2 className='text-lg font-semibold'>{selectedUser}</h2>
                                    <CloseIcon className='text-gray-500 cursor-pointer' onClick={onClose} />
                                </div>
                                <div className='mt-2 h-[60vh] overflow-y-auto'>
                                    {messages.map((msg, index) => (
                                        <div key={index} className={`p-2 rounded-lg w-fit mb-2 text-[13px] ${msg.sentByUser ? 'bg-blue-500 text-white self-end' : 'bg-gray-200 text-black'}`}>
                                            {msg.text}
                                            <div className='text-xs mt-1'>{msg.time}</div>
                                        </div>
                                    ))}
                                </div>
                                <div className='border-t border-[#ddd] pt-2 flex items-center'>
                                    <input 
                                        type='text' 
                                        className='flex-1 p-2 border rounded-sm outline-none border-[#ddd] text-[13px]' 
                                        placeholder='Type a message...' 
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                    />
                                    <button className='ml-2 bg-blue-600 text-white px-4 py-2 rounded-sm' onClick={handleSendMessage}>Send</button>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default PopupMenu;
