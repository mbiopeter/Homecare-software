import React, { useEffect, useRef, useState } from "react";
import {
    MoreVertical,
    Paperclip,
    Send,
    Trash2,
    Edit2,
    Smile,
} from "lucide-react";
import NavigateNextOutlinedIcon from '@mui/icons-material/NavigateNextOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CloseIcon from '@mui/icons-material/Close';
import KeyboardArrowDownOutlinedIcon from '@mui/icons-material/KeyboardArrowDownOutlined';
import { FireReaction, LaughReaction, LikeReaction, LoveReaction, PartyReaction } from "./ReactionIcons";
import { MessageSquare, Megaphone, ChevronDown } from "lucide-react"
import { sendWebsocketMessage } from "../../api/useWebSocket";

export default function GroupChart({
    setShowConversation,
    onClose,
    selectedChat
}) {

    function buildNestedPosts(flatPosts) {
        const postsMap = {};
        const rootPosts = [];

        flatPosts.forEach((item) => {
            postsMap[item.id] = { ...item, replies: [] };
        });

        flatPosts.forEach((item) => {
            const parentId = item.replyToMessageId;
            if (!parentId) {
                rootPosts.push(postsMap[item.id]);
            } else if (postsMap[parentId]) {
                postsMap[parentId].replies.push(postsMap[item.id]);
            } else {
                rootPosts.push(postsMap[item.id]);
            }
        });

        return rootPosts;
    }


    const replyRefs = useRef({});

    console.log('selectedChat', JSON.stringify(selectedChat, null, 4));

    selectedChat.members = [
        { id: 1, name: "Peter" },
        { id: 2, name: "John" },
        { id: 3, name: "James" },
        { id: 4, name: "Mary" },
        { id: 5, name: "Andrew" },
        { id: 2, name: "John" },
        { id: 3, name: "James" },
        { id: 4, name: "Mary" },
        { id: 5, name: "Andrew" }
    ];

    //console.log('selected Id',selectedChat);
    const CURRENT_USER_ID = localStorage.getItem('token');
    const REACTIONS = ["👍", "❤️", "🎉", "🔥", "😂",];
    const REPLY_REACTIONS = ["👍", "❤️", "🎉"];

    const [posts, setPosts] = useState([]);
    const [reactionPicker, setReactionPicker] = useState({ visible: false, anchorRect: null, target: null });
    const reactionPickerRef = useRef(null);
    const [openMenuFor, setOpenMenuFor] = useState(null);
    const [threadOpen, setThreadOpen] = useState({});
    // bottom composer
    const [composerText, setComposerText] = useState("");
    const [composerFile, setComposerFile] = useState(null);
    const composerFileRef = useRef(null);
    const [composerPostType, setComposerPostType] = useState("normal");
    // helper refs for scroll
    const feedRef = useRef(null);

    // Demo initial post 
    useEffect(() => {
        const demoPosts = [
            {
                id: "p_42",
                author: {
                    id: "u_ava",
                    name: "Ava Nguyen",
                    avatar: "https://i.pravatar.cc/64?img=5",
                    role: "Admin",
                    online: true,
                },
                createdAt: "2025-10-10T09:05:00-07:00",
                text: "Launch plan for #v2.6 is ready. Please review the checklist below and drop feedback. Also tagging @Design and @QA for sign-off.",
                checklist: [
                    "Finalize hero animation & empty states",
                    "Data migration window: Sat 22:00–23:00",
                    "Draft status page copy",
                ],
                attachments: [
                    {
                        id: "att_img_1",
                        name: "mockup.png",
                        url: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=800&auto=format&fit=crop",
                        type: "image",
                    },
                    {
                        id: "att_file_1",
                        name: "spec.pdf",
                        url: "#",
                        type: "file",
                        sizeLabel: "1.2 MB • PDF",
                    },
                ],
                reactions: [
                    { emoji: "👍", count: 3, me: false },
                    { emoji: "❤️", count: 1, me: false },
                    { emoji: "🎉", count: 0, me: false },
                    { emoji: "🔥", count: 0, me: false },
                    { emoji: "😂", count: 0, me: false },
                ],
                replies: [
                    {
                        id: "r_1",
                        author: {
                            id: "u_leo",
                            name: "Leo Park",
                            avatar: "https://i.pravatar.cc/64?img=15",
                        },
                        createdAt: "2025-10-10T09:12:00-07:00",
                        text: "Looks good. I can take the status page copy. Also @QA please confirm migration tests.",
                        attachments: [],
                        reactions: [
                            { emoji: "👍", count: 2, me: false },
                            { emoji: "❤️", count: 0, me: false },
                            { emoji: "🎉", count: 0, me: false },
                        ],
                        replies: [],
                    },
                    {
                        id: "r_2",
                        author: {
                            id: "u_maya",
                            name: "Maya Singh",
                            avatar: "https://i.pravatar.cc/64?img=8",
                        },
                        createdAt: "2025-10-10T09:16:00-07:00",
                        text: "Shared the empty states draft👇",
                        attachments: [
                            {
                                id: "att_img_2",
                                name: "empties.png",
                                url: "https://images.unsplash.com/photo-1503602642458-232111445657?w=800",
                                type: "image",
                            },
                        ],
                        reactions: [
                            { emoji: "👍", count: 3, me: false },
                            { emoji: "❤️", count: 1, me: false },
                            { emoji: "🎉", count: 0, me: false },
                        ],
                        replies: [],
                    },
                ],
            },
            {
                id: "p_43",
                author: {
                    id: "u_james",
                    name: "James Carter",
                    avatar: "https://i.pravatar.cc/64?img=12",
                    role: "Engineer",
                    online: true,
                },
                createdAt: "2025-10-11T14:22:00-07:00",
                text: "Performance benchmarks are in — backend latency improved by ~18%. 🎉",
                attachments: [],
                reactions: [
                    { emoji: "👍", count: 3, me: false },
                    { emoji: "❤️", count: 1, me: false },
                    { emoji: "🎉", count: 0, me: false },
                    { emoji: "🔥", count: 0, me: false },
                    { emoji: "😂", count: 0, me: false },
                ],
                replies: [
                    {
                        id: "r_3",
                        author: {
                            id: "u_lara",
                            name: "Lara O’Connor",
                            avatar: "https://i.pravatar.cc/64?img=20",
                        },
                        createdAt: "2025-10-11T14:30:00-07:00",
                        text: "Awesome work! Any regressions in memory usage?",
                        attachments: [],
                        reactions: [
                            { emoji: "👍", count: 0, me: false },
                            { emoji: "❤️", count: 0, me: false },
                            { emoji: "🎉", count: 0, me: false },
                        ],
                        replies: [],
                    },
                    {
                        id: "r_4",
                        author: {
                            id: "u_ken",
                            name: "Ken Ito",
                            avatar: "https://i.pravatar.cc/64?img=10",
                        },
                        createdAt: "2025-10-11T14:33:00-07:00",
                        text: "Checked metrics — memory stable, no spikes observed.",
                        attachments: [],
                        reactions: [
                            { emoji: "👍", count: 0, me: false },
                            { emoji: "❤️", count: 0, me: false },
                            { emoji: "🎉", count: 0, me: false },
                        ],
                        replies: [],
                    },
                ],
            },
            {
                id: "p_44",
                author: {
                    id: "u_sara",
                    name: "Sara Lopez",
                    avatar: "https://i.pravatar.cc/64?img=18",
                    role: "Designer",
                    online: false,
                },
                createdAt: "2025-10-12T08:40:00-07:00",
                text: "Exploring a new gradient palette for the landing page — thoughts on these tones?",
                attachments: [
                    {
                        id: "att_img_3",
                        name: "palette.png",
                        url: "https://images.unsplash.com/photo-1587613756383-1037910ec4a9?w=800",
                        type: "image",
                    },
                ],
                reactions: [
                    { emoji: "👍", count: 3, me: false },
                    { emoji: "❤️", count: 1, me: false },
                    { emoji: "🎉", count: 0, me: false },
                    { emoji: "🔥", count: 0, me: false },
                    { emoji: "😂", count: 0, me: false },
                ],
                replies: [
                    {
                        id: "r_5",
                        author: {
                            id: "u_dan",
                            name: "Danielle Brooks",
                            avatar: "https://i.pravatar.cc/64?img=31",
                        },
                        createdAt: "2025-10-12T08:55:00-07:00",
                        text: "Love the 2nd palette — feels modern and accessible!",
                        attachments: [],
                        reactions: [
                            { emoji: "👍", count: 0, me: false },
                            { emoji: "❤️", count: 0, me: false },
                            { emoji: "🎉", count: 0, me: false },
                        ],
                        replies: [],
                    },
                    {
                        id: "r_6",
                        author: {
                            id: "u_ryan",
                            name: "Ryan Kim",
                            avatar: "https://i.pravatar.cc/64?img=27",
                        },
                        createdAt: "2025-10-12T09:05:00-07:00",
                        text: "Agree with Danielle — the warm tones stand out nicely on dark backgrounds.",
                        attachments: [],
                        reactions: [
                            { emoji: "👍", count: 0, me: false },
                            { emoji: "❤️", count: 0, me: false },
                            { emoji: "🎉", count: 0, me: false },
                        ],
                        replies: [],
                    },
                ],
            },
        ];

        setPosts(demoPosts);
        setThreadOpen(
            demoPosts.reduce((acc, post) => {
                acc[post.id] = false;
                return acc;
            }, {})
        );
    }, []);

    //reply

    const registerReplyRef = (id, ref) => {
        if (ref && ref.current) replyRefs.current[id] = ref;
    };

    const scrollToReply = (replyId) => {
        const ref = replyRefs.current[replyId];
        if (ref && ref.current) {
            ref.current.scrollIntoView({ behavior: "smooth", block: "center" });
            ref.current.classList.add("ring-2", "ring-sky-100", "rounded-sm", "py-[2px]", "bg-gray-200");
            setTimeout(() => ref.current.classList.remove("ring-2", "ring-sky-100", "rounded-sm", "py-[2px]", "bg-gray-200"), 1500);
        }
    };


    // helpers to format time
    const fmtTime = (iso) => {
        try {
            return new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
        } catch {
            return "";
        }
    };

    // preview file for UI
    const previewFile = (file) => {
        if (!(file instanceof Blob)) {
            console.error("Invalid file passed to previewFile:", file);
            return null;
        }

        try {
            return {
                id: "local_" + Math.random().toString(36).slice(2),
                name: file.name,
                url: URL.createObjectURL(file),
                type: file.type?.startsWith("image") ? "image" : "file",
                size: file.size,
                rawFile: file,
            };
        } catch (err) {
            console.error("Failed to create preview for file:", err);
            return null;
        }
    };


    // convert file -> base64 (for request body)
    const fileToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result.split(",")[1]); // remove data: prefix
            reader.onerror = (err) => reject(err);
            reader.readAsDataURL(file);
        });
    };

    // toggle thread (view thread)
    const toggleThread = (postId) => {
        setThreadOpen((prev) => ({ ...prev, [postId]: !prev[postId] }));
    };

    // open reaction picker
    const openReactionPicker = (e, target) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setReactionPicker({ visible: true, anchorRect: rect, target });
    };

    // toggle reaction for given target object
    const toggleReaction = (target, emoji) => {
        const feed = feedRef.current;
        const scrollY = feed ? feed.scrollTop : 0;

        setPosts((prevPosts) => {
            // your same optimized post update logic
            return prevPosts.map((post) => {
                if (post.id !== target.postId) return post;
                const updatedPost = { ...post };

                if (target.type === "post") {
                    updatedPost.reactions = toggleEmojiReaction(post.reactions, emoji);
                } else if (target.type === "reply") {
                    updatedPost.replies = post.replies.map((r) =>
                        r.id === target.replyId
                            ? { ...r, reactions: toggleEmojiReaction(r.reactions, emoji) }
                            : r
                    );
                } else if (target.type === "nested") {
                    updatedPost.replies = post.replies.map((r) =>
                        r.id === target.replyId
                            ? {
                                ...r,
                                replies: r.replies.map((nr) =>
                                    nr.id === target.nestedId
                                        ? {
                                                ...nr,
                                                reactions: toggleEmojiReaction(nr.reactions, emoji),
                                            }
                                        : nr
                                ),
                            }
                            : r
                    );
                }
                return updatedPost;
            });
        });

        // Restore scroll after state update
        requestAnimationFrame(() => {
            if (feed) feed.scrollTop = scrollY;
        });

        setReactionPicker({ visible: false, anchorRect: null, target: null });
    };

    //Emoji helper
    const toggleEmojiReaction = (reactions = [], emoji) => {
        const idx = reactions.findIndex((r) => r.emoji === emoji);
        if (idx >= 0) {
            const newRx = [...reactions];
            const rx = { ...newRx[idx] };
            rx.me = !rx.me;
            rx.count = rx.me ? rx.count + 1 : Math.max(0, rx.count - 1);
            newRx[idx] = rx;
            return newRx;
        }
        return [...reactions, { emoji, count: 1, me: true }];
    };

    // delete post/reply/nested 
    const handleDelete = (type, postId, replyId = null, nestedId = null) => {
        setPosts((prev) => {
            if (type === "post") return prev.filter((p) => p.id !== postId);
            return prev.map((p) => {
                if (p.id !== postId) return p;
                if (type === "reply") {
                    return { ...p, replies: p.replies.filter((r) => r.id !== replyId) };
                }
                if (type === "nested") {
                    return {
                        ...p,
                        replies: p.replies.map((r) => r.id === replyId ? { ...r, replies: r.replies.filter((nr) => nr.id !== nestedId) } : r)
                    };
                }
                return p;
            });
        });
        setOpenMenuFor(null);
    };

    // toggle edit mode or commit edits
    const handleEdit = (type, postId, replyId = null, nestedId = null, newText = null) => {
        setPosts((prev) =>
            prev.map((post) => {
                if (post.id !== postId) return post;

                // Edit a post
                if (type === "post") {
                    if (newText !== null) {
                        return { ...post, text: newText, editing: false };
                    }
                    return { ...post, editing: !post.editing };
                }

                // Edit a reply
                if (type === "reply") {
                    return {
                        ...post,
                        replies: post.replies.map((r) => {
                            if (r.id !== replyId) return r;
                            if (newText !== null) {
                                return { ...r, text: newText, editing: false };
                            }
                            return { ...r, editing: !r.editing };
                        }),
                    };
                }

                // Edit a nested reply
                if (type === "nested") {
                    return {
                        ...post,
                        replies: post.replies.map((r) => {
                            if (r.id !== replyId) return r;
                            return {
                                ...r,
                                replies: r.replies.map((nr) => {
                                    if (nr.id !== nestedId) return nr;
                                    if (newText !== null) {
                                        return { ...nr, text: newText, editing: false };
                                    }
                                    return { ...nr, editing: !nr.editing };
                                }),
                            };
                        }),
                    };
                }

                return post;
            })
        );

        setOpenMenuFor(null);
    };

    // add reply (post-level) or nested (one-level)
    const addReplyTo = async (postId, parentReplyId = null, text = "", filePreview = null) => {
        if (!text.trim() && !filePreview) return;
        const preview = filePreview ? filePreview : null;
        const newReply = {
            id: "r_" + Math.random().toString(36).slice(2),
            author: { id: CURRENT_USER_ID, name: "You", avatar: "https://i.pravatar.cc/64?img=12" },
            createdAt: new Date().toISOString(),
            text,
            attachments: preview ? [preview] : [],
            reactions: REPLY_REACTIONS.map((emo) => ({ emoji: emo, count: 0, me: false })),
            replies: [],
        };

        // Build and log request body (reply)
        const fileInfo = preview ? await buildFileInfo(preview) : null;
        const reqBody = {
            chatId: selectedChat.chatId || '',
            replyToMessageId: parentReplyId ? parentReplyId : postId,
            content: text.trim(),
            timestamp: new Date().toISOString(),
            comMessageAttachments: fileInfo ? [fileInfo] : []
        };
        console.log("Reply Request Body:", JSON.stringify(reqBody, null, 4));

        setPosts((prev) => prev.map((p) => {
            if (p.id !== postId) return p;
            if (!parentReplyId) {
                return { ...p, replies: [...p.replies, newReply] };
            } else {
                return {
                    ...p,
                    replies: p.replies.map((r) => r.id === parentReplyId ? { ...r, replies: [...r.replies, newReply] } : r)
                };
            }
        }));
        setOpenMenuFor(null);
    };

    // create post from composer (bottom); logs request body
    const createPost = async () => {
        if (!composerText.trim() && !composerFile) return;

        let preview = null;
        let base64Data = null;
        let fileInfo = null;

        if (composerFile && composerFile instanceof Blob) {
            try {
                // 👇 Create a local object URL for preview
                const objectUrl = URL.createObjectURL(composerFile);

                preview = {
                    id: "local_" + Math.random().toString(36).slice(2),
                    name: composerFile.name || "attachment",
                    url: objectUrl,
                    type: composerFile.type?.startsWith("image") ? "image" : "file",
                    size: composerFile.size || 0,
                    sizeLabel: composerFile.size ? `${(composerFile.size / 1024).toFixed(1)} KB` : "",
                    rawFile: composerFile,
                };

                // 👇 Base64 for API body
                base64Data = await fileToBase64(composerFile);

                fileInfo = {
                    fileName: composerFile.name,
                    fileExtension: composerFile.name?.split(".").pop() || "",
                    fileData: base64Data,
                    fileUrl: objectUrl, // optional preview link
                    fileType: composerFile.type,
                    fileSizeInBytes: composerFile.size?.toString() || "0",
                    tag: "",
                };
            } catch (err) {
                console.error("File preview/base64 error:", err);
            }
        }

        const postObj = {
            id: "p_" + Math.random().toString(36).slice(2),
            author: {
                id: CURRENT_USER_ID,
                name: "You",
                avatar: "https://i.pravatar.cc/64?img=12",
                role: "Member",
                online: true,
            },
            createdAt: new Date().toISOString(),
            text: composerText,
            attachments: preview ? [preview] : [],
            checklist: [],
            type: composerPostType,
            reactions: REACTIONS.map((emo) => ({ emoji: emo, count: 0, me: false })),
            replies: [],
        };

        const reqBody = {
            chatId: selectedChat?.chatId || "",
            replyToMessageId: "",
            type:composerPostType,
            content: composerText.trim(),
            timestamp: new Date().toISOString(),
            comMessageAttachments: fileInfo ? [fileInfo] : [],
        };

        console.log("✅ Create Post Request Body:", JSON.stringify(reqBody, null, 4));
        sendWebsocketMessage("/app/chat/sendmessage", reqBody);

        // Update UI immediately
        setPosts((prev) => [postObj, ...prev]);
        setThreadOpen((prev) => ({ ...prev, [postObj.id]: false }));

        // Reset composer after short delay
        setTimeout(() => {
            setComposerText("");
            setComposerFile(null);
            setComposerPostType("normal");
            if (composerFileRef.current) composerFileRef.current.value = "";
        }, 100);
    };

    // build fileInfo helper for request body (reused)
    const buildFileInfo = async (previewObj) => {
        if (!previewObj || !previewObj.rawFile) {
            // previewObj might be for demo attachments without rawFile; attempt fallback (no base64)
            if (previewObj && !previewObj.rawFile) {
                return {
                    fileName: previewObj.name || '',
                    fileExtension: (previewObj.name && previewObj.name.split(".").pop()) || '',
                    fileData: '', // no base64 available
                    fileUrl: previewObj.url || '',
                    fileType: previewObj.type || '',
                    fileSizeInBytes: previewObj.size ? String(previewObj.size) : '0',
                    tag: ''
                };
            }
            return null;
        }
        const base64Data = await fileToBase64(previewObj.rawFile);
        return {
            fileName: previewObj.rawFile.name,
            fileExtension: previewObj.rawFile.name.split(".").pop() || '',
            fileData: base64Data,
            fileUrl: previewObj.url,
            fileType: previewObj.rawFile.type,
            fileSizeInBytes: previewObj.rawFile.size.toString(),
            tag: ''
        };
    };

    // Reaction picker placement and close handling
    useEffect(() => {
        const onDocClick = (ev) => {
            if (reactionPicker.visible && reactionPickerRef.current && !reactionPickerRef.current.contains(ev.target)) {
                setReactionPicker({ visible: false, anchorRect: null, target: null });
            }
            if (!ev.target.closest?.("[data-more]")) {
                setOpenMenuFor(null);
            }
        };
        document.addEventListener("click", onDocClick);
        return () => document.removeEventListener("click", onDocClick);
    }, [reactionPicker]);

    // Inline editor component
    const InlineEditor = ({ initial, onCancel, onSave }) => {
        const [val, setVal] = useState(initial || "");
        const ref = useRef(null);
        useEffect(() => { ref.current?.focus(); }, []);
        return (
            <div className="mt-2">
                <textarea ref={ref} rows={3}
                    className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
                    value={val} onChange={(e) => setVal(e.target.value)} />
                <div className="mt-2 flex gap-2">
                    <button className="px-3 py-1 rounded-md bg-sky-600 text-white text-sm hover:bg-sky-500" onClick={() => onSave(val)}>Save</button>
                    <button className="px-3 py-1 rounded-md border border-gray-300 text-sm" onClick={onCancel}>Cancel</button>
                </div>
            </div>
        );
    };

    // PostCard component (shows full post and replies toggle)
    const PostCard = React.memo(({ post }) => {
        const [replyText, setReplyText] = useState("");
        const [replyFile, setReplyFile] = useState(null);
        const replyFileRef = useRef(null);

        return (
            <article className="card p-4 rounded-xl border border-gray-200 bg-white shadow-sm">
                <header className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                        <img src={post.author.avatar} alt={post.author.name} className="h-10 w-10 rounded-full" />
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
                                <span className="text-xs text-gray-500">{post.author.role}</span>
                                <time className="text-xs text-gray-400">{fmtTime(post.createdAt)}</time>
                            </div>
                            <div className="flex flex-row items-center gap-4">
                                <div className="flex flex-row items-center gap-1">
                                    <span className="h-2 w-2 rounded-full bg-[#26ad53]"></span>
                                    <span className="text-xs">Online</span>
                                </div>     
                                {post.type === "announcement" && (
                                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 shadow-sm">
                                        <Megaphone className="w-3.5 h-3.5 text-amber-700" />
                                        <span className="text-xs font-medium">Announcement</span>
                                    </div>
                                )}
                            </div>

                        </div>
                    </div>

                    <div className="relative" data-more>
                        <button onClick={(e) => { e.stopPropagation(); setOpenMenuFor((prev) => (prev === post.id ? null : post.id))}} className="p-2 rounded-full hover:bg-gray-100" aria-label="More">
                            <MoreVertical size={16} />
                        </button>
                        {openMenuFor === post.id && (
                            <div className="absolute right-0 mt-2 w-36 bg-white border border-gray-200 rounded-md shadow z-20">
                                <button
                                    className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2 ${post.author.id !== CURRENT_USER_ID ? "text-gray-300" : ""}`}
                                    onClick={() => { if (post.author.id !== CURRENT_USER_ID) return; handleEdit("post", post.id); }}
                                    disabled={post.author.id !== CURRENT_USER_ID}>
                                    <Edit2 size={14} /> Edit
                                </button>
                                <button
                                    className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2 ${post.author.id !== CURRENT_USER_ID ? "text-gray-300" : "text-red-600"}`}
                                    onClick={() => { if (post.author.id !== CURRENT_USER_ID) return; handleDelete("post", post.id); }}
                                    disabled={post.author.id !== CURRENT_USER_ID}>
                                    <Trash2 size={14} /> Delete
                                </button>
                            </div>
                        )}
                    </div>
                </header>

                <section className="mt-3">
                    {post.editing ? (
                        <InlineEditor initial={post.text} onCancel={() => handleEdit("post", post.id)} onSave={(val) => handleEdit("post", post.id, null, null, val)} />
                    ) : (
                        <>
                            <p className="text-gray-800 leading-relaxed" dangerouslySetInnerHTML={{ __html: mentionizeText(post.text) }} />
                            {post.checklist && post.checklist.length > 0 && (
                                <ul className="list-disc pl-5 mt-2 text-gray-700">
                                    {post.checklist.map((c, i) => <li key={i}>{c}</li>)}
                                </ul>
                            )}
                            {post.attachments && post.attachments.length > 0 && (
                                <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
                                    {post.attachments.map((a) => (
                                        a.type === "image" ? (
                                            <figure key={a.id} className="overflow-hidden rounded-lg border border-gray-200">
                                                <img src={a.url} alt={a.name} className="h-28 w-full object-cover" />
                                                <figcaption className="text-xs px-2 py-1 bg-white border-t border-gray-100">{a.name}</figcaption>
                                            </figure>
                                        ) : (
                                            <div key={a.id} className="rounded-lg border border-gray-200 px-3 py-3 flex items-center gap-3">
                                                <div className="text-sm font-medium">{a.name}</div>
                                                <div className="text-xs text-gray-400 ml-auto">{a.sizeLabel}</div>
                                            </div>
                                        )
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </section>

                <footer className="mt-4 ">
                    <div className="flex items-center justify-between gap-1">
                        <div className="flex flex-row items-center gap-1">
                            {post.reactions.map((r) => (
                                <button
                                    key={r.emoji}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        toggleReaction({type: "post", postId: post.id }, r.emoji)}
                                    }
                                    className={`flex items-center gap-1 p-1 rounded-md border text-sm transition-all duration-300 ${
                                        r.me ? "bg-sky-100 border-sky-300" : "border-gray-300 hover:bg-gray-100"
                                    }`}>
                                    {r.emoji === "❤️" ? (
                                        <LoveReaction active={r.me} />
                                    ) : r.emoji === "👍" ? (
                                        <LikeReaction active={r.me} />
                                    ) : r.emoji === "🎉" ? (
                                        <PartyReaction active={r.me} />
                                    ) : r.emoji === "🔥" ? (
                                        <FireReaction active={r.me} />
                                    ) : r.emoji === "😂" ? (
                                        <LaughReaction active={r.me} />
                                    ) : (
                                        <span>{r.emoji}</span>
                                    )}
                                    <span className="text-xs">{r.count}</span>
                                </button>
                            ))}
                        </div>

                        <button className="px-2 py-1 rounded-md border border-gray-300 text-sm" onClick={() => { setThreadOpen((prev) => ({ ...prev, [post.id]: true })); }}>
                            Reply
                        </button>
                    </div>
                    <div onClick={() => toggleThread(post.id)} className="border border-gray-200 flex-flex-row w-full items-center justify-between gap-10 mt-1 py-1 px-2 rounded-md hover:bg-gray-200">
                        <button className="ml-auto text-xs text-gray-500 ">
                            {threadOpen[post.id] ?<KeyboardArrowDownOutlinedIcon  className="text-gray-500"/> :<NavigateNextOutlinedIcon  className="text-gray-500"/> }
                            {threadOpen[post.id] ? `Hide thread (${post.replies.length})` : `View thread (${post.replies.length})`}
                        </button>                            
                        <span className="text-[11px] text-gray-700">(Last reply 2 min ago)</span>
                    </div>
                    {/* Thread (collapsed by default) */}
                    {threadOpen[post.id] && (
                        <div className="mt-4 space-y-3 border-t border-gray-100 pt-3">
                            {post.replies.length === 0 && <div className="text-sm text-gray-500">No replies yet</div>}
                            {post.replies.map((r) => (
                                <ReplyCard
                                    key={r.id}
                                    reply={r}
                                    postId={post.id}
                                    parentId={null}
                                    onDelete={(type, postId, parentId, replyId) => handleDelete(type, postId, parentId, replyId)}
                                    onEdit={(type, postId, replyId, nestedId) => handleEdit(type, postId, replyId, nestedId)}
                                    onToggleReaction={(emoji) => {
                                        toggleReaction({type: "reply", postId: post.id, replyId: r.id }, emoji)}
                                    }
                                    onAddNested={(text, filePreview) => addReplyTo(post.id, r.id, text, filePreview)}
                                    openMenuFor={openMenuFor}
                                    setOpenMenuFor={setOpenMenuFor}
                                    registerReplyRef={registerReplyRef}
                                    scrollToReply={scrollToReply}/>
                            ))}

                            {/* reply composer for this post */}
                            <div className="mt-4 border-t border-gray-100 pt-3">
                                <div className="flex items-start gap-3">
                                    <img src="https://i.pravatar.cc/64?img=12" alt="you" className="h-8 w-8 rounded-full" />
                                    <div className="flex-1">
                                        <textarea id={`reply-input-${post.id}`} rows={2}
                                            className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
                                            placeholder="Reply in thread… Use @ to mention"
                                            value={replyText} onChange={(e) => setReplyText(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter" && !e.shiftKey) {
                                                    e.preventDefault();
                                                    // create reply
                                                    const preview = replyFile ? previewFile(replyFile) : null;
                                                    addReplyTo(post.id, null, replyText, preview);
                                                    setReplyText("");
                                                    setReplyFile(null);
                                                    if (replyFileRef.current) replyFileRef.current.value = "";
                                                }
                                            }}/>
                                        <div className="mt-2 flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <label className="inline-flex items-center gap-2 cursor-pointer text-gray-500 hover:text-gray-700">
                                                    <Paperclip size={16} />
                                                    <input ref={replyFileRef} type="file" className="hidden" onChange={(e) => setReplyFile(e.target.files?.[0] ?? null)} />
                                                </label>
                                                {replyFile && <div className="text-sm text-gray-600">{replyFile.name}</div>}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button className="p-2 rounded-md hover:bg-gray-100" onClick={async () => {
                                                    const preview = replyFile ? previewFile(replyFile) : null;
                                                    await addReplyTo(post.id, null, replyText, preview);
                                                    setReplyText("");
                                                    setReplyFile(null);
                                                    if (replyFileRef.current) replyFileRef.current.value = "";
                                                }}>
                                                    <Send size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </footer>
            </article>
        );
    });

    // ReplyCard component supports nested replies (one-level)
    const ReplyCard = React.memo(({
        reply,
        postId,
        onDelete,
        parentId = null,
        onEdit,
        onToggleReaction,
        onAddNested,
        openMenuFor,
        setOpenMenuFor,
        registerReplyRef,
        scrollToReply,
    }) => {
        const [showReplyBox, setShowReplyBox] = useState(false);
        const [nestedText, setNestedText] = useState("");
        const [nestedFile, setNestedFile] = useState(null);
        const nestedFileRef = useRef(null);
        const replyRef = useRef(null);

        // Register this reply element for mention scrolling
        useEffect(() => {
            if (registerReplyRef) registerReplyRef(reply.id, replyRef);
        }, [registerReplyRef, reply.id]);

        // Mention parsing - link mentions to reply IDs
        const mentionizeText = (text) => {
            if (!text) return "";
            // Replace @username#replyId (internal) → visible @username clickable
            return text.replace(/@(\w+?)#([\w-]+)/g, (match, username, rid) => {
                return `<span class="mention text-blue-600 hover:underline cursor-pointer" data-replyid="${rid}">@${username}</span>`;
            });
        };

        // Handle click on mentions
        useEffect(() => {
            const handler = (e) => {
                const el = e.target.closest(".mention");
                if (el) {
                    const rid = el.dataset.replyid;
                    if (rid && scrollToReply) scrollToReply(rid);
                }
            };
            document.addEventListener("click", handler);
            return () => document.removeEventListener("click", handler);
        }, [scrollToReply]);

        const handleSendReply = async () => {
            if (!nestedText.trim()) return;
            const preview = nestedFile ? previewFile(nestedFile) : null;

            // Mention format includes replyId for unique target
            const mention = `@${reply.author.name}#${reply.id}`;
            const composedText = `${mention} ${nestedText.trim()}`;

            await onAddNested(composedText, preview, reply.id);
            setNestedText("");
            setNestedFile(null);
            if (nestedFileRef.current) nestedFileRef.current.value = "";
            setShowReplyBox(false);
        };

        return (
            <div ref={replyRef} data-replyid={reply.id} className="pl-4 border-l border-gray-100 scroll-mt-20">
                <div className="flex items-start gap-3">
                    <img
                        src={reply.author.avatar}
                        alt={reply.author.name}
                        className="h-8 w-8 rounded-full"
                    />
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-sm font-medium text-gray-900">
                                    {reply.author.name}
                                </div>
                                <div className="text-xs text-gray-400">
                                    {fmtTime(reply.createdAt)}
                                </div>
                            </div>

                            {/* More Menu */}
                            <div className="relative" data-more>
                                <button
                                    onClick={() =>
                                        setOpenMenuFor((prev) =>
                                            prev === reply.id ? null : reply.id
                                        )
                                    }
                                    className="p-1 rounded hover:bg-gray-100">
                                    <MoreVertical size={14} />
                                </button>
                                {openMenuFor === reply.id && (
                                    <div className="absolute right-0 mt-2 w-36 bg-white border border-gray-200 rounded-md shadow z-20">
                                        <button
                                            className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2 ${
                                                reply.author.id !== CURRENT_USER_ID
                                                    ? "text-gray-300"
                                                    : ""
                                            }`}
                                            onClick={() => {
                                                if (reply.author.id !== CURRENT_USER_ID) return;
                                                onEdit(
                                                    parentId ? "nested" : "reply",
                                                    postId,
                                                    parentId || reply.id, 
                                                    parentId ? reply.id : null 
                                                )
                                            }}
                                            disabled={reply.author.id !== CURRENT_USER_ID}>
                                            <Edit2 size={14} /> Edit
                                        </button>
                                        <button
                                            className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2 ${
                                                reply.author.id !== CURRENT_USER_ID
                                                    ? "text-gray-300"
                                                    : "text-red-600"
                                            }`}
                                            onClick={() => {
                                                if (reply.author.id !== CURRENT_USER_ID) return;
                                                if (parentId) {
                                                    onDelete("nested", postId, parentId, reply.id);
                                                } else {
                                                    onDelete("reply", postId, reply.id);
                                                }
                                            }}
                                            disabled={reply.author.id !== CURRENT_USER_ID}>
                                            <Trash2 size={14} /> Delete
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Text */}
                        {reply.editing ? (
                            <InlineEditor
                                initial={reply.text}
                                onCancel={() => {
                                    if (parentId) {
                                        handleEdit("nested", postId, parentId, reply.id);
                                    } else {
                                        handleEdit("reply", postId, reply.id);
                                    }
                                }}
                                onSave={(val) => {
                                    if (parentId) {
                                        handleEdit("nested", postId, parentId, reply.id, val);
                                    } else {
                                        handleEdit("reply", postId, reply.id, null, val);
                                    }
                                }}
                            />
                        ) : (
                            <>
                                <p
                                    className="mt-1 text-sm text-gray-800"
                                    dangerouslySetInnerHTML={{
                                        __html: mentionizeText(reply.text),
                                    }}
                                />
                                {reply.attachments?.length > 0 && (
                                    <div className="mt-2">
                                        {reply.attachments.map((a) =>
                                            a.type === "image" ? (
                                                <img
                                                    key={a.id}
                                                    src={a.url}
                                                    alt={a.name}
                                                    className="w-full max-w-xs rounded-lg border border-gray-200"
                                                />
                                            ) : (
                                                <div key={a.id} className="text-sm">
                                                    {a.name}
                                                </div>
                                            )
                                        )}
                                    </div>
                                )}
                            </>
                        )}

                        {/* Reactions */}
                        <div className="mt-2 flex items-center gap-2">
                            {reply.reactions.map((r) => (
                                <button
                                    key={r.emoji}
                                    onClick={() => onToggleReaction(r.emoji)}
                                    className={`flex items-center gap-1 px-2 py-0.5 rounded-md border text-xs transition-all duration-300 ${
                                        r.me
                                            ? "bg-sky-100 border-sky-300"
                                            : "border-gray-200 hover:bg-gray-50"
                                    }`}>
                                    {r.emoji === "❤️" ? (
                                        <LoveReaction active={r.me} />
                                    ) : r.emoji === "👍" ? (
                                        <LikeReaction active={r.me} />
                                    ) : r.emoji === "🎉" ? (
                                        <PartyReaction active={r.me} />
                                    ) : r.emoji === "🔥" ? (
                                        <FireReaction active={r.me} />
                                    ) : r.emoji === "😂" ? (
                                        <LaughReaction active={r.me} />
                                    ) : (
                                        <span>{r.emoji}</span>
                                    )}
                                    <span>{r.count}</span>
                                </button>
                            ))}

                            <button
                                onClick={(e) =>
                                    openReactionPicker(e, {
                                        type: parentId ? "nested" : "reply",
                                        postId,
                                        replyId: parentId || reply.id,
                                        nestedId: parentId ? reply.id : null,
                                    })
                                }
                                className="p-1 rounded-md hover:bg-gray-100"
                                title="Add reaction">
                                <Smile size={14} />
                            </button>

                            <button
                                onClick={() => setShowReplyBox((s) => !s)}
                                className="text-xs text-blue-600 hover:underline">
                                Reply
                            </button>
                        </div>

                        {/* Recursive Nested Replies */}
                        {reply.replies?.length > 0 && (
                            <div className="mt-3 ml-4 space-y-3">
                                {reply.replies.map((nr) => (
                                    <ReplyCard
                                        key={nr.id}
                                        reply={nr}
                                        postId={postId}
                                        parentId={reply.id}
                                        onDelete={onDelete}
                                        onEdit={onEdit}
                                        onToggleReaction={(emoji) =>{
                                        toggleReaction(
                                                { type: "nested", postId, replyId: reply.id, nestedId: nr.id },
                                                emoji
                                            )
                                        }}
                                        onAddNested={onAddNested}
                                        openMenuFor={openMenuFor}
                                        setOpenMenuFor={setOpenMenuFor}
                                        registerReplyRef={registerReplyRef}
                                        scrollToReply={scrollToReply}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Nested Reply Input */}
                        {showReplyBox && (
                            <div className="mt-3">
                                <textarea
                                    rows={2}
                                    className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
                                    placeholder={`Reply to ${reply.author.name}…`}
                                    value={nestedText}
                                    onChange={(e) => setNestedText(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" && !e.shiftKey) {
                                            e.preventDefault();
                                            handleSendReply();
                                        }
                                    }}
                                />
                                <div className="mt-2 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <label className="inline-flex items-center gap-2 cursor-pointer text-gray-500 hover:text-gray-700">
                                            <Paperclip size={14} />
                                            <input
                                                ref={nestedFileRef}
                                                type="file"
                                                className="hidden"
                                                onChange={(e) =>
                                                    setNestedFile(e.target.files?.[0] ?? null)
                                                }
                                            />
                                        </label>
                                        {nestedFile && (
                                            <span className="text-xs text-gray-600">
                                                {nestedFile.name}
                                            </span>
                                        )}
                                    </div>
                                    <button
                                        className="px-3 py-1 rounded-md bg-sky-600 text-white text-sm hover:bg-sky-500"
                                        onClick={handleSendReply}>
                                        Send
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    });

    // mentionize tags & mentions for display
    const mentionizeText = (text) => {
        if (!text) return "";
        const tagRx = /#([A-Za-z0-9_.-]+)/g;
        const atRx = /@([A-Za-z0-9_.-]+)/g;
        return text.replace(tagRx, '<span class="text-sky-600 font-medium">#$1</span>').replace(atRx, '<span class="text-sky-600 font-medium">@$1</span>');
    };

    // UI-level composer file handling
    const handleComposerFileChange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) {
            setComposerFile(null);
            return;
        }

        if (!(file instanceof Blob)) {
            console.warn("Invalid file type selected:", file);
            return;
        }

        // Store actual File for later use
        setComposerFile(file);
    };


    // Render
    return (
        <div className="mx-auto p-4 bg-white text-gray-900 rounded-xl max-h-[100vh] border border-gray-100 shadow-sm">
            {/* Conversation header */}
            <div className='flex items-center justify-between py-1 border-b border-gray-200 mb-2'>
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
                            <div className='text-xs text-gray-500 truncate max-w-[200px]'>
                                {selectedChat.members
                                    ?.map((m) => m.name)
                                    .join(", ") || "No members"}
                            </div>
                        </div>
                        <div className={` capitalize border border-green-200 inline-block px-3 py-1 text-xs font-semibold rounded-full bg-sky-100 text-sky-800`}>
                            {selectedChat.type}
                        </div>
                    </div>
                </div>
                <CloseIcon className='cursor-pointer text-gray-500' onClick={onClose} />
            </div>

            {/* Feed - scrollable */}
            <main ref={feedRef} className="space-y-4 max-h-[58vh] overflow-y-auto pr-2">
                {posts.length === 0 && <div className="text-center text-gray-500">No posts yet — be the first to post!</div>}
                {posts.map((p) => <PostCard key={p.id} post={p} />)}
            </main>

            {/* Composer at bottom */}
            <div className="mt-4 card p-4 rounded-lg border border-gray-200 bg-gray-50">
                <div className="flex items-start gap-3">
                    <img src="https://i.pravatar.cc/64?img=12" alt="you" className="h-10 w-10 rounded-full" />
                    <div className="flex-1">
                        <textarea rows={3} className="w-full rounded-md border border-gray-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
                            placeholder="Write a new message… Use / for commands"
                            value={composerText} onChange={(e) => setComposerText(e.target.value)}
                            onKeyDown={(e) => {
                                if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                                    createPost();
                                }
                            }}/>
                        <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <label className="inline-flex items-center gap-2 cursor-pointer text-gray-500 hover:text-gray-700">
                                    <Paperclip size={16} />
                                    <input ref={composerFileRef} type="file" className="hidden" onChange={handleComposerFileChange} />
                                </label>
                                {composerFile && <div className="text-sm text-gray-600">{composerFile.name}</div>}
                            </div>
                            <div className="flex items-center justify-end gap-3 mt-2">
                                <div className="relative">
                                    <select
                                        value={composerPostType}
                                        onChange={(e) => setComposerPostType(e.target.value)}
                                        className="appearance-none border outline-none border-gray-300 text-gray-700 rounded-lg text-sm pl-9 pr-8 py-2 bg-white shadow-sm focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition-all duration-150">
                                        <option value="normal">Normal</option>
                                        <option value="announcement">Announcement</option>
                                    </select>

                                    {/* Icon inside the select (dynamic based on type) */}
                                    <div className="absolute left-2.5 top-2.5 text-gray-500 pointer-events-none">
                                        {composerPostType === "announcement" ? (
                                            <Megaphone size={16} strokeWidth={1.75} />
                                        ) : (
                                            <MessageSquare size={16} strokeWidth={1.75} />
                                        )}
                                    </div>

                                    {/* Chevron icon */}
                                    <ChevronDown
                                        size={16}
                                        strokeWidth={1.75}
                                        className="absolute right-2 top-2.5 text-gray-400 pointer-events-none"
                                    />
                                </div>

                                <button
                                    onClick={createPost}
                                    className="px-4 py-2 rounded-lg bg-sky-600 text-white text-sm font-medium shadow hover:bg-sky-500 active:scale-[0.98] transition-transform duration-150 flex items-center gap-2">
                                    <MessageSquare size={16} strokeWidth={1.75} />
                                    Post
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Reaction picker popover */}
            {reactionPicker.visible && reactionPicker.anchorRect && (
                <div ref={reactionPickerRef} className="fixed z-50 rounded-xl border border-gray-200 bg-white p-2 shadow"
                    style={{ left: reactionPicker.anchorRect.left, top: reactionPicker.anchorRect.bottom + 8 + window.scrollY }}>
                    <div className="grid grid-cols-6 gap-1">
                        {REACTIONS.map((emo) => (
                            <button key={emo} onClick={() => toggleReaction(reactionPicker.target, emo)} className="px-2 py-1 rounded hover:bg-gray-100">
                                {emo}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
