import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Pencil as Edit, Trash2, ArrowLeft, ArrowRight, Plus } from 'lucide-react';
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

const DataField = ({ label, value, className }) => (
    <div className='grid grid-cols-4'>
        <div className={`uppercase tracking-wide text-[12px] font-semibold mb-0.5 ${className}`}>
            {label}
        </div>
        <div className={`text-[12px] col-span-3`}>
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
                            className="retro-btn p-1 flex items-center justify-center"
                            aria-label={`Add ${title.replace(' & Contacts', '')}`}
                            type="button">
                            <Plus size={14} />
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

const DataFieldInput = ({ label, id, type = "text", value, onChange, options = [], ...props }) => {
    const inputClasses = "w-full text-[14px] retro-input ";
    let InputElement;
    if (options.length > 0 && type === "select") {
        InputElement = (
            <select
                id={id}
                name={id}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={inputClasses}>
                <option value="">Select...</option>
                {options.map(option => (
                    <option key={option} value={option}>{option}</option>
                ))}
            </select>
        );
    } else if (type === "textarea") {
        InputElement = (
            <textarea
                id={id}
                name={id}
                value={value || ""}
                onChange={(e) => onChange(e.target.value)}
                className={inputClasses}
                rows={props.rows || 3} />
        );
    } else {
        InputElement = (
            <input
                id={id}
                name={id}
                type={type}
                value={value || ""}
                onChange={(e) => onChange(e.target.value)}
                className={inputClasses}
                {...props} />
        );
    }

    return (
        <div>
            <label htmlFor={id} className="block uppercase tracking-wide text-black font-semibold mb-1 text-[12px]">
                {label}
            </label>
            {InputElement}
        </div>
    );
};


const ResponsiblePartyView = ({ currentNumber, totalLength, party, onEdit, onDelete }) => {
    const displayContact = (party.phone && party.email) ? `${party.phone} · ${party.email}` : party.phone || party.email || 'N/A';

    return (
        <div className="relative border py-2 px-12 space-y-1 bg-white shadow-inner ">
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
                    <div className="text-black text-[12px]">{party.role}</div>
                    <div className="text-[12px] text-black">{displayContact}</div>
                    <div className="text-[12px] text-black">{party.address}</div>
                </div>
                <div className='flex flex-rw gap-2 items-center'>
                    <button
                        onClick={onEdit}
                        className="retro-btn p-1 flex items-center justify-center text-white"
                        aria-label="Edit Responsible Party"
                        type="button">
                        <Edit size={12} />
                    </button>
                    <button
                        onClick={onDelete}
                        className="retro-btn p-1 flex items-center justify-center text-white"
                        aria-label="Delete Responsible Party"
                        type="button">
                        <Trash2 size={12} />
                    </button>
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

    return (
        <div className="space-y-3">
            {isAdding && (
                <DataFieldInput
                    label="Name"
                    id="name"
                    value={modalDraft.name}
                    onChange={(v) => updateModalDraft('name', v)}
                />
            )}
            <DataFieldInput
                label="Role / Relationship"
                id="role"
                type="select"
                options={roleOptions}
                value={modalDraft.role}
                onChange={(v) => updateModalDraft('role', v)}
            />

            {/* Type can be edited */}
            <DataFieldInput
                label="Type"
                id="type"
                type="select"
                options={typeOptions}
                value={modalDraft.type}
                onChange={(v) => updateModalDraft('type', v)}
            />

            {/* 2. UPDATED: Separate Phone and Email fields */}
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
            
            <DataFieldInput
                label="Address"
                id="address"
                type="textarea"
                value={modalDraft.address}
                onChange={(v) => updateModalDraft('address', v)}
                rows={3}
            />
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
            role: 'Daughter · Financial & Medical',
            phone: '(509) 555-0283', 
            email: 'mary.johnson@example.com', 
            address: '214 N Maple St Yakima, WA 98908',
            type: 'Primary Poa',
        },
        {
            id: 2,
            name: 'T Johnson',
            role: 'Son · Financial only',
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
            role: '',
            phone: '',
            email: '',
            address: '',
            type: 'B · Contact',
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

        switch (modalSection) {
            case 'responsiblePartyEdit':
                setResponsibleParties(prevParties =>
                    prevParties.map(p => (p.id === modalDraft.id ? modalDraft : p))
                );
                break;

            case 'responsiblePartyAdd':
                setResponsibleParties(prevParties => [
                    ...prevParties,
                    { ...modalDraft, id: Date.now() } 
                ]);
                setCurrentPartyIndex(responsibleParties.length); 
                break;
            default:
                break;
        }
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
        { id: 'referral', label: 'Intake & Referral' },
        { id: 'activity', label: 'Activity' },
        { id: 'recentVisits', label: 'Recent visits' },
        { id: 'careTeam', label: 'Care Team' },
        { id: 'notes', label: 'Notes' },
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
                                        <div className='flex flex-row gap-2 justify-between items-center'>
                                            <div className="flex items-center gap-2">
                                                <span className="inline-flex items-center px-2 py-0.5 rounded-full border border-[#15803d] bg-[#15803c31] text-[#15803d] text-[12px] font-semibold">
                                                    {selectedClient?.status || 'Disabled'}
                                                </span>
                                                <span className="inline-flex items-center px-2 py-0.5 rounded-full border border-[#b45309] bg-[#b4530936] text-[#b45309] text-[12px] font-semibold">
                                                    Fall Risk • High
                                                </span>
                                                <span className="inline-flex items-center px-2 py-0.5 rounded-full border border-[#b40926] bg-[#b409262b] text-[#b40926] text-[12px] font-semibold">
                                                    Do Not Schedule New Caregivers
                                                </span>
                                            </div>
                                        </div>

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
                                                <DataField label='Phone'   value={`: ${selectedClient?.phone}` || 'Not in file'} />
                                            </div>
                                            <div className="grid grid-cols-1 gap-1">
                                                <DataField label='Email'   value={`: ${selectedClient?.email}` || 'Not in file'} />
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
                                                className={`absolute left-2 top-10 p-1 bg-white border shadow-md rounded-full transition ${!canGoPrev ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}`}
                                                aria-label="Previous Responsible Party">
                                                <ArrowLeft size={18} />
                                            </button>

                                            <button
                                                onClick={nextParty}
                                                disabled={!canGoNext}
                                                className={`absolute right-2 top-10 p-1 bg-white border shadow-md rounded-full transition ${!canGoNext ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}`}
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