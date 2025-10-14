import React from "react";
import { Heart, ThumbsUp, PartyPopper, Flame, Laugh } from "lucide-react";

//
// 👍 Like Reaction
//
export const LikeReaction = ({ active }) => (
    <>
        <style>{`
            @keyframes pop {
                0% { transform: scale(0.8); opacity: 0.8; }
                50% { transform: scale(1.3); opacity: 1; }
                100% { transform: scale(1); opacity: 1; }
            }
            .react-wrapper {
                position: relative;
                width: 22px;
                height: 22px;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            .pop {
                position: absolute;
                inset: 0;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(37,99,235,0.3) 0%, rgba(37,99,235,0) 70%);
                opacity: 0;
                pointer-events: none;
            }
            .liked .pop { animation: pop 0.4s ease forwards; }
            .liked .icon { animation: pop 0.4s ease forwards; }
        `}</style>
        <div className={`react-wrapper ${active ? "liked" : ""}`}>
            <div className="pop"></div>
            <ThumbsUp
                className={`icon transition-all duration-300 ${
                    active ? "fill-blue-500 text-blue-500" : "text-gray-400"
                }`}
                size={18}
                strokeWidth={1.5}
            />
        </div>
    </>
);

//
// ❤️ Love Reaction
//
export const LoveReaction = ({ active }) => (
    <>
        <style>{`
            @keyframes heart-pop {
                0% { transform: scale(0.8); opacity: 0.6; }
                50% { transform: scale(1.3); opacity: 1; }
                100% { transform: scale(1); opacity: 1; }
            }
            @keyframes splash {
                0% { transform: scale(0); opacity: 0.8; }
                60% { transform: scale(1.6); opacity: 0.4; }
                100% { transform: scale(2.2); opacity: 0; }
            }
            .heart-wrapper {
                position: relative;
                width: 22px;
                height: 22px;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            .splash {
                position: absolute;
                inset: 0;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(255,50,50,0.5) 0%, rgba(255,50,50,0) 70%);
                opacity: 0;
                pointer-events: none;
            }
            .liked .splash { animation: splash 0.5s ease forwards; }
            .liked .heart { animation: heart-pop 0.4s ease forwards; }
        `}</style>
        <div className={`heart-wrapper ${active ? "liked" : ""}`}>
            <div className="splash"></div>
            <Heart
                className={`heart transition-all duration-300 ${
                    active ? "fill-red-500 text-red-500" : "text-gray-400"
                }`}
                size={18}
                strokeWidth={1.5}
            />
        </div>
    </>
);

//
// 🎉 Celebration Reaction
//
export const PartyReaction = ({ active }) => (
    <>
        <style>{`
            @keyframes confetti {
                0% { transform: scale(0); opacity: 1; }
                50% { transform: scale(1.3); opacity: 0.9; }
                100% { transform: scale(1); opacity: 1; }
            }
            .party-wrapper {
                position: relative;
                width: 22px;
                height: 22px;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            .burst {
                position: absolute;
                inset: 0;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(234,179,8,0.5) 0%, rgba(234,179,8,0) 70%);
                opacity: 0;
                pointer-events: none;
            }
            .liked .burst { animation: confetti 0.5s ease forwards; }
            .liked .icon { animation: confetti 0.4s ease forwards; }
        `}</style>
        <div className={`party-wrapper ${active ? "liked" : ""}`}>
            <div className="burst"></div>
            {active ? (
                <span className="emoji text-sm transition-all duration-300">🎉</span>
            ) : (
                <PartyPopper
                    className="icon text-gray-400 transition-all duration-300"
                    size={18}
                    strokeWidth={1.5}
                />
            )}
        </div>
    </>
);

//
// 🔥 Fire Reaction
//
export const FireReaction = ({ active }) => (
    <>
        <style>{`
            @keyframes flame {
                0% { transform: scale(0.8); opacity: 0.6; }
                50% { transform: scale(1.4); opacity: 1; }
                100% { transform: scale(1); opacity: 1; }
            }
            .fire-wrapper {
                position: relative;
                width: 22px;
                height: 22px;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            .glow {
                position: absolute;
                inset: 0;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(249,115,22,0.5) 0%, rgba(249,115,22,0) 70%);
                opacity: 0;
                pointer-events: none;
            }
            .liked .glow { animation: flame 0.4s ease forwards; }
            .liked .icon { animation: flame 0.4s ease forwards; }
        `}</style>
        <div className={`fire-wrapper ${active ? "liked" : ""}`}>
            <div className="glow"></div>
            <Flame
                className={`icon transition-all duration-300 ${
                    active ? "fill-orange-500 text-orange-500" : "text-gray-400"
                }`}
                size={18}
                strokeWidth={1.5}
            />
        </div>
    </>
);

//
// 😂 Laugh Reaction
//
export const LaughReaction = ({ active }) => (
    <>
        <style>{`
            @keyframes laugh {
                0% { transform: scale(0.8) rotate(0deg); opacity: 0.8; }
                50% { transform: scale(1.3) rotate(10deg); opacity: 1; }
                100% { transform: scale(1) rotate(0deg); opacity: 1; }
            }
            .laugh-wrapper {
                position: relative;
                width: 22px;
                height: 22px;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            .halo {
                position: absolute;
                inset: 0;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(59,130,246,0.3) 0%, rgba(59,130,246,0) 70%);
                opacity: 0;
                pointer-events: none;
            }
            .liked .halo { animation: laugh 0.5s ease forwards; }
            .liked .icon { animation: laugh 0.4s ease forwards; }
        `}</style>
        <div className={`laugh-wrapper ${active ? "liked" : ""}`}>
            <div className="halo"></div>
            {active ? (
                <span className="emoji text-sm transition-all duration-300">😂</span>
            ) : (
                <Laugh
                    className="icon text-gray-400 transition-all duration-300"
                    size={18}
                    strokeWidth={1.5}/>
            )}
        </div>
    </>
);
