import React, { useState, useEffect, useRef, useContext } from "react";
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CelebrationIcon from '@mui/icons-material/Celebration';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import CloseIcon from '@mui/icons-material/Close';
import axios from "axios";
import CircularProgress from '@mui/material/CircularProgress';
import { ItemsContext } from "../../api/FetchContextApi";

const REACTIONS = [
    { key: "👍", label: "Like", icon: ThumbUpIcon },
    { key: "❤️", label: "Love", icon: FavoriteIcon },
    { key: "🎉", label: "Celebrate", icon: CelebrationIcon },
    { key: "🔥", label: "Fire", icon: LocalFireDepartmentIcon },
    { key: "😂", label: "Funny", icon: EmojiEmotionsIcon },
];

const ReactionModal = ({ open = false, onClose, containerRef, openedReactionModal }) => {
    const [activeTab, setActiveTab] = useState("all");
    const [visible, setVisible] = useState(open);
    const {loading, setLoading} = useContext(ItemsContext);
    const modalRef = useRef(null);

    //console.log('openedReactionModal', JSON.stringify(openedReactionModal, null, 4));
    const messageId = openedReactionModal?.id;

    // Demo reaction data
    const [reactions, setReactions] = useState([]);


    const handleGetMessageReactions = async () => {
        try {
            setLoading(true);
            const response = await axios.get(
                `https://api.clockincare.com/SYS/sys?messageId=${messageId}&desc=GettingMessageReactionsForAMessage&token=jElP4vJBTCKeYhDpJ8hjbf8NpgEkrhiaNAKX1Ckp1F5PTAWRTuX6BnPyEODG4CKPdzbaEiJo9erX3oybyR0AONE9%2FRzOdetcjjsLGXIZ5yqAVrkY2GpgdTfRo73bxg9N56sRiOojkA89fVj8x7PJByU6k8EKj2Dx%2BxRafrjgAWBKDBJk8gtJLGK6kjSHN49QPLLKQnFsjQ4M46MsniT9k6RyV0UuIRbkdh%2FYGFq7doGSH1rZ08d%2BsV5AWdCrEkRaNVDiwdgJPji%2BLwh7jXZTxNDV125aIP%2B9jlmNVAkibmU9xWl6Jpui6YWxAKszZk01qt4rkHzwbHLp5edXAJvrjNwAf5CzREwky40GSWTf9fuSqxxMNKj3chYS7w4WR5JeBuVtTWC7WeIzRA%3D%3D`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            const messageData = response.data?.[0];
            if (!messageData || !messageData.comMessageReactions) {
                console.warn("No reactions found for message");
                return [];
            }

            const formattedReactions = messageData.comMessageReactions.map(
                (reaction, index) => ({
                    id: index + 1,
                    name: reaction.userFullName || reaction.userName || "Unknown User",
                    type: reaction.comReaction?.reaction || "👍",
                    avatar: `https://randomuser.me/api/portraits/${
                        Math.random() > 0.5 ? "men" : "women"
                    }/${10 + index}.jpg`,
                    userType: index % 2 === 0 ? "Member" : "Admin",
                })
            );

            setReactions(formattedReactions);
        } catch (error) {
            console.error("Error fetching message reactions:", error);
            return [];
        } finally{
            setLoading(false);
        }
    };


    useEffect(() => {
        if (messageId) {
            handleGetMessageReactions();
        }
    }, [messageId]);

    // Smooth open/close transitions
    useEffect(() => {
        if (open) {
            setVisible(true);
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
            const timer = setTimeout(() => setVisible(false), 300);
            return () => clearTimeout(timer);
        }
    }, [open]);

    if (!visible && !open) return null;

    const filteredReactions =
        activeTab === "all"
            ? reactions
            : reactions.filter((r) => r.type === activeTab);

    const containerRect = containerRef?.current?.getBoundingClientRect?.();
    const containerLeft = containerRect?.right || 0;

    return (
        <>
            {!loading &&
            <div
                className={`fixed inset-0 z-50 flex items-end justify-center transition-all duration-300 ${open ? "bg-black/40 opacity-100" : "opacity-0 pointer-events-none"}`}>
                {/* Backdrop */}
                <div className="absolute inset-0" onClick={onClose}></div>

                {/* Drawer */}
                <div
                    ref={modalRef}
                    className={`absolute bottom-25 right-0 rounded-xl bg-white shadow-2xl overflow-hidden flex flex-col transform transition-all duration-700 ease-out ${open ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}
                    style={{right: '30px', width: "460px",height: "60vh",}}>
                    {/* Handle bar */}
                    <div className="flex justify-center mt-2 mb-1">
                        <div className="w-10 h-1.5 bg-gray-300 rounded-full"></div>
                    </div>

                    {/* Header */}
                    <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
                        <h2 className="font-semibold text-gray-900 text-[16px] truncate max-w-[80%]">
                            Reactions To:{" "}
                            <span className="text-blue-700 truncate text-[12px]" title={`@${openedReactionModal.author.name}#${openedReactionModal.text}`}>
                                {openedReactionModal.author.name}#{openedReactionModal.text}
                            </span>
                        </h2>
                        <button
                            className="bg-red-700 flex flex-row items-center gap-1 cursor-pointer rounded-sm px-2 py-1"
                            onClick={onClose}>
                            <CloseIcon className="text-white" style={{ fontSize: "16px" }} />
                            <span className="text-[12px] text-white font-bold">Close</span>
                        </button>
                    </div>

                    {/* Tabs */}
                    <div className="flex pt-2 overflow-x-auto gap-2 px-4 pb-3 text-sm no-scrollbar">
                        <button
                            onClick={() => setActiveTab("all")}
                            className={`flex items-center gap-[2px] text-[12px] p-1 rounded-md transition-colors duration-200 ${activeTab === "all" ? "bg-blue-100 text-blue-700 font-medium": "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                            <span>All</span>
                            <span className="ml-1 text-xs text-gray-500">
                                {reactions.length}
                            </span>
                        </button>

                        {REACTIONS.map(({ key, label, icon: Icon }) => {
                            const count = reactions.filter((r) => r.type === key).length;
                            return (
                                <button
                                    key={key}
                                    onClick={() => setActiveTab(key)}
                                    className={`flex items-center justify-center gap-[2px] p-1 text-[12px] rounded-md transition-colors duration-200 ${activeTab === key ? "bg-blue-100 text-blue-700 font-medium": "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                                        <Icon className={`w-3 h-3 ${
                                            key === '👍' ? 'text-amber-500': 
                                            key === '❤️' ? 'text-red-600': 
                                            key === '🎉' ? 'text-amber-500': 
                                            key === '🔥' ? 'text-red-500': 
                                            key === '😂' ? 'text-amber-600': 
                                            'text-gray-500'}`}  style={{fontSize:'14px'}}/>
                                    <span>{label}</span>
                                    {count > 0 && (
                                        <span className="ml-1 text-[12px] text-gray-500">{count}</span>
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* List */}
                    <div className="flex-1 overflow-y-auto px-4 pb-5">
                        {filteredReactions.length > 0 ? (
                            filteredReactions.map((r) => {
                                const Icon = REACTIONS.find((item) => item.key === r.type)?.icon || ThumbUpIcon;
                                return (
                                    <div
                                        key={r.id}
                                        className="flex items-center justify-between py-3 rounded-xl hover:bg-gray-50 transition">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={r.avatar || "https://via.placeholder.com/40"}
                                                alt={r.name}
                                                className="w-10 h-10 rounded-full object-cover"/>
                                            <div>
                                                <p className="font-medium text-gray-800">{r.name}</p>
                                                {r.userType > 0 && (
                                                    <p className="text-xs text-gray-500">
                                                        {r.userType}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <Icon className={`w-5 h-5 ${
                                            r.type === '👍' ? 'text-amber-500': 
                                            r.type === '❤️' ? 'text-red-600': 
                                            r.type === '🎉' ? 'text-amber-500': 
                                            r.type === '🔥' ? 'text-red-500': 
                                            r.type === '😂' ? 'text-amber-600': 
                                            'text-gray-500'}`} />
                                    </div>
                                );
                            })
                        ) : (
                            <p className="text-center text-gray-500 py-10">
                                No reactions yet.
                            </p>
                        )}
                    </div>
                </div>
            </div>}
        </>
    );
};

export default ReactionModal;
