import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Edit } from 'lucide-react';

import { getGlobalClientDetails } from '../../api/FetchContextApi';
import PatientView from './components/profile/Overview';
import Billing from './components/profile/Billing';
import Documents from './components/profile/ClientDocuments';
import { RetroModal } from '../../components/RetroModal';
import Loader from '../../components/Loader';
import maleAvatar from '../../assets/male.jpg';
import Demographic from './components/profile/Demographic';
import Activity from './components/profile/Activity';
import RecentVisits from './components/profile/recentVisits';
import Referral from './components/profile/Referral';
import ClientNotes from './components/profile/Notes';

const DataField = ({ label, value }) => (
    <div className=''>
        <div className="uppercase tracking-wide text-[10px] font-semibold mb-0.5">
            {label}
        </div>
        <div className="text-[12px]">
            {value || 'N/A'}
        </div>
    </div>
);

const SectionCard = ({ title, onEditClick, children }) => {
    return (
        <div className="bg-white border  shadow-legacy">
            <div className="flex items-center justify-between px-2 py-1 background-color border-b">
                <h3 className="text-[11px] font-semibold text-black uppercase tracking-wide">
                    {title}
                </h3>

                <div className="flex items-center gap-2">
                    <button
                        onClick={onEditClick}
                        className="retro-btn p-1 flex items-center justify-center"
                        aria-label={`Edit ${title}`}
                        type="button">
                        <Edit size={14} />
                    </button>
                </div>
            </div>

            <div className="p-2">{children}</div>
        </div>
    );
};

const DataFieldInput = ({ label, id, type = "text", value, onChange, options = [], ...props }) => {
    const inputClasses = "w-full text-[10px] retro-input ";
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
            <label htmlFor={id} className="block uppercase tracking-wide text-black font-semibold mb-1 text-[10px]">
                {label}
            </label>
            {InputElement}
        </div>
    );
};

const tabComponents = {
    overview: PatientView,
    demographic: Demographic,
    activity: Activity,
    recentVisits: RecentVisits,
    referral: Referral,
    notes: ClientNotes,
};

const ClientProfilePage = () => {
    const { clientName, clientId } = useParams();
    const [activeTab, setActiveTab] = useState('overview');
    const ActiveComponent = tabComponents[activeTab];

    const allClientDetails = getGlobalClientDetails();
    const [selectedClient, setSelectedClient] = useState({});

    const [contacts, setContacts] = useState({
        primaryName: 'M Johnson',
        primaryRole: 'Daughter · Financial & Medical',
        primaryPhoneEmail: '(509) 555-0283 · mary.johnson@example.com',
        backupName: 'T Johnson',
        backupRole: 'Son · Financial only',
        backupPhone: '(509) 555-0321',
        note: 'Responsible parties are used for billing communications, care updates, and family portal access.',
        primaryAddress: '214 N Maple St Yakima, WA 98908'
    });

    const [careTeam, setCareTeam] = useState({
        primaryCaregivers: 'Garcia, Ana — Primary weekday caregiver (AM visits)\nLee, Marcus — Evening / companion visits',
        rnCaseManager: 'RN: Sarah Mitchell',
        scheduler: 'Jane Smith (Scheduler / Admin)',
        caseManager: 'RN: Sarah Mitchell'
    });

    const [modalSection, setModalSection] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalDraft, setModalDraft] = useState(null);

    const openEditModal = (section) => {
        switch (section) {
            case 'profile':
                setModalDraft({
                    phone: selectedClient?.phone || '',
                    email: selectedClient?.email || '',
                    serviceAddress: selectedClient?.serviceAddress || contacts.primaryAddress || ''
                });
                setModalSection('profile');
                setModalOpen(true);
                break;
            case 'contacts':
                setModalDraft({ ...contacts });
                setModalSection('contacts');
                setModalOpen(true);
                break;
            case 'careTeam':
                setModalDraft({ ...careTeam });
                setModalSection('careTeam');
                setModalOpen(true);
                break;
            default:
                break;
        }
    };

    const closeModal = () => {
        setModalOpen(false);
        setModalSection(null);
        setModalDraft(null);
    };

    const saveModal = () => {
        switch (modalSection) {
            case 'profile':
                if (modalDraft) {
                    setSelectedClient(prev => ({
                        ...prev,
                        phone: modalDraft.phone,
                        email: modalDraft.email,
                        serviceAddress: modalDraft.serviceAddress
                    }));
                }
                break;
            case 'contacts':
                if (modalDraft) {
                    setContacts({ ...modalDraft });
                }
                break;
            case 'careTeam':
                if (modalDraft) {
                    setCareTeam({ ...modalDraft });
                }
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
        console.log('selectedClient', JSON.stringify(selectedClient, null, 4));
    }, [selectedClient]);

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'demographic', label: 'Demographic' },
        { id: 'recentVisits', label: 'Recent visits' },
        { id: 'referral', label: 'Intake & Referral' },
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

            // clean base64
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
                                    <div className="w-[120px] h-[150px] flex items-center justify-center relative border-2 border-gray-500 overflow-hidden">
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
                                                <span className="inline-flex items-center px-2 py-0.5 rounded-full border border-[#15803d] bg-[#15803c31] text-[#15803d] text-[10px] font-semibold">
                                                    {selectedClient?.status || 'Disabled'}
                                                </span>
                                                <span className="inline-flex items-center px-2 py-0.5 rounded-full border border-[#b45309] bg-[#b4530936] text-[#b45309] text-[10px] font-semibold">
                                                    Fall Risk • High
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => openEditModal('profile')}
                                                    className='retro-btn p-1 flex items-center justify-center'
                                                    aria-label="Edit Profile">
                                                    <Edit size={14} />
                                                </button>
                                            </div>
                                        </div>

                                        <div className="p-2">
                                            <div className="grid grid-cols-1 gap-1">
                                                <DataField label="Mobile" value={selectedClient?.phone || 'Not in file'} />
                                                <div className="col-span-1">
                                                    <DataField label="Email" value={selectedClient?.email || 'Not in file'} />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-1 mt-2">
                                                <div>
                                                    <DataField label="Service Address" value={selectedClient?.serviceAddress || contacts.primaryAddress || 'Not in file'} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <SectionCard
                                title="Responsible Parties & Contacts"
                                onEditClick={() => openEditModal('contacts')}>
                                <>
                                    <div className="grid gap-3 md:grid-cols-2">
                                        <div className="border   p-2 space-y-1">
                                            <div className="flex items-center justify-between">
                                                <div className="font-semibold text-[12px] text-black">{contacts.primaryName}</div>
                                                <span className="text-[10px] px-1.5 py-0.5 rounded-full border  background-color bg-white text-black">P • Poa</span>
                                            </div>
                                            <div className="text-black text-[12px]">{contacts.primaryRole}</div>
                                            <div className="text-[10px] text-black">{contacts.primaryPhoneEmail}</div>
                                            <div className="text-[10px] text-black">{contacts.primaryAddress}</div>
                                        </div>

                                        <div className="border   p-2 space-y-1">
                                            <div className="flex items-center justify-between">
                                                <div className="font-semibold text-[12px] text-black ">{contacts.backupName}</div>
                                                <span className="text-[10px] px-1.5 py-0.5 rounded-full border background-color text-nowrap bg-white text-black">B • Contact</span>
                                            </div>
                                            <div className="text-black text-[12px]">{contacts.backupRole}</div>
                                            <div className="text-[10px] text-black">{contacts.backupPhone}</div>
                                        </div>
                                    </div>

                                    <div className="text-[10px] text-black mt-2">{contacts.note}</div>
                                </>
                            </SectionCard>


                            <div className="bg-white border   shadow-legacy">
                                <h3 className="text-[11px] font-semibold border-b text-white uppercase tracking-wide p-2 back-color">
                                    At a Glance (Last 30 days)
                                </h3>
                                <div className="grid gap-3 grid-cols-1 md:grid-cols-3  p-2 text-[11px]">
                                    <div className="border   px-3 py-2">
                                        <div className="text-[10px] text-black uppercase font-semibold">Completed Visits</div>
                                        <div className="mt-1 text-[10px] font-semibold text-black">18</div>
                                        <div className="text-[10px] text-black">0 missed · 1 late</div>
                                    </div>
                                    <div className="border   px-3 py-2">
                                        <div className="text-[10px] text-black uppercase font-semibold">Hours of Care</div>
                                        <div className="mt-1 text-[10px] font-semibold text-black">72.5</div>
                                        <div className="text-[10px] text-black">Avg 18.1 hrs / week</div>
                                    </div>
                                    <div className="border   px-3 py-2">
                                        <div className="text-[10px] text-black uppercase font-semibold">Open Tasks</div>
                                        <div className="mt-1 text-[10px] font-semibold text-black">3</div>
                                        <div className="text-[10px] text-black">1 med refill</div>
                                    </div>
                                </div>
                            </div>

                            {/* Care Team (editable) */}
                            <SectionCard
                                title="Care Team"
                                onEditClick={() => openEditModal('careTeam')}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
                                    <div>
                                        <div className="text-[10px] text-black uppercase font-semibold">Primary Caregivers</div>
                                        <ul className="mt-0.5 space-y-0.5 text-black">
                                            {careTeam.primaryCaregivers.split('\n').map((line, idx) => <li key={idx}>{line}</li>)}
                                        </ul>
                                    </div>

                                    <div>
                                        <div className="text-[10px] text-black uppercase font-semibold">RN / Case Manager</div>
                                        <div className="mt-0.5">{careTeam.rnCaseManager}</div>
                                    </div>
                                    <div>
                                        <div className="text-[10px] text-black uppercase font-semibold">Scheduler</div>
                                        <div className="mt-0.5">{careTeam.scheduler}</div>
                                    </div>
                                    <div>
                                        <div className="text-[10px] text-black uppercase font-semibold">Case Manager</div>
                                        <div className="mt-0.5">{careTeam.caseManager}</div>
                                    </div>
                                </div>
                            </SectionCard>
                        </aside>

                        {/* RIGHT COLUMN: TABBED DETAILS */}
                        <main className="bg-white border  flex flex-col">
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

            {/* RetroModal: Profile / Contacts / CareTeam modals */}
            <RetroModal
                open={modalOpen}
                onClose={closeModal}
                title={
                    modalSection === 'profile'
                        ? 'Edit Profile'
                        : modalSection === 'contacts'
                            ? 'Edit Responsible Parties & Contacts'
                            : modalSection === 'careTeam'
                                ? 'Edit Care Team'
                                : 'Edit'
                }
                onSave={saveModal}
                onClear={null}
            >
                {/* PROFILE EDIT */}
                {modalSection === 'profile' && modalDraft && (
                    <div className="space-y-3">
                        <div className="grid gap-3 md:grid-cols-2">
                            <div>
                                <DataFieldInput
                                    label="Mobile"
                                    id="edit_mobile"
                                    value={modalDraft.phone}
                                    onChange={(v) => updateModalDraft('phone', v)}
                                />
                                <DataFieldInput
                                    label="Email"
                                    id="edit_email"
                                    type="email"
                                    value={modalDraft.email}
                                    onChange={(v) => updateModalDraft('email', v)}
                                />
                            </div>
                            <div>
                                <DataFieldInput
                                    label="Service Address"
                                    id="edit_serviceAddress"
                                    type="textarea"
                                    value={modalDraft.serviceAddress}
                                    onChange={(v) => updateModalDraft('serviceAddress', v)}
                                    rows={5}
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* CONTACTS EDIT (no add/delete) */}
                {modalSection === 'contacts' && modalDraft && (
                    <div className="space-y-3">
                        <div className="grid gap-3 md:grid-cols-2">
                            <div className="border p-2 space-y-1">
                                <DataFieldInput
                                    label="Primary Contact Name"
                                    id="primaryName"
                                    value={modalDraft.primaryName}
                                    onChange={(v) => updateModalDraft('primaryName', v)}
                                />
                                <DataFieldInput
                                    label="Primary Role / Relationship"
                                    id="primaryRole"
                                    value={modalDraft.primaryRole}
                                    onChange={(v) => updateModalDraft('primaryRole', v)}
                                />
                                <DataFieldInput
                                    label="Primary Phone / Email"
                                    id="primaryPhoneEmail"
                                    value={modalDraft.primaryPhoneEmail}
                                    onChange={(v) => updateModalDraft('primaryPhoneEmail', v)}
                                />
                                <DataFieldInput
                                    label="Primary Address"
                                    id="primaryAddress"
                                    type="textarea"
                                    value={modalDraft.primaryAddress}
                                    onChange={(v) => updateModalDraft('primaryAddress', v)}
                                    rows={3}
                                />
                            </div>

                            <div className="border p-2 space-y-1">
                                <DataFieldInput
                                    label="Backup Contact Name"
                                    id="backupName"
                                    value={modalDraft.backupName}
                                    onChange={(v) => updateModalDraft('backupName', v)}
                                />
                                <DataFieldInput
                                    label="Backup Role"
                                    id="backupRole"
                                    value={modalDraft.backupRole}
                                    onChange={(v) => updateModalDraft('backupRole', v)}
                                />
                                <DataFieldInput
                                    label="Backup Phone"
                                    id="backupPhone"
                                    value={modalDraft.backupPhone}
                                    onChange={(v) => updateModalDraft('backupPhone', v)}
                                />
                            </div>
                        </div>

                        <div>
                            <DataFieldInput
                                label="Notes"
                                id="contactsNote"
                                type="textarea"
                                value={modalDraft.note}
                                onChange={(v) => updateModalDraft('note', v)}
                                rows={4}
                            />
                        </div>
                    </div>
                )}

                {/* CARE TEAM EDIT */}
                {modalSection === 'careTeam' && modalDraft && (
                    <div className="space-y-3">
                        <div className="grid gap-3 md:grid-cols-2">
                            <div>
                                <DataFieldInput
                                    label="Primary Caregivers (one per line)"
                                    id="primaryCaregivers"
                                    type="textarea"
                                    value={modalDraft.primaryCaregivers}
                                    onChange={(v) => updateModalDraft('primaryCaregivers', v)}
                                    rows={6}
                                />
                            </div>

                            <div className="space-y-2">
                                <DataFieldInput
                                    label="RN / Case Manager"
                                    id="rnCaseManager"
                                    value={modalDraft.rnCaseManager}
                                    onChange={(v) => updateModalDraft('rnCaseManager', v)}
                                />
                                <DataFieldInput
                                    label="Scheduler"
                                    id="scheduler"
                                    value={modalDraft.scheduler}
                                    onChange={(v) => updateModalDraft('scheduler', v)}
                                />
                                <DataFieldInput
                                    label="Case Manager"
                                    id="caseManager"
                                    value={modalDraft.caseManager}
                                    onChange={(v) => updateModalDraft('caseManager', v)}
                                />
                            </div>
                        </div>
                    </div>
                )}
            </RetroModal>
        </div>
    );
};

export default ClientProfilePage;
