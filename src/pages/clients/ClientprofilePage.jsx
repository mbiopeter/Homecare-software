import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Pencil as Edit, Trash2, ArrowLeft, ArrowRight, Plus, MoreVertical } from 'lucide-react';
import { motion } from 'framer-motion';
import { getGlobalClientDetails } from '../../api/FetchContextApi';
import PatientView from './components/profile/Overview';
import { RetroModal } from '../../components/RetroModal';
import Loader from '../../components/Loader';
import maleAvatar from '../../assets/male.jpg';
import Demographic from './components/profile/Demographic';
import Activity from './components/profile/Activity';
import RecentVisits from './components/profile/RecentVisits';
import Referral from './components/profile/Referral';
import ClientNotes from './components/profile/Notes';
import Tooltip from '@mui/material/Tooltip';
import CareTeam from './components/profile/CareTeam';
import AllergiesAndProblemsSection from './components/profile/Allergies';
import { suggestAddress } from "../../utils/mapBox";

const DataField = ({ label, value, className }) => (
    <div className='grid grid-cols-4'>
        <div className={`uppercase tracking-wide text-[12px] font-semibold mb-0.5 col-span-2 ${className}`}>
            {label}
        </div>
        <div className={`text-[12px] col-span-2`}>
            {value || 'N/A'}
        </div>
    </div>
);
const SectionCard = ({ title, onEditClick, onAddClick, children, toolTipvalue }) => {
    return (
        <div className="bg-white border shadow-legacy" >
            <Tooltip className="flex items-center justify-between px-2 py-1 background-color border-b" title={toolTipvalue}>
                <h3 className="text-[11px] font-semibold text-black uppercase tracking-wide">
                    {title}
                </h3>

                <div className="flex items-center gap-2">
                    {onAddClick && (
                        <button
                            onClick={onAddClick}
                            className="retro-btn text-xs p-1 flex items-center justify-center"
                            aria-label={`Add ${title.replace(' & Contacts', '')}`}
                            type="button">
                            <Plus size={10} /> Add Rsposible party
                        </button>
                    )}
                    {onEditClick && (
                        <button
                            onClick={onEditClick}
                            className="retro-btn p-1 flex items-center justify-center"
                            aria-label={`Edit ${title}`}
                            type="button">
                            <Edit size={14} />
                        </button>
                    )}
                </div>
            </Tooltip>

            <div className="p-2">{children}</div>
        </div>
    );
};
const DataFieldInput = ({ label, id, value, onChange, type = 'text', options = [], rows, readOnly, className = '' }) => {
    const inputProps = {
        id,
        value: value || '',
        onChange: (e) => onChange(e.target.value),
        className: `retro-input w-full ${className}`,
        readOnly,
        rows
    };

    if (type === 'select') {
        return (
            <div>
                <label htmlFor={id} className="block text-[12px] font-bold text-black uppercase tracking-wide mb-1.5">{label}</label>
                <select {...inputProps} onChange={(e) => onChange(e.target.value)}>
                    {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </div>
        );
    }
    if (type === 'textarea') {
        return (
            <div>
                <label htmlFor={id} className="block text-[12px] font-bold text-black uppercase tracking-wide mb-1.5">{label}</label>
                <textarea {...inputProps} />
            </div>
        );
    }
    
    return (
        <div>
            <label htmlFor={id} className="block text-[12px] font-bold text-black uppercase tracking-wide mb-1.5">{label}</label>
            <input type={type} {...inputProps} />
        </div>
    );
};

// Mock the external userCountry context/hook
const userCountry = "us";


const ResponsiblePartyView = ({ currentNumber, totalLength, party, onEdit, onDelete }) => {
    const displayContact = (party.phone && party.email) ? `${party.phone} · ${party.email}` : party.phone || party.email || 'N/A';

    return (
        <div className="relative border py-2 px-12 space-y-1 bg-white shadow-inner ">
            <div className='group'>
                <div className='p-1 absolute top-2 right-2 hover:bg-gray-100'>
                    <MoreVertical size={14}/>
                </div>
                <div className='absolute right-2 top-7 z-10 px-2 py-1 border border-gray-100 bg-white shadow flex flex-col gap-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150'>
                    <button onClick={onEdit} className='text-xs flex flex-row items-center gap-1'>
                        <Edit size={12}/>
                        Edit
                    </button>
                    <button onClick={onDelete} className='text-xs flex flex-row items-center gap-1'>
                        <Trash2 size={12} className='text-red-700'/>
                        Delete
                    </button>
                </div>
            </div>
            <div className="flex items-center justify-between">
                <div className="font-semibold text-[15px] text-black">{party.name}</div>
                <div className="flex items-center gap-1">
                    <span className="text-[12px] px-1.5 py-0.5 rounded-full border border-gray-400 background-color bg-white text-black">
                        {party.type}
                    </span>
                    <span className='text-[10px] font-bold text-green-600'>
                        {currentNumber}/{totalLength}
                    </span>
                </div>
            </div>
            <div>

            </div>
            <div className='flex flex-row items-end justify-between'>
                <div className='flex flex-col gap-[2px]'>
                    <div className="text-black text-[12px]">{party.relationship}, {party.role}</div>
                    <div className="text-[12px] text-black">{displayContact}</div>
                    <div className="text-[12px] text-black">{party.address}</div>
                    {party.isPrimary && (
                        <div className="text-[11px] font-bold text-blue-600 mt-1">
                            Primary
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const tabComponents = {
    overview: PatientView,
    demographic: Demographic,
    activity: Activity,
    recentVisits: RecentVisits,
    careTeam: CareTeam,
    referral: Referral,
    notes: ClientNotes,
    allergies: AllergiesAndProblemsSection,
};

const ResponsiblePartyFields = ({ modalDraft, updateModalDraft, isAdding }) => {
    const roleOptions = ["Daughter · Financial & Medical", "Son · Financial only", "Spouse · Medical only", "Friend · Emergency only", "Other"];
    const typeOptions = ["Primary Poa", "B · Contact", "C · Other"];
    
    const [streetInput, setStreetInput] = useState(modalDraft.address || "");
    const [suggestions, setSuggestions] = useState([]);
    const [isSuggestionSelected, setIsSuggestionSelected] = useState(!!modalDraft.address);
    const addressInputRef = useRef(null);
    
    useEffect(() => {
        setStreetInput(modalDraft.address || "");
        setIsSuggestionSelected(!!modalDraft.address);
    }, [modalDraft.address]);
    
    const handleAddressChange = (value) => {
        setStreetInput(value);
        updateModalDraft('address', value);
    };

    const handleStreetChange = async (value) => {
        handleAddressChange(value);
        setIsSuggestionSelected(false); 
        setSuggestions([]);

        if (!value || value.length < 3) {
            return;
        }

        try {
            const res = await suggestAddress(value, userCountry);
            setSuggestions(res || []);
        } catch (err) {
            console.error("Address suggestion failed:", err);
            setSuggestions([]);
        }
    };
    
    const handleSelectSuggestion = (suggestion) => {
        const selectedAddress = suggestion.place_name; 
        handleAddressChange(selectedAddress); 
        setIsSuggestionSelected(true); 
        setSuggestions([]); 
        addressInputRef.current?.blur();
    };

    const handleAddressBlur = () => {
        setTimeout(() => {
            if (!isSuggestionSelected) {
                if (streetInput.trim() !== "") {
                    handleAddressChange("");
                }
                setSuggestions([]);
            }
        }, 1000); 
    };

    return (
        <div className="space-y-3">
            {isAdding && (
                <DataFieldInput
                    label="Name"
                    id="name"
                    value={modalDraft.name}
                    onChange={(v) => updateModalDraft('name', v)}/>
            )}
            <DataFieldInput
                label="Relationship"
                id="relationship"
                value={modalDraft.relationship}
                onChange={(v) => updateModalDraft('relationship', v)}/>

            <DataFieldInput
                label="Roles (comma separated)"
                id="role"
                value={modalDraft.role}
                onChange={(v) => updateModalDraft('role', v)}/>
            
            <DataFieldInput
                label="Type"
                id="type"
                type="select"
                options={typeOptions}
                value={modalDraft.type}
                onChange={(v) => updateModalDraft('type', v)}
            />

            <DataFieldInput
                label="Email"
                id="email"
                type="email"
                value={modalDraft.email}
                onChange={(v) => updateModalDraft('email', v)}
            />
            <DataFieldInput
                label="Phone"
                id="phone"
                type="tel"
                value={modalDraft.phone}
                onChange={(v) => updateModalDraft('phone', v)}
            />
            <div className="relative">
                <label htmlFor="address" className="block text-[12px] font-bold text-black uppercase tracking-wide mb-1.5">ADDRESS</label>
                <input
                    ref={addressInputRef}
                    id="address"
                    type="text"
                    value={streetInput}
                    onChange={(e) => handleStreetChange(e.target.value)}
                    onBlur={handleAddressBlur}
                    className={`retro-input w-full ${!isSuggestionSelected && streetInput ? 'border-red-500' : ''}`}
                    placeholder={!isSuggestionSelected && streetInput ? "Please select a suggested address" : ""}/>
                
                {suggestions.length > 0 && (
                    <div className="absolute z-10 w-full bg-gray-100 border border-gray-300 shadow-lg mt-1 max-h-40 overflow-y-auto">
                        {suggestions.map((feature, index) => (
                            <div 
                                key={index} 
                                onMouseDown={() => handleSelectSuggestion(feature)}
                                className="p-2 text-xs cursor-pointer hover:bg-gray-100 text-black">
                                {feature.place_name}
                            </div>
                        ))}
                    </div>
                )}
                {!isSuggestionSelected && streetInput && (
                    <p className="text-red-500 text-[10px] mt-1">Address must be selected from the list.</p>
                )}
            </div>
            
            <div className="flex items-center gap-2 mt-2">
                <input
                    type="checkbox"
                    checked={modalDraft.isPrimary || false}
                    onChange={() => updateModalDraft("isPrimary", !modalDraft.isPrimary)}/>
                <label className="text-[12px] font-semibold uppercase">
                    Primary Responsible Party
                </label>
            </div>
        </div>
    );
};

const ClientProfilePage = () => {
    const { clientName, clientId } = useParams();
    const [activeTab, setActiveTab] = useState('overview');
    const ActiveComponent = tabComponents[activeTab];

    const allClientDetails = getGlobalClientDetails();
    const [selectedClient, setSelectedClient] = useState({});

    const [responsibleParties, setResponsibleParties] = useState([
        {
            id: 1,
            name: 'M Johnson',
            relationship: 'Daughter',
            role: 'Financial & Medical',
            phone: '(509) 555-0283', 
            email: 'mary.johnson@example.com', 
            address: '214 N Maple St Yakima, WA 98908',
            type: 'Primary Poa',
        },
        {
            id: 2,
            name: 'T Johnson',
            relationship: 'Son',
            role: 'Financial only',
            phone: '(509) 555-0321', 
            email: 't.johnson@example.com', 
            address: '350 E Main St Selah, WA 98942',
            type: 'B · Contact',
        },
    ]);

    const [responsiblePartiesNote] = useState('Responsible parties are used for billing communications, care updates, and family portal access.');

    const [currentPartyIndex, setCurrentPartyIndex] = useState(0);
    const [editingParty, setEditingParty] = useState(null); 
    const [isAddingParty, setIsAddingParty] = useState(false);
    const [slideDirection, setSlideDirection] = useState(null);


    const [modalSection, setModalSection] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalDraft, setModalDraft] = useState(null);


    const nextParty = () => {
        if (responsibleParties.length > 0) {
            setCurrentPartyIndex((prevIndex) =>
                (prevIndex + 1) % responsibleParties.length
            );
        }
    };

    const prevParty = () => {
        if (responsibleParties.length > 0) {
            setSlideDirection('right');
            setCurrentPartyIndex((prevIndex) =>
                (prevIndex - 1 + responsibleParties.length) % responsibleParties.length
            );
        }
    };

    const openResponsiblePartyEditModal = (party) => {
        setEditingParty(party);
        setModalDraft({ ...party });
        setModalSection('responsiblePartyEdit');
        setModalOpen(true);
    };

    const openResponsiblePartyAddModal = () => {
        setIsAddingParty(true);
        setModalDraft({
            name: '',
            relationship: '',
            role: '',
            phone: '',
            email: '',
            address: '',
            type: 'B · Contact',
            isPrimary: false
        });
        setModalSection('responsiblePartyAdd');
        setModalOpen(true);
    };

    const handleDeleteParty = (partyId) => {
        if (window.confirm('Are you sure you want to delete this responsible party?')) {
            setResponsibleParties((prevParties) =>
                prevParties.filter((p) => p.id !== partyId)
            );
            if (currentPartyIndex >= responsibleParties.length - 1) {
                setCurrentPartyIndex(Math.max(0, responsibleParties.length - 2));
            }
        }
    };

    const closeModal = () => {
        setModalOpen(false);
        setModalSection(null);
        setModalDraft(null);
        setEditingParty(null);
        setIsAddingParty(false);
    };

    const saveModal = () => {
        if (!modalDraft) return;

        setResponsibleParties(prev => {
            let updated = [...prev];

            if (modalDraft.isPrimary) {
                updated = updated.map(p => ({ ...p, isPrimary: false }));
            }

            if (modalSection === "responsiblePartyEdit") {
                updated = updated.map(p =>
                    p.id === modalDraft.id ? modalDraft : p
                );
            }

            if (modalSection === "responsiblePartyAdd") {
                updated.push({ ...modalDraft, id: Date.now() });
            }

            return updated;
        });

        closeModal();
    };


    const updateModalDraft = (key, val) => {
        setModalDraft(prev => ({ ...prev, [key]: val }));
    };

    useEffect(() => {
        const client = allClientDetails?.find(
            (c) => String(c.clientId) === String(clientId)
        );
        setSelectedClient(client || {});
    }, [clientId, allClientDetails]);

    useEffect(() => {
        if (currentPartyIndex >= responsibleParties.length) {
            setCurrentPartyIndex(Math.max(0, responsibleParties.length - 1));
        }
    }, [responsibleParties, currentPartyIndex]);


    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'demographic', label: 'Demographic' },
        { id: 'allergies', label: 'Allergies' },
        { id: 'notes', label: 'Notes' },
        { id: 'activity', label: 'Activity' },
        { id: 'recentVisits', label: 'Recent visits' },
        { id: 'referral', label: 'Intake & Referral' },
        { id: 'careTeam', label: 'Care Team' },
        
    ];

    const [profileImage, setProfileImage] = useState(null);
    const [ImageLoading, setImageLoading] = useState(false);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = async (event) => {
                setProfileImage(event.target.result);
                await handleSave(file, reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async (file, base64) => {
        if (!file) {
            console.log("No image uploaded");
            return;
        }
        try {
            setImageLoading(true);
            const token = localStorage.getItem("token");
            if (!token) throw new Error("Authorization token not found.");

            const fileName = file.name;
            const fileExtension = file.name.split(".").pop();
            const fileType = file.type;
            const fileSize = file.size;

            const fileBase64 = base64.split(",")[1];

            const requestBody = {
                fileName,
                fileExtension: fileExtension,
                fileData: fileBase64,
                fileType,
                fileSizeInBytes: fileSize.toString(),
                tag: "ProfilePhoto",
                description: "",
                user: { clientId }
            };
            console.log('requestBody:', JSON.stringify(requestBody, null, 4));

            const upload = await axios.post(
                "https://api.clockincare.com/UserAttachment",
                requestBody,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            const id = upload.data?.userAttachmentId;
            if (!id) throw new Error("No userAttachmentId returned");
            console.log('id:', id);
            await axios.patch(
                `https://api.clockincare.com/User/${clientId}`,
                { profilePath: `/attachmentBytes/UserAttachment/${id}` },
                { headers: { Authorization: `Bearer ${token}` } }
            );
        } catch (err) {
            console.log(err);
        } finally {
            setImageLoading(false);
        }
    };

    const currentParty = responsibleParties[currentPartyIndex];
    const canGoPrev = responsibleParties.length > 1 && currentPartyIndex > 0;
    const canGoNext = responsibleParties.length > 1 && currentPartyIndex < responsibleParties.length - 1;

    const variants = {
        enter: (direction) => ({
            x: direction === 'left' ? '100%' : '-100%', 
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1, 
        },
        exit: (direction) => ({
            x: direction === 'left' ? '-100%' : '100%',
            opacity: 0,
        }),
    };
    return (
        <div className="antialiased">
            <div className="flex items-center justify-center p-2">
                <div className="w-full flex flex-col gap-4">
                    {/* MAIN LAYOUT */}
                    <div className="grid gap-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,4fr)]">
                        {/* LEFT COLUMN: PROFILE SUMMARY */}
                        <aside className="space-y-2 border p-1">
                            <section className="bg-white ">
                                <div className="flex flex-col sm:flex-row items-start gap-3">
                                    <div className="w-[140px] h-[180px] flex items-center justify-center relative border-2 border-gray-500 overflow-hidden">
                                        {ImageLoading ? <Loader type="blue" /> : <img
                                            src={profileImage || maleAvatar}
                                            alt="Profile"
                                            className="w-full h-full object-cover"
                                        />}
                                        <div className="flex flex-col absolute left-0 w-full bottom-0 ">
                                            <label className="text-center text-xs cursor-pointer bg-black/60 hover:bg-black/80 transition duration-600 text-white w-full py-1">
                                                Upload from Files
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    className="hidden"
                                                    onChange={handleImageUpload}
                                                />
                                            </label>

                                            <label className="text-center text-xs cursor-pointer bg-black/60 hover:bg-black/80 transition duration-600 text-white w-full py-1">
                                                Take Photo
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    capture="environment"
                                                    className="hidden"
                                                    onChange={handleImageUpload}
                                                />
                                            </label>
                                        </div>
                                    </div>

                                    <div className="flex-1">
                                        <div className="p-2">
                                            <div className="grid grid-cols-1 gap-1">
                                                <DataField  label='Name' value={`: ${clientName}` || 'Not in file'} />
                                            </div>
                                            <div className="grid grid-cols-1 gap-1">
                                                <DataField label='Client ID'  value={`: ${selectedClient?.id}` || 'Not in file'} />
                                            </div>
                                            <div className="grid grid-cols-1 gap-1">
                                                <DataField label='DOB'  value={`${`: ${selectedClient?.dateOfBirth}`}(67 Years)` || 'Not in file'} />
                                            </div>
                                            <div className="grid grid-cols-1 gap-1">
                                                <DataField label='Primary Payer'  value=': John Doe' />
                                            </div>
                                            <div className="grid grid-cols-1 gap-1">
                                                <DataField label='Plan'  value=': G' />
                                            </div>
                                            <div className="grid grid-cols-1 gap-1">
                                                <DataField label='Service Address'  value=': 123 Main St Apt 4B' />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <SectionCard
                                title="Responsible Parties & Contacts"
                                onEditClick={null}
                                toolTipvalue={responsiblePartiesNote}
                                onAddClick={openResponsiblePartyAddModal}>
                                <div className="relative">
                                    {currentParty ? (
                                        <motion.div
                                            key={currentParty.id}
                                            custom={slideDirection}
                                            variants={variants}
                                            initial="enter"
                                            animate="center"
                                            transition={{
                                                x: { type: "spring", stiffness: 300, damping: 30 },
                                                opacity: { duration: 0.2 }
                                            }}>
                                            <ResponsiblePartyView
                                                currentNumber={currentPartyIndex + 1}
                                                totalLength={responsibleParties.length}
                                                party={currentParty}
                                                onEdit={() => openResponsiblePartyEditModal(currentParty)}
                                                onDelete={() => handleDeleteParty(currentParty.id)}/>
                                        </motion.div>
                                    ) : (
                                        <div className="text-center text-sm text-gray-500 py-4">No responsible parties added. Click '+' to add one.</div>
                                    )}

                                    {responsibleParties.length > 1 && (
                                        <>
                                            <button
                                                onClick={prevParty}
                                                disabled={!canGoPrev}
                                                className={`absolute left-2 top-10 p-1 border shadow-md rounded-full transition ${!canGoPrev ? 'opacity-50 cursor-not-allowed' : 'back-color text-white'}`}
                                                aria-label="Previous Responsible Party">
                                                <ArrowLeft size={18} />
                                            </button>

                                            <button
                                                onClick={nextParty}
                                                disabled={!canGoNext}
                                                className={`absolute right-2 top-10 p-1  border shadow-md rounded-full transition ${!canGoNext ? 'opacity-50 cursor-not-allowed' : 'back-color text-white'}`}
                                                aria-label="Next Responsible Party">
                                                <ArrowRight size={18} />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </SectionCard>


                            <div className="bg-white border shadow-legacy">
                                <h3 className="text-[11px] font-semibold border-b text-white uppercase tracking-wide p-2 back-color">
                                    At a Glance (Last 30 days)
                                </h3>
                                <div className="grid gap-3 grid-cols-1 md:grid-cols-3 p-2 text-[11px]">
                                    <div className="border px-2 py-2">
                                        <div className="text-[12px] text-black uppercase font-semibold">Completed Visits</div>
                                        <div className="mt-1 text-[15px] font-semibold text-black">18</div>
                                        <div className="text-[12px] text-black">0 missed · 1 late</div>
                                    </div>
                                    <div className="border px-3 py-2">
                                        <div className="text-[12px] text-black uppercase font-semibold">Hours of Care</div>
                                        <div className="mt-1 text-[15px] font-semibold text-black">72.5</div>
                                        <div className="text-[12px] text-black">Avg 18.1 hrs / week</div>
                                    </div>
                                    <div className="border px-3 py-2">
                                        <div className="text-[12px] text-black uppercase font-semibold">Open Tasks</div>
                                        <div className="mt-1 text-[15px] font-semibold text-black">3</div>
                                        <div className="text-[12px] text-black">1 med refill</div>
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* RIGHT COLUMN: TABBED DETAILS */}
                        <main className="bg-white border flex flex-col">
                            {/* Tabs header */}
                            <div className="border-b px-2 table-background-color">
                                <nav className="flex flex-wrap gap-1 text-[11px]" aria-label="Profile sections">
                                    {tabs.map((tab) => (
                                        <button
                                            key={tab.id}
                                            data-tab={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`
                                                tab-btn px-3 py-2 text-black font-bold border-b-2 border-black
                                                ${activeTab === tab.id
                                                    ? 'border-legacy-accent font-semibold'
                                                    : 'border-transparent hover:text-blue'
                                                }
                                            `}>
                                            {tab.label}
                                        </button>
                                    ))}
                                </nav>
                            </div>

                            {/* Tab content wrapper */}
                            <div className="flex-1 overflow-y-auto p-2 text-[11px] max-h-[70vh]">
                                <ActiveComponent />
                            </div>
                        </main>
                    </div>
                </div>
            </div>

            {/* RetroModal: Profile / Responsible Party CRUD / CareTeam modals */}
            <RetroModal
                open={modalOpen}
                onClose={closeModal}
                title={
                    modalSection === 'responsiblePartyEdit' ? `Edit Contact & Role for: ${editingParty?.name}`: modalSection === 'responsiblePartyAdd' ? 'Add New Responsible Party': 'Modal'}
                onSave={saveModal}
                saveText={isAddingParty ? 'Add Party' : 'Save Changes'}>
                {modalDraft && modalSection === 'responsiblePartyAdd' && (
                    <ResponsiblePartyFields
                        modalDraft={modalDraft}
                        updateModalDraft={updateModalDraft}
                        isAdding={true}
                    />
                )}

                {modalDraft && modalSection === 'responsiblePartyEdit' && (
                    <ResponsiblePartyFields
                        modalDraft={modalDraft}
                        updateModalDraft={updateModalDraft}
                        isAdding={false}
                    />
                )}
            </RetroModal>
        </div>
    );
};

export default ClientProfilePage;