import React, { useState, useRef, useEffect, useCallback } from 'react';
import { RetroModal } from '../../../../components/RetroModal';
import { Pencil as Edit , MoreVertical} from 'lucide-react';
import { suggestAddress } from '../../../../utils/mapBox'; 

const GENDER_OPTIONS = ['Male', 'Female', 'Non-Binary', 'Prefer Not to Say'];


const userCountry = "us"; 


const getAddressComponent = (context, type) => {
    const component = context?.find(c => c.id.startsWith(type));
    return component ? component.text : '';
};

export const DataField = ({ label, value }) => (
    <div className="mb-2">
        <div className="uppercase tracking-wide text-[12px] font-semibold mb-0.5">{label}</div>
        <div className="text-[12px] whitespace-pre-line">{value || 'N/A'}</div>
    </div>
);

export const DataFieldInput = ({ label, value, onChange, type = 'text', options = [], ...props }) => {
    const inputClasses = 'w-full retro-input text-[12px]';
    let InputElement;

    if (type === 'select' && options.length > 0) {
        InputElement = (
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={inputClasses}>
                <option value="">Select...</option>
                {options.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                ))}
            </select>
        );
    } else if (type === 'textarea') {
        InputElement = (
            <textarea
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                className={inputClasses}
                rows={props.rows || 3}
            />
        );
    } else {
        InputElement = (
            <input
                type={type}
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                className={inputClasses}
                {...props}
            />
        );
    }

    return (
        <div className="mb-2">
            <label className="block uppercase tracking-wide text-black font-semibold mb-1 text-[12px]">
                {label}
            </label>
            {InputElement}
        </div>
    );
};

export const SectionCard = ({ title, onEditClick, children }) => {
    return (
        <div className="bg-white border relative shadow-legacy space-y-2">
            <div className="flex items-center justify-between px-2 py-1 back-color border-b">
                <h3 className="text-[11px] font-semibold text-white uppercase tracking-wide">{title}</h3>
                <div className='group'>
                    <div className='p-1 absolute top-[1px] right-1 hover:bg-blue-900'>
                        <MoreVertical size={14} className='text-white'/>
                    </div>
                    <div className='absolute right-2 top-7 z-10 px-2 py-1 border border-gray-100 bg-white shadow flex flex-col gap-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150'>
                        <button onClick={onEditClick} className='text-xs flex flex-row items-center gap-1'>
                            <Edit size={12}/>
                            Edit
                        </button>
                    </div>
                </div>
            </div>
            <div className="p-2">{children}</div>
        </div>
    );
};


// ------------------------------------
// NEW AUTOSUGGEST FIELD FOR PRIMARY ADDRESS
// ------------------------------------
const StreetAddressAutocompleteField = ({ label, value, onSelectAddress, onInputChange }) => {
    const [localInput, setLocalInput] = useState(value || "");
    const [suggestions, setSuggestions] = useState([]);
    const [isSuggestionSelected, setIsSuggestionSelected] = useState(!!value); 
    const inputRef = useRef(null);

    useEffect(() => {
        setLocalInput(value || "");
        setIsSuggestionSelected(!!value); 
    }, [value]);

    const fetchSuggestions = useCallback(async (query) => {
        try {
            const res = await suggestAddress(query, userCountry); 
            const filtered = res.filter(f => f.place_type.includes('address') || f.place_type.includes('poi'));
            setSuggestions(filtered || []);
        } catch (err) {
            console.error("Address suggestion failed:", err);
            setSuggestions([]);
        }
    }, []);

    const handleInput = (inputValue) => {
        setLocalInput(inputValue);
        onInputChange(inputValue); 
        setIsSuggestionSelected(false);
        setSuggestions([]);

        if (inputValue && inputValue.length >= 3) {
            fetchSuggestions(inputValue);
        }
    };
    
    const handleSelectSuggestion = (suggestion) => {

        const city = getAddressComponent(suggestion.context, 'place');
        const state = getAddressComponent(suggestion.context, 'region');
        const zip = getAddressComponent(suggestion.context, 'postcode');

        const street = suggestion.address && suggestion.text ? `${suggestion.address} ${suggestion.text}` : suggestion.place_name.split(',')[0];

        setLocalInput(street);
        onSelectAddress({ 
            street: street, 
            city: city, 
            state: state, 
            zip: zip 
        });
        
        setIsSuggestionSelected(true); 
        setSuggestions([]); 
        inputRef.current?.blur();
    };

    const handleAddressBlur = () => {
        setTimeout(() => {
            if (!isSuggestionSelected && localInput.trim() !== "") {
                onSelectAddress({ street: "", city: "", state: "", zip: "" });
            }
            setSuggestions([]);
        }, 100); 
    };


    return (
        <div className="relative mb-2">
            <label className="block uppercase tracking-wide text-black font-semibold mb-1 text-[12px]">
                {label}
            </label>
            <input
                ref={inputRef}
                type="text"
                value={localInput}
                onChange={(e) => handleInput(e.target.value)}
                onBlur={handleAddressBlur}
                className={`w-full retro-input text-[12px] ${!isSuggestionSelected && localInput ? 'border-red-500' : ''}`}
                placeholder={!isSuggestionSelected && localInput ? "Please select a suggested address" : "Start typing address..."}/>
            
            {/* Suggestions Dropdown */}
            {suggestions.length > 0 && (
                <div className="absolute z-20 w-full bg-white border border-gray-300 shadow-lg mt-1 max-h-40 overflow-y-auto">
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
            
            {!isSuggestionSelected && localInput && (
                <p className="text-red-500 text-[10px] mt-1">Address must be selected from the list.</p>
            )}
        </div>
    );
};


const Demographic = () => {
    const [demo, setDemo] = useState({
        preferredName: 'John Doe',
        maritalStatus: 'Single',
        gender: 'Male',
        primaryLanguage: 'English',
        livingSituation: 'Alone',
        primaryPhone: '(509) 555-1234',
        email: 'john.doe@example.com',
        street: '123 Main St',
        city: 'Anytown',
        state: 'WA',
        zip: '99163',
    });

    const [identification, setIdentification] = useState({
        dlNumber: 'D1234567',
        dlIssueDate: '2020-01-01',
        dlExpiration: '2025-01-01',
    });

    const [modalOpen, setModalOpen] = useState(false);
    const [modalSection, setModalSection] = useState(null); 
    const [modalDraft, setModalDraft] = useState(null);

    // OPEN MODAL
    const openEditModal = (section) => {
        if (section === 'demographics') setModalDraft({ ...demo });
        if (section === 'identification') setModalDraft({ ...identification });
        setModalSection(section);
        setModalOpen(true);
    };

    // CLOSE MODAL
    const closeModal = () => {
        setModalOpen(false);
        setModalSection(null);
        setModalDraft(null);
    };

    // UPDATE DRAFT (for standard inputs)
    const updateModalDraft = (key, value) => {
        setModalDraft((prev) => ({ ...prev, [key]: value }));
    };

    // UPDATE DRAFT (for address autofill)
    const updateAddressDraft = ({ street, city, state, zip }) => {
        setModalDraft((prev) => ({ 
            ...prev, 
            street: street, 
            city: city, 
            state: state, 
            zip: zip 
        }));
    };


    // SAVE HANDLER PASSED TO MODAL
    const handleSave = () => {
        if (modalSection === 'demographics') {
            setDemo({ ...modalDraft });
        }
        if (modalSection === 'identification') {
            setIdentification({ ...modalDraft });
        }
        closeModal();
    };


    const formatDate = (dateStr) => {
        if (!dateStr) return 'N/A';
        const date = new Date(dateStr);
        if (isNaN(date)) return dateStr; 
        return date.toLocaleDateString();
    };

    const primaryAddressDisplay = `${demo.street}\n${demo.city}, ${demo.state} ${demo.zip}`;

    return (
        <div className="space-y-4">
            {/* DEMOGRAPHICS (Display) */}
            <SectionCard title="Demographics & Primary Details" onEditClick={() => openEditModal('demographics')}>
                <div className="grid gap-3 md:grid-cols-2">
                    <DataField label="Preferred Name" value={demo.preferredName} />
                    <DataField label="Marital Status" value={demo.maritalStatus} />
                    <DataField label="Primary Language" value={demo.primaryLanguage} />
                    <DataField label="Living Situation" value={demo.livingSituation} />
                    <DataField label="Primary Phone" value={demo.primaryPhone} />
                    <DataField label="Email (optional)" value={demo.email} />
                    <DataField label="Gender" value={demo.gender} />
                    {/* Display combined primary address */}
                    <DataField label="Primary Address" value={primaryAddressDisplay} />
                </div>
            </SectionCard>

            {/* IDENTIFICATION (Display) */}
            <SectionCard title="Identification" onEditClick={() => openEditModal('identification')}>
                <div className="grid p-2 gap-3 md:grid-cols-3">
                    <DataField label="Driver License #" value={identification.dlNumber} />
                    <DataField label="DL Issue Date" value={formatDate(identification.dlIssueDate)} />
                    <DataField label="DL Expiration" value={formatDate(identification.dlExpiration)} />
                </div>
            </SectionCard>

            {/* MODAL */}
            <RetroModal
                open={modalOpen}
                onClose={closeModal}
                title={modalSection === 'demographics' ? 'Edit Demographics & Primary Details' : 'Edit Identification'}
                onSave={handleSave}>
                
                {modalDraft && modalSection === 'demographics' && (
                    <div className="grid gap-3">
                        {/* Standard Fields */}
                        <DataFieldInput label="Preferred Name" value={modalDraft.preferredName} onChange={(v) => updateModalDraft('preferredName', v)} />
                        <DataFieldInput label="Marital Status" value={modalDraft.maritalStatus} onChange={(v) => updateModalDraft('maritalStatus', v)} />
                        <DataFieldInput 
                            label="Gender" 
                            type="select" 
                            options={GENDER_OPTIONS} 
                            value={modalDraft.gender} 
                            onChange={(v) => updateModalDraft('gender', v)} 
                        />
                        <DataFieldInput label="Primary Language" value={modalDraft.primaryLanguage} onChange={(v) => updateModalDraft('primaryLanguage', v)} />
                        <DataFieldInput label="Living Situation" value={modalDraft.livingSituation} onChange={(v) => updateModalDraft('livingSituation', v)} />
                        <DataFieldInput label="Primary Phone" value={modalDraft.primaryPhone} onChange={(v) => updateModalDraft('primaryPhone', v)} />
                        <DataFieldInput label="Email (optional)" value={modalDraft.email} onChange={(v) => updateModalDraft('email', v)} />
                        
                        {/* --- Address Fields (New Logic) --- */}
                        <div className="col-span-full border-t pt-2 mt-2">
                            <h4 className="uppercase text-xs font-bold text-gray-700 mb-2">Primary Service Address</h4>
                        </div>

                        {/* 1. Street Address Autocomplete */}
                        <StreetAddressAutocompleteField 
                            label="Street Address" 
                            value={modalDraft.street} 
                            onInputChange={(v) => updateModalDraft('street', v)}
                            onSelectAddress={updateAddressDraft} // Autofills street, city, state, zip
                        />

                        {/* 2. City (Autofilled or editable) */}
                        <DataFieldInput label="City" value={modalDraft.city} onChange={(v) => updateModalDraft('city', v)} />
                        
                        {/* 3. State (Autofilled or editable) */}
                        <DataFieldInput label="State" value={modalDraft.state} onChange={(v) => updateModalDraft('state', v)} />
                        
                        {/* 4. Zip (Autofilled or editable) */}
                        <DataFieldInput label="ZIP/Postal Code" value={modalDraft.zip} onChange={(v) => updateModalDraft('zip', v)} />
                        
                        {/* Removed: Address Line 2 */}
                    </div>
                )}
                
                {modalDraft && modalSection === 'identification' && (
                    <div className="grid gap-3 md:grid-cols-3">
                        <DataFieldInput label="Driver License #" value={modalDraft.dlNumber} onChange={(v) => updateModalDraft('dlNumber', v)} />
                        <DataFieldInput label="DL Issue Date" type="date" value={modalDraft.dlIssueDate} onChange={(v) => updateModalDraft('dlIssueDate', v)} />
                        <DataFieldInput label="DL Expiration" type="date" value={modalDraft.dlExpiration} onChange={(v) => updateModalDraft('dlExpiration', v)} />
                    </div>
                )}
            </RetroModal>
        </div>
    );
};

export default Demographic;