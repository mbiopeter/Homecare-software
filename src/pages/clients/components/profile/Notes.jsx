import axios from "axios";
import React ,{ useCallback, useState , useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";

const ClientNotes = () => {
    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');
    const {clientId} = useParams();

    const [loading, setLoading] = useState(false);

    const categoryOptions = [
        { value: "general", label: "General" },
        { value: "performance", label: "Performance" },
        { value: "scheduling", label: "Scheduling" },
        { value: "clinical", label: "Clinical" },
        { value: "behavior", label: "Behavior / Risk" },
    ];

    const visibilityOptions = [
        { value: "internal", label: "Internal only" },
        { value: "shareable", label: "Shareable with client-facing team (non-client)" },
    ];

    const formatDateTime = (iso) => {
        const d = new Date(iso);
        return d.toLocaleString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit"
        });
    };

    const getCategoryLabel = (category) => {
        return categoryOptions.find(o => o.value === category)?.label || 'General';
    };

    const getVisibilityLabel = (visibility) => {
        return visibilityOptions.find(o => o.value === visibility)?.label || 'Internal only';
    };

    // Custom hook for debouncing search input
    const useDebounce = (value, delay) => {
        const [debouncedValue, setDebouncedValue] = useState(value);
        React.useEffect(() => {
            const handler = setTimeout(() => {
                setDebouncedValue(value);
            }, delay);
            return () => {
                clearTimeout(handler);
            };
        }, [value, delay]);
        return debouncedValue;
    };


    // --- State Management ---
    const [notes, setNotes] = useState([]);


    const fetchCaregiverNotes = async () => {
        setLoading(true);
        try {
            const res = await handleFetchSpecificDetails(clientId, "caregiverProfileNotes");
            const rawNotes = res[0].caregiverProfileNotes || [];

            const formattedNotes = rawNotes.map(n => ({
                id: n.caregiverProfileNoteId,
                title: n.noteTitle,
                body: n.noteBody,
                category: n.category,
                visibility: n.visibility,
                author: n.createdBy || "Unknown",
                createdAt: n.createdDate
                    ? new Date(n.createdDate.replace(" ", "T") + "Z").toISOString()
                    : null,
                pinned: n.isPinned === true
            }));

            setNotes(formattedNotes);

        } catch (err) {
            console.error("Error fetching caregiver profile notes:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCaregiverNotes();
    },[clientId]);


    const [isComposerOpen, setIsComposerOpen] = useState(false);

    const [categoryFilter, setCategoryFilter] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [pinnedOnly, setPinnedOnly] = useState(false);

    const [newNote, setNewNote] = useState({
        title: '',
        body: '',
        category: 'general',
        visibility: 'internal'
    });

    const debouncedSearchTerm = useDebounce(searchTerm, 200);

    // --- Handlers (Memoized for use in sub-components) ---

    const handleNewNoteChange = (e) => {
        setNewNote(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleCancelComposer = () => {
        setNewNote({
            title: '',
            body: '',
            category: 'general',
            visibility: 'internal'
        });
        setIsComposerOpen(false);
    };


    const handleSaveNewNote = async () => {
        // -------- VALIDATION ----------
        if (!newNote.title.trim() || !newNote.body.trim()) {
            console.warn("Cannot save — note requires title and body.");
            return;
        }

        try {
            const caregiverId = clientId;

            // -------- BUILD REQUEST BODY ----------
            const noteBody = {
                noteTitle: newNote.title.trim(),
                category: newNote.category,
                visibility: newNote.visibility,
                noteBody: newNote.body.trim(),
                isPinned: false,
                caregiver: { caregiverId }
            };

            console.log("📨 Posting NEW CaregiverProfileNote:");
            console.log(JSON.stringify(noteBody, null, 4));

            // -------- HEADERS ----------
            const headers = {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`
            };

            // -------- API REQUEST ----------
            const response = await axios.post(
                "https://api.clockincare.com/CaregiverProfileNote",
                noteBody,
                { headers }
            );

            // -------- UPDATE LOCAL UI LIST ----------
            const savedNote = {
                id: response.data?.caregiverProfileNoteId || `TEMP-NOTE-${Date.now()}`,
                title: noteBody.noteTitle,
                body: noteBody.noteBody,
                category: noteBody.category,
                visibility: noteBody.visibility,
                author: "Current User",
                createdAt: new Date().toISOString(),
                pinned: false
            };

            setNotes(prev => [savedNote, ...prev]);

            // -------- CLEANUP ----------
            setNewNote({
                title: "",
                body: "",
                category: "general",
                visibility: "private"
            });

            handleCancelComposer();

            // -------- POPUP FEEDBACK ----------
            setShowPopUp(true);
            setPopUpTitle("Notes");
            setPopUpMessage("Note saved successfully.");

        } catch (err) {
            console.error("❌ Failed to save note:", err);

            setShowPopUp(true);
            setPopUpTitle("Notes");
            setPopUpMessage("Failed to save note. Please try again.");
        }
    };



    const handleTogglePin = useCallback(async (id, pinned) => {
        let previousPinned = null;

        setNotes(prevNotes => {
            const updated = prevNotes.map(note => {
                if (note.id === id) {
                    previousPinned = note.pinned;  
                    return { ...note, pinned: !note.pinned };
                }
                return note;
            });
            return updated;
        });

        try {
            const headers = {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            };

            const body = {
                isPinned: pinned ? false : true,
            };


            const res = await axios.patch(
                `https://api.clockincare.com/CaregiverProfileNote/${id}`,
                body,
                { headers }
            );


        } catch (err) {
            console.error("Failed to update pin:", err);

            // 🔹 Restore original pinned value if PATCH failed
            setNotes(prevNotes =>
                prevNotes.map(note =>
                    note.id === id ? { ...note, pinned: previousPinned } : note
                )
            );

            setShowPopUp(true);
            setPopUpTitle("Notes");
            setPopUpMessage("Failed to update pin status. Please try again.");
        }
    }, []);

    const handleFilterChange = (setter) => (e) => {
        setter(e.target.value);
    };
    const handlePinnedToggle = (e) => {
        setPinnedOnly(e.target.checked);
    };

    // --- Logic: Filtering and Sorting ---
    const filteredAndSortedNotes = useMemo(() => {
        let list = [...notes];
        const term = debouncedSearchTerm.toLowerCase();

        // 1. Filtering
        list = list.filter(note => {
            const matchesCategory = !categoryFilter || note.category === categoryFilter;
            const matchesPinned = !pinnedOnly || note.pinned;

            const matchesSearch = !term || (
                note.title.toLowerCase().includes(term) ||
                note.body.toLowerCase().includes(term) ||
                note.author.toLowerCase().includes(term) ||
                getCategoryLabel(note.category).toLowerCase().includes(term)
            );

            return matchesCategory && matchesPinned && matchesSearch;
        });

        // 2. Sorting (Pinned first, then newest by createdAt)
        list.sort((a, b) => {
            if (a.pinned !== b.pinned) {
                return a.pinned ? -1 : 1;
            }
            return new Date(b.createdAt) - new Date(a.createdAt);
        });

        return list;
    }, [notes, categoryFilter, debouncedSearchTerm, pinnedOnly]);


    // --- Nested Component: NoteItem (Handles expand/collapse and Pin) ---
    const NoteItem = React.memo(({ note }) => {
        const [isExpanded, setIsExpanded] = useState(false);
        const textLimit = 220;
        const requiresToggle = note.body.length > textLimit;

        const displayedBody = useMemo(() => {
            if (isExpanded || !requiresToggle) {
                return note.body;
            }
            return note.body.slice(0, textLimit) + "…";
        }, [note.body, isExpanded, requiresToggle]);

        const pinClasses = note.pinned ? "text-amber-500" : "text-legacy-muted";
        const pinTitle = note.pinned ? "Unpin note" : "Pin note";
        const pinSymbol = note.pinned ? "★" : "☆";

        return (
            <>
            {showPopUp && <ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}
            <div className="px-3 py-3 border-b last:border-b-0 flex gap-3">
                <div className="pt-0.5">
                    <button
                        className={`h-6 w-6 rounded border bg-white flex items-center justify-center text-[12px] ${pinClasses}`}
                        title={pinTitle}
                        onClick={() => handleTogglePin(note.id, note.pinned)}>
                        {pinSymbol}
                    </button>
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <div className="font-semibold text-legacy-header truncate">
                                    {note.title}
                                </div>
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded-full border bg-white text-[10px] text-legacy-muted">
                                    {getCategoryLabel(note.category)}
                                </span>
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded-full border bg-white text-[10px] text-legacy-muted">
                                    {getVisibilityLabel(note.visibility)}
                                </span>
                            </div>
                        </div>
                        <div className="text-[10px] text-legacy-muted whitespace-nowrap">
                            {formatDateTime(note.createdAt)}
                        </div>
                    </div>
                    <div className="mt-1 text-legacy-text note-body">
                        {displayedBody}
                    </div>
                    {requiresToggle && (
                        <button
                            className="mt-1 text-[10px] text-legacy-accent hover:underline"
                            onClick={() => setIsExpanded(prev => !prev)}>
                            {isExpanded ? 'Show less' : 'Show more'}
                        </button>
                    )}
                    <div className="mt-1 text-[10px] text-legacy-muted">
                        By: {note.author}
                    </div>
                </div>
            </div>
            </>
        );
    });

    // --- Render ---
    return (
        <section id="tab-notes" className="tab-panel space-y-4">
            <div className="bg-white border  px-4 py-3 text-[11px]">

                {/* Card header + “Add note” toggle */}
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between mb-3">
                    <div>
                        <h2 className="text-[11px] font-semibold text-legacy-header uppercase tracking-wide">
                            Internal Notes
                        </h2>
                        <p className="text-[10px] text-legacy-muted">
                            Notes here are visible to supervisors, schedulers, and admin staff only (unless marked as shareable).
                        </p>
                    </div>
                    <button
                        id="toggleComposerBtn"
                        onClick={() => setIsComposerOpen(prev => !prev)}
                        className="text-[10px] flex flex-row gap-1 items-center retro-btn py-1">
                        <span className="text-xs">＋</span>
                        <span>New Note</span>
                    </button>
                </div>

                {/* New note composer */}
                {isComposerOpen && (
                    <div
                        id="composer"
                        className="mb-3 border  p-2">
                        <div className="grid grid-cols-2 gap-2">
                            <div className=" mr-0 md:mr-3">
                                <label className="block text-[10px] uppercase tracking-wide text-legacy-muted font-semibold mb-1">
                                    Note Title
                                </label>
                                <input
                                    name="title"
                                    type="text"
                                    value={newNote.title}
                                    onChange={handleNewNoteChange}
                                    className="w-full retro-input"
                                    placeholder="Brief summary, e.g. 'Strong with dementia clients'"
                                />
                            </div>
                            <div className="flex flex-row gap-2">
                                <div className='w-1/2'>
                                    <label className="block text-[10px] uppercase tracking-wide text-legacy-muted font-semibold mb-1">
                                        Category
                                    </label>
                                    <select
                                        name="category"
                                        value={newNote.category}
                                        onChange={handleNewNoteChange}
                                        className="w-full retro-input">
                                        {categoryOptions.map(opt => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                </div>
                                <div  className='w-1/2'>
                                    <label className="block text-[10px] uppercase tracking-wide text-legacy-muted font-semibold mb-1">
                                        Visibility
                                    </label>
                                    <select
                                        name="visibility"
                                        value={newNote.visibility}
                                        onChange={handleNewNoteChange}
                                        className="w-full retro-input">
                                        {visibilityOptions.map(opt => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="mt-3">
                            <label className="block text-[10px] uppercase tracking-wide text-legacy-muted font-semibold mb-1">
                                Note Body
                            </label>
                            <textarea
                                name="body"
                                rows="3"
                                value={newNote.body}
                                onChange={handleNewNoteChange}
                                className="w-full retro-input resize-y"
                                placeholder="Enter details. Avoid PHI unless required by policy; use client initials if needed."></textarea>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                            <div className="text-[10px] text-legacy-muted">
                                Notes are timestamped and attributed to the current user in the audit log.
                            </div>
                            <div className="flex items-center gap-2 text-[11px]">
                                <button
                                    onClick={handleCancelComposer}
                                    type="button"
                                    className="text-[10px] retro-btn py-1">
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSaveNewNote}
                                    type="button"
                                    className="text-[10px] retro-btn py-1">
                                    Save Note
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Filters row */}
                <div className="mb-2 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                        <div>
                            <label className="block text-[10px] text-legacy-muted uppercase font-semibold mb-0.5">
                                Category
                            </label>
                            <select
                                id="categoryFilter"
                                value={categoryFilter}
                                onChange={handleFilterChange(setCategoryFilter)}
                                className="retro-input">
                                <option value="">All</option>
                                {categoryOptions.map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-[10px] text-legacy-muted uppercase font-semibold mb-0.5">
                                Search
                            </label>
                            <input
                                id="notesSearch"
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Keyword, author, tag..."
                                className="retro-input"/>
                        </div>
                        <label className="mt-1 inline-flex items-center gap-1 text-[10px] text-legacy-muted">
                            <input
                                id="pinnedOnly"
                                type="checkbox"
                                checked={pinnedOnly}
                                onChange={handlePinnedToggle}
                                className="rounded"/>
                            <span>Show pinned only</span>
                        </label>
                    </div>
                    <div className="text-[10px] text-legacy-muted">
                        <span id="notesCount" className="font-semibold text-legacy-header">{filteredAndSortedNotes.length}</span> notes · latest first
                    </div>
                </div>

                {/* Notes list (scrollable) */}
                <div className="border  max-h-[360px] overflow-y-auto" id="notesContainer">
                    {loading ? <div className="w-full h-[250px] flex justify-center items-center">
                        <Loader />
                    </div> :
                    filteredAndSortedNotes.length === 0 ? (
                        <div className="px-4 py-6 text-center text-[11px] text-legacy-muted">
                            No notes match the current filters.
                        </div>
                    ) : (
                        filteredAndSortedNotes.map(note => (
                            <NoteItem
                                key={note.id}
                                note={note}
                            />
                        ))
                    )}
                </div>

                {/* Footer hint */}
                <div className="mt-2 text-[10px] text-legacy-muted">
                    Older notes remain in the full audit log and may be exported as needed.
                </div>
            </div>
        </section>
    );
};

export default ClientNotes;