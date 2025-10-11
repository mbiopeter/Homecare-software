import React, { useEffect, useRef, useState } from "react";
import {
    MoreVertical,
    Paperclip,
    Send,
    Trash2,
    Edit2,
    Image as ImageIcon,
    Heart,
    Smile,
} from "lucide-react";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CloseIcon from '@mui/icons-material/Close';

export default function GroupChart({
    setShowConversation,
    selectedChat,
    onClose
}) {
    // Current "logged-in" user id (as requested)
    const CURRENT_USER_ID = "efuigreuig";

    // Feed state
    const [posts, setPosts] = useState([]);
    // Controls for reaction picker popover
    const [reactionPicker, setReactionPicker] = useState({ visible: false, anchorRect: null, target: null });
    // Manage which "more" menu is open (id string)
    const [openMenuFor, setOpenMenuFor] = useState(null);
    // Track which posts have comments expanded (default: collapsed)
    const [commentsOpen, setCommentsOpen] = useState({});
    // Composer state (bottom)
    const [composerText, setComposerText] = useState("");
    const [composerFile, setComposerFile] = useState(null);
    const composerFileRef = useRef(null);
    // Reaction options
    const REACTIONS = ["👍", "❤️", "🎉", "🔥", "😂", "✅"];
    // Refs for popover
    const reactionPickerRef = useRef(null);

    // Initialize with demo post (similar to original HTML)
    useEffect(() => {
        const demo = {
            id: "p_42",
            author: { id: "u_ava", name: "Ava Nguyen", avatar: "https://i.pravatar.cc/64?img=5", role: "Admin", online: true },
            createdAt: new Date("2025-10-10T09:05:00-07:00").toISOString(),
            text: "Launch plan for #v2.6 is ready. Please review the checklist below and drop feedback. Also tagging @Design and @QA for sign-off.",
            checklist: [
                "Finalize hero animation & empty states",
                "Data migration window: Sat 22:00-23:00",
                "Draft status page copy",
            ],
            attachments: [
                { id: "att_1", name: "mockup.png", url: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=800&auto=format&fit=crop", type: "image" },
            ],
            reactions: [
                { emoji: "👍", count: 3, me: false },
                { emoji: "❤️", count: 1, me: false },
                { emoji: "🎉", count: 0, me: false },
            ],
            replies: [
                {
                    id: "r_1",
                    author: { id: "u_leo", name: "Leo Park", avatar: "https://i.pravatar.cc/64?img=15" },
                    createdAt: new Date("2025-10-10T09:12:00-07:00").toISOString(),
                    text: "Looks good. I can take the status page copy. Also @QA please confirm migration tests.",
                    attachments: [],
                    reactions: [{ emoji: "👍", count: 2, me: false }],
                    replies: [],
                },
                {
                    id: "r_2",
                    author: { id: "u_maya", name: "Maya Singh", avatar: "https://i.pravatar.cc/64?img=8" },
                    createdAt: new Date("2025-10-10T09:16:00-07:00").toISOString(),
                    text: "Shared the empty states draft👇",
                    attachments: [
                        { id: "att_2", name: "empties.png", url: "https://images.unsplash.com/photo-1529336953121-c6b8c5b61f5f?q=80&w=1200&auto=format&fit=crop", type: "image" },
                    ],
                    reactions: [],
                    replies: [],
                },
            ],
        };

        setPosts([demo]);
        setCommentsOpen({ [demo.id]: false }); // collapsed by default
    }, []);

    // Utility: format time
    const fmtTime = (iso) => {
        try {
            return new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
        } catch {
            return "";
        }
    };

    // Create preview object for local file
    const previewFile = (file) => {
        if (!file) return null;
        return { id: "local_" + Math.random().toString(36).slice(2), name: file.name, url: URL.createObjectURL(file), type: file.type.startsWith("image") ? "image" : "file" };
    };

    // Toggle comment visibility for a post
    const toggleComments = (postId) => {
        setCommentsOpen((prev) => ({ ...prev, [postId]: !prev[postId] }));
    };

    // Create a new post (composer is at bottom)
    const handleCreatePost = () => {
        if (!composerText.trim() && !composerFile) return;
        const p = {
            id: "p_" + Math.random().toString(36).slice(2),
            author: { id: CURRENT_USER_ID, name: "You", avatar: "https://i.pravatar.cc/64?img=12", role: "Member", online: true },
            createdAt: new Date().toISOString(),
            text: composerText,
            checklist: [],
            attachments: composerFile ? [previewFile(composerFile)] : [],
            reactions: [],
            replies: [],
        };
        setPosts((prev) => [p, ...prev]);
        setCommentsOpen((prev) => ({ ...prev, [p.id]: false }));
        setComposerText("");
        setComposerFile(null);
        if (composerFileRef.current) composerFileRef.current.value = "";
    };

    // Delete post or reply — only allowed if current user is author (enforced at UI but also double-checked here)
    const handleDelete = (type, postId, replyId = null, nestedId = null) => {
        if (type === "post") {
            setPosts((prev) => prev.filter((p) => p.id !== postId));
            const copy = { ...commentsOpen };
            delete copy[postId];
            setCommentsOpen(copy);
        } else if (type === "reply") {
            setPosts((prev) => prev.map((p) => {
                if (p.id !== postId) return p;
                return { ...p, replies: p.replies.filter((r) => r.id !== replyId) };
            }));
        } else if (type === "nested") {
            // nested replies are kept under reply.replies
            setPosts((prev) => prev.map((p) => {
                if (p.id !== postId) return p;
                return {
                    ...p,
                    replies: p.replies.map((r) => r.id === replyId ? { ...r, replies: r.replies.filter((nr) => nr.id !== nestedId) } : r),
                };
            }));
        }
        setOpenMenuFor(null);
    };

    // Toggle edit mode or commit edits (for posts and replies). Only allow commit if authored by current user.
    const handleEdit = (type, postId, replyId = null, nestedId = null, newText = null) => {
        if (newText === null) {
            // toggle editing flag
            setPosts((prev) => prev.map((p) => {
                if (p.id !== postId) return p;
                if (type === "post") return { ...p, editing: !p.editing };
                if (type === "reply") return { ...p, replies: p.replies.map((r) => r.id === replyId ? { ...r, editing: !r.editing } : r) };
                if (type === "nested") return { ...p, replies: p.replies.map((r) => r.id === replyId ? { ...r, replies: r.replies.map((nr) => nr.id === nestedId ? { ...nr, editing: !nr.editing } : nr) } : r) };
                return p;
            }));
        } else {
            // commit edit
            setPosts((prev) => prev.map((p) => {
                if (p.id !== postId) return p;
                if (type === "post") return { ...p, text: newText, editing: false };
                if (type === "reply") return { ...p, replies: p.replies.map((r) => r.id === replyId ? { ...r, text: newText, editing: false } : r) };
                if (type === "nested") return {
                    ...p,
                    replies: p.replies.map((r) => r.id === replyId ? { ...r, replies: r.replies.map((nr) => nr.id === nestedId ? { ...nr, text: newText, editing: false } : nr) } : r),
                };
                return p;
            }));
        }
        setOpenMenuFor(null);
    };

    // Toggle reaction for post/reply/nested
    const toggleReaction = (target, emoji) => {
        if (target.type === "post") {
            setPosts((prev) => prev.map((p) => {
                if (p.id !== target.postId) return p;
                const reactions = Array.isArray(p.reactions) ? [...p.reactions] : [];
                const idx = reactions.findIndex((r) => r.emoji === emoji);
                if (idx >= 0) {
                    const rx = { ...reactions[idx] };
                    if (rx.me) {
                        rx.count = Math.max(0, rx.count - 1);
                        rx.me = false;
                    } else {
                        rx.count += 1;
                        rx.me = true;
                    }
                    reactions[idx] = rx;
                } else {
                    reactions.push({ emoji, count: 1, me: true });
                }
                return { ...p, reactions };
            }));
        } else if (target.type === "reply") {
            setPosts((prev) => prev.map((p) => {
                if (p.id !== target.postId) return p;
                return {
                    ...p,
                    replies: p.replies.map((r) => {
                        if (r.id !== target.replyId) return r;
                        const reactions = Array.isArray(r.reactions) ? [...r.reactions] : [];
                        const idx = reactions.findIndex((x) => x.emoji === emoji);
                        if (idx >= 0) {
                            const rx = { ...reactions[idx] };
                            if (rx.me) {
                                rx.count = Math.max(0, rx.count - 1);
                                rx.me = false;
                            } else {
                                rx.count = rx.count + 1;
                                rx.me = true;
                            }
                            reactions[idx] = rx;
                        } else {
                            reactions.push({ emoji, count: 1, me: true });
                        }
                        return { ...r, reactions };
                    }),
                };
            }));
        } else if (target.type === "nested") {
            setPosts((prev) => prev.map((p) => {
                if (p.id !== target.postId) return p;
                return {
                    ...p,
                    replies: p.replies.map((r) => {
                        if (r.id !== target.replyId) return r;
                        return {
                            ...r,
                            replies: r.replies.map((nr) => {
                                if (nr.id !== target.nestedId) return nr;
                                const reactions = Array.isArray(nr.reactions) ? [...nr.reactions] : [];
                                const idx = reactions.findIndex((x) => x.emoji === emoji);
                                if (idx >= 0) {
                                    const rx = { ...reactions[idx] };
                                    if (rx.me) {
                                        rx.count = Math.max(0, rx.count - 1);
                                        rx.me = false;
                                    } else {
                                        rx.count = rx.count + 1;
                                        rx.me = true;
                                    }
                                    reactions[idx] = rx;
                                } else {
                                    reactions.push({ emoji, count: 1, me: true });
                                }
                                return { ...nr, reactions };
                            }),
                        };
                    }),
                };
            }));
        }
        setReactionPicker({ visible: false, anchorRect: null, target: null });
    };

    // Add reply to post or reply (nested one level)
    const addReplyTo = (postId, parentReplyId = null, text = "", file = null) => {
        if (!text.trim() && !file) return;
        const att = file ? [previewFile(file)] : [];
        const newReply = {
            id: "r_" + Math.random().toString(36).slice(2),
            author: { id: CURRENT_USER_ID, name: "You", avatar: "https://i.pravatar.cc/64?img=12" },
            createdAt: new Date().toISOString(),
            text,
            attachments: att,
            reactions: [],
            replies: [],
        };
        setPosts((prev) => prev.map((p) => {
            if (p.id !== postId) return p;
            if (!parentReplyId) {
                return { ...p, replies: [...p.replies, newReply] };
            } else {
                return {
                    ...p,
                    replies: p.replies.map((r) => r.id === parentReplyId ? { ...r, replies: [...r.replies, newReply] } : r),
                };
            }
        }));
        setOpenMenuFor(null);
    };

    // Open reaction picker anchored to element
    const openReactionPicker = (e, target) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setReactionPicker({ visible: true, anchorRect: rect, target });
    };

    // Close pickers/menus on outside click
    useEffect(() => {
        const onDocClick = (ev) => {
            // close "more" menus if clicked outside
            if (!ev.target.closest?.("[data-more]")) {
                setOpenMenuFor(null);
            }
            // reaction picker close if outside
            if (reactionPicker.visible && reactionPickerRef.current && !reactionPickerRef.current.contains(ev.target)) {
                setReactionPicker({ visible: false, anchorRect: null, target: null });
            }
        };
        document.addEventListener("click", onDocClick);
        return () => document.removeEventListener("click", onDocClick);
    }, [reactionPicker]);

    // Inline editor component (simple)
    const InlineEditor = ({ initial, onCancel, onSave }) => {
        const [val, setVal] = useState(initial || "");
        const taRef = useRef(null);
        useEffect(() => { taRef.current?.focus(); }, []);
        return (
            <div className="mt-2">
                <textarea
                    ref={taRef}
                    className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
                    rows={3}
                    value={val}
                    onChange={(e) => setVal(e.target.value)}
                />
                <div className="mt-2 flex gap-2">
                    <button
                        className="px-3 py-1 rounded-md bg-sky-600 text-white text-sm hover:bg-sky-500"
                        onClick={() => onSave(val)}>
                        Save
                    </button>
                    <button
                        className="px-3 py-1 rounded-md border border-gray-300 text-sm"
                        onClick={() => onCancel()}>
                        Cancel
                    </button>
                </div>
            </div>
        );
    };

    // PostCard component
    const PostCard = ({ post }) => {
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
                            <div className="flex flex-row gap-1 items-center">
                                <span className="h-2 w-2 rounded-full bg-[#2eb85c]"></span>
                                <span className="text-sm">Online</span>
                            </div>
                        </div>
                    </div>

                    <div className="relative" data-more>
                        <button
                            onClick={() => setOpenMenuFor((prev) => (prev === post.id ? null : post.id))}
                            className="p-2 rounded-full hover:bg-gray-100"
                            aria-label="More"
                        >
                            <MoreVertical size={16} />
                        </button>

                        {openMenuFor === post.id && (
                            <div className="absolute right-0 mt-2 w-36 bg-white border border-gray-200 rounded-md shadow z-20">
                                <button
                                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                                    onClick={() => {
                                        if (post.author.id !== CURRENT_USER_ID) return;
                                        handleEdit("post", post.id);
                                    }}
                                    disabled={post.author.id !== CURRENT_USER_ID}
                                >
                                    <Edit2 size={14} /> Edit
                                </button>
                                <button
                                    className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2 ${post.author.id !== CURRENT_USER_ID ? "text-gray-300" : "text-red-600"}`}
                                    onClick={() => {
                                        if (post.author.id !== CURRENT_USER_ID) return;
                                        handleDelete("post", post.id);
                                    }}
                                    disabled={post.author.id !== CURRENT_USER_ID}
                                >
                                    <Trash2 size={14} /> Delete
                                </button>
                            </div>
                        )}
                    </div>
                </header>

                <section className="mt-3">
                    {post.editing ? (
                        <InlineEditor
                            initial={post.text}
                            onCancel={() => handleEdit("post", post.id)}
                            onSave={(val) => handleEdit("post", post.id, null, null, val)}
                        />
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
                                            <div key={a.id} className="rounded-lg border border-gray-200 px-3 py-2">
                                                <div className="text-sm font-medium">{a.name}</div>
                                            </div>
                                        )
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </section>

                <footer className="mt-4">
                    <div className="flex items-center gap-2 flex-wrap">
                        {post.reactions.map((r) => (
                            <button
                                key={r.emoji}
                                onClick={() => toggleReaction({ type: "post", postId: post.id }, r.emoji)}
                                className={`flex items-center gap-1 px-2 py-1 rounded-md border text-sm ${r.me ? "bg-sky-100 border-sky-300" : "border-gray-200"}`}
                            >
                                <span>{r.emoji}</span>
                                <span className="text-xs">{r.count}</span>
                            </button>
                        ))}

                        <button
                            onClick={(e) => openReactionPicker(e, { type: "post", postId: post.id })}
                            className="p-1 rounded-md hover:bg-gray-100"
                            title="Add reaction"
                        >
                            <Smile size={16} />
                        </button>

                        <button
                            className="px-2 py-1 rounded-md border border-gray-200 text-sm"
                            onClick={() => {
                                // toggle comments open so user can see reply box quickly
                                setCommentsOpen((prev) => ({ ...prev, [post.id]: true }));
                                const el = document.getElementById(`reply-input-${post.id}`);
                                el?.focus();
                            }}
                        >
                            Reply
                        </button>

                        <button
                            className="ml-auto text-xs text-gray-500 hover:underline"
                            onClick={() => toggleComments(post.id)}
                        >
                            {commentsOpen[post.id] ? `Hide comments (${post.replies.length})` : `Show comments (${post.replies.length})`}
                        </button>
                    </div>

                    {/* Replies list (hidden by default) */}
                    {commentsOpen[post.id] && (
                        <div className="mt-4 space-y-3">
                            {post.replies.length === 0 && <div className="text-sm text-gray-500">No replies yet</div>}
                            {post.replies.map((r) => (
                                <ReplyCard
                                    key={r.id}
                                    reply={r}
                                    postId={post.id}
                                    onDelete={(replyId) => handleDelete("reply", post.id, replyId)}
                                    onEdit={(replyId) => handleEdit("reply", post.id, replyId)}
                                    onToggleReaction={(emoji) => toggleReaction({ type: "reply", postId: post.id, replyId: r.id }, emoji)}
                                    onAddNested={(text, file) => addReplyTo(post.id, r.id, text, file)}
                                    openMenuFor={openMenuFor}
                                    setOpenMenuFor={setOpenMenuFor}
                                />
                            ))}

                            {/* Reply composer for post */}
                            <div className="mt-4 border-t border-gray-100 pt-3">
                                <div className="flex items-start gap-3">
                                    <img src="https://i.pravatar.cc/64?img=12" alt="you" className="h-8 w-8 rounded-full" />
                                    <div className="flex-1">
                                        <textarea
                                            id={`reply-input-${post.id}`}
                                            className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
                                            rows={2}
                                            placeholder="Write a reply… Use @ to mention"
                                            value={replyText}
                                            onChange={(e) => setReplyText(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter" && !e.shiftKey) {
                                                    e.preventDefault();
                                                    addReplyTo(post.id, null, replyText, replyFile);
                                                    setReplyText("");
                                                    setReplyFile(null);
                                                    if (replyFileRef.current) replyFileRef.current.value = "";
                                                }
                                            }}
                                        />
                                        <div className="mt-2 flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <label className="inline-flex items-center gap-2 cursor-pointer text-gray-500 hover:text-gray-700">
                                                    <Paperclip size={16} />
                                                    <input ref={replyFileRef} type="file" className="hidden" onChange={(e) => setReplyFile(e.target.files?.[0] ?? null)} />
                                                </label>
                                                {replyFile && <div className="text-sm text-gray-600">{replyFile.name}</div>}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    className="p-2 rounded-md hover:bg-gray-100"
                                                    onClick={() => {
                                                        addReplyTo(post.id, null, replyText, replyFile);
                                                        setReplyText("");
                                                        setReplyFile(null);
                                                        if (replyFileRef.current) replyFileRef.current.value = "";
                                                    }}
                                                >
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
    };

    // ReplyCard component (single reply; supports nested replies)
    const ReplyCard = ({ reply, postId, onDelete, onEdit, onToggleReaction, onAddNested, openMenuFor, setOpenMenuFor }) => {
        const [showReplyBox, setShowReplyBox] = useState(false);
        const [nestedText, setNestedText] = useState("");
        const [nestedFile, setNestedFile] = useState(null);
        const nestedFileRef = useRef(null);

        return (
            <div className="pl-4 border-l border-gray-100">
                <div className="flex items-start gap-3">
                    <img src={reply.author.avatar} alt={reply.author.name} className="h-8 w-8 rounded-full" />
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-sm font-medium text-gray-900">{reply.author.name}</div>
                                <div className="text-xs text-gray-400">{fmtTime(reply.createdAt)}</div>
                            </div>
                            <div className="relative" data-more>
                                <button
                                    onClick={() => setOpenMenuFor((prev) => (prev === reply.id ? null : reply.id))}
                                    className="p-1 rounded hover:bg-gray-100">
                                    <MoreVertical size={14} />
                                </button>
                                {openMenuFor === reply.id && (
                                    <div className="absolute right-0 mt-2 w-36 bg-white border border-gray-200 rounded-md shadow z-20">
                                        <button
                                            className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2 ${reply.author.id !== CURRENT_USER_ID ? "text-gray-300" : ""}`}
                                            onClick={() => {
                                                if (reply.author.id !== CURRENT_USER_ID) return;
                                                onEdit(reply.id);
                                            }}
                                            disabled={reply.author.id !== CURRENT_USER_ID}
                                        >
                                            <Edit2 size={14} /> Edit
                                        </button>
                                        <button
                                            className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2 ${reply.author.id !== CURRENT_USER_ID ? "text-gray-300" : "text-red-600"}`}
                                            onClick={() => {
                                                if (reply.author.id !== CURRENT_USER_ID) return;
                                                onDelete(reply.id);
                                            }}
                                            disabled={reply.author.id !== CURRENT_USER_ID}
                                        >
                                            <Trash2 size={14} /> Delete
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {reply.editing ? (
                            <InlineEditor
                                initial={reply.text}
                                onCancel={() => handleEdit("reply", postId, reply.id)}
                                onSave={(val) => handleEdit("reply", postId, reply.id, null, val)}
                            />
                        ) : (
                            <>
                                <p className="mt-1 text-sm text-gray-800" dangerouslySetInnerHTML={{ __html: mentionizeText(reply.text) }} />
                                {reply.attachments && reply.attachments.length > 0 && (
                                    <div className="mt-2">
                                        {reply.attachments.map((a) => (
                                            a.type === "image" ? (
                                                <img key={a.id} src={a.url} alt={a.name} className="w-full max-w-xs rounded-lg border border-gray-200" />
                                            ) : (
                                                <div key={a.id} className="text-sm">{a.name}</div>
                                            )
                                        ))}
                                    </div>
                                )}
                            </>
                        )}

                        <div className="mt-2 flex items-center gap-2">
                            {reply.reactions.map((r) => (
                                <button
                                    key={r.emoji}
                                    onClick={() => onToggleReaction(r.emoji)}
                                    className={`flex items-center gap-1 px-2 py-0.5 rounded-md border text-xs ${r.me ? "bg-sky-100 border-sky-300" : "border-gray-200"}`}>
                                    <span>{r.emoji}</span>
                                    <span>{r.count}</span>
                                </button>
                            ))}

                            <button
                                onClick={(e) => openReactionPicker(e, { type: "reply", postId, replyId: reply.id })}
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

                        {/* nested replies */}
                        {reply.replies && reply.replies.length > 0 && (
                            <div className="mt-3 ml-4 space-y-3">
                                {reply.replies.map((nr) => (
                                    <div key={nr.id}>
                                        <div className="text-sm font-medium">{nr.author.name}</div>
                                        <p className="text-sm" dangerouslySetInnerHTML={{ __html: mentionizeText(nr.text) }} />
                                        <div className="text-xs text-gray-400">{fmtTime(nr.createdAt)}</div>
                                        <div className="mt-2 flex items-center gap-2">
                                            {nr.reactions?.map((rx) => (
                                                <button key={rx.emoji} className="text-xs px-2 py-0.5 border rounded">{rx.emoji} {rx.count}</button>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {showReplyBox && (
                            <div className="mt-3">
                                <textarea
                                    className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
                                    rows={2}
                                    placeholder={`Reply to ${reply.author.name}…`}
                                    value={nestedText}
                                    onChange={(e) => setNestedText(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" && !e.shiftKey) {
                                            e.preventDefault();
                                            onAddNested(nestedText, nestedFile);
                                            setNestedText("");
                                            setNestedFile(null);
                                            if (nestedFileRef.current) nestedFileRef.current.value = "";
                                            setShowReplyBox(false);
                                        }
                                    }}
                                />
                                <div className="mt-2 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <label className="inline-flex items-center gap-2 cursor-pointer text-gray-500 hover:text-gray-700">
                                            <Paperclip size={14} className="text-sky-600"/>
                                            <input ref={nestedFileRef} type="file" className="hidden" onChange={(e) => setNestedFile(e.target.files?.[0] ?? null)} />
                                        </label>
                                        {nestedFile && <span className="text-xs text-gray-600">{nestedFile.name}</span>}
                                    </div>
                                    <button
                                        className="px-3 py-1 rounded-md bg-sky-600 text-white text-sm hover:bg-sky-500"
                                        onClick={() => {
                                            onAddNested(nestedText, nestedFile);
                                            setNestedText("");
                                            setNestedFile(null);
                                            if (nestedFileRef.current) nestedFileRef.current.value = "";
                                            setShowReplyBox(false);
                                        }}>
                                        Send
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    // mentionize simple text -> HTML (tags & mentions)
    const mentionizeText = (text) => {
        if (!text) return "";
        const tagRx = /#([A-Za-z0-9_.-]+)/g;
        const atRx = /@([A-Za-z0-9_.-]+)/g;
        return text.replace(tagRx, '<span class="text-sky-600 font-medium">#$1</span>').replace(atRx, '<span class="text-sky-600 font-medium">@$1</span>');
    };

    return (
        <div className="w-full mx-auto p-4 bg-white text-gray-900 rounded-xl border border-gray-100 shadow-sm">
            {/* Conversation header */}
            <div className='flex items-center justify-between px-2 py-2 border-b border-b-gray-200 mb-2 '>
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
                            <div className='text-xs text-gray-500'>132 members</div>
                        </div>
                    </div>
                </div>
                <CloseIcon className='cursor-pointer text-gray-500' onClick={onClose} />
            </div>
            {/* Feed - scrollable */}
            <main className="space-y-4 max-h-[65vh] overflow-y-auto pr-2">
                {posts.length === 0 && <div className="text-center text-gray-500">No posts yet — be the first to post!</div>}
                {posts.map((p) => <PostCard key={p.id} post={p} />)}
            </main>

            {/* Composer placed at the bottom */}
            <div className="mt-4 card p-4 rounded-lg border border-gray-200 bg-gray-50">
                <div className="flex items-start gap-3">
                    <img src="https://i.pravatar.cc/64?img=12" alt="you" className="h-10 w-10 rounded-full" />
                    <div className="flex-1">
                        <textarea
                            className="w-full rounded-md border border-gray-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
                            rows={3}
                            placeholder="Write a new message… Use / for commands"
                            value={composerText}
                            onChange={(e) => setComposerText(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" && e.metaKey) {
                                    // Post on Cmd/Ctrl+Enter
                                    handleCreatePost();
                                }
                            }}
                        />
                        <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <label className="inline-flex items-center gap-2 cursor-pointer text-gray-500 hover:text-gray-700">
                                    <Paperclip size={16} />
                                    <input ref={composerFileRef} type="file" className="hidden" onChange={(e) => setComposerFile(e.target.files?.[0] ?? null)} />
                                </label>
                                {composerFile && <div className="text-sm text-gray-600">{composerFile.name}</div>}
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="px-3 py-1 rounded-md bg-sky-600 text-white text-sm hover:bg-sky-500" onClick={handleCreatePost}>
                                    Post
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Reaction picker popover */}
            {reactionPicker.visible && reactionPicker.anchorRect && (
                <div
                    ref={reactionPickerRef}
                    className="fixed z-50 rounded-xl border border-gray-200 bg-white p-2 shadow"
                    style={{
                        left: reactionPicker.anchorRect.left,
                        top: reactionPicker.anchorRect.bottom + 8 + window.scrollY,
                    }}
                >
                    <div className="grid grid-cols-6 gap-1">
                        {REACTIONS.map((emo) => (
                            <button
                                key={emo}
                                onClick={() => toggleReaction(reactionPicker.target, emo)}
                                className="px-2 py-1 rounded hover:bg-gray-100"
                            >
                                {emo}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
