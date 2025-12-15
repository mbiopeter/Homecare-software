import React, { useState, useCallback, memo } from "react";
// --- REQUIRED IMPORTS ---
import { RetroModal } from "../../components/RetroModal";
import { ToastModal } from "../../components/ToastModal";
import axios from "axios";
import { MoreVertical, Edit } from 'lucide-react'; 

const initialContactData = {
    email: "jordan.mboya@tekobliss.com",
    phone: "+1 (415) 555-0137",
    address: "600 Market St",
    city: "San Francisco, CA 94104",
    country: "USA",
};


const ContactInfoPair = ({ label, value }) => (
    <div className="flex py-2">
        <span className="w-1/3 text-gray-700 font-medium">{label}</span>
        <span className="w-2/3 text-gray-800 font-semibold">{value}</span>
    </div>
);

const FormField = memo(({ label, name, value, handleChange, type = "text" }) => (
    <div className="flex flex-col mb-4">
        <label htmlFor={name} className="text-sm font-medium text-gray-700 mb-1">
            {label}
        </label>
        <input
            type={type}
            id={name}
            name={name}
            value={value}
            onChange={handleChange}
            className="p-2 border border-gray-400 bg-white shadow-inner focus:outline-none focus:border-blue-500 transition duration-150"
        />
    </div>
));
FormField.displayName = 'FormField';

const EditContactModalContent = ({ formData, handleChange }) => {
    return (
        <div className="p-2">
            <FormField label="Email" name="email" value={formData.email} handleChange={handleChange} type="email" />
            <FormField label="Phone" name="phone" value={formData.phone} handleChange={handleChange} />
            <FormField label="Address" name="address" value={formData.address} handleChange={handleChange} />
            <FormField label="City" name="city" value={formData.city} handleChange={handleChange} />
            <FormField label="Country" name="country" value={formData.country} handleChange={handleChange} />
        </div>
    );
};

export const Contact = ({ userId }) => {
    const [contactData, setContactData] = useState(initialContactData);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [tempData, setTempData] = useState(initialContactData); 
    const [isEditing, setIsEditing] = useState(false); 
    const [loading, setLoading] = useState(false);

    const [showPopUp, setShowPopUp] = useState(false);
    const [popUpTitle, setPopUpTitle] = useState('');
    const [popUpMessage, setPopUpMessage] = useState('');

    const openModal = useCallback(() => {
        setTempData(contactData);
        setIsEditing(true);
        setIsModalOpen(true);
    }, [contactData]);
    const closeModal = useCallback(() => {
        setIsModalOpen(false);
        setIsEditing(false);
    }, []);
    const handleTempChange = useCallback((e) => {
        const { name, value } = e.target;
        setTempData(prev => ({ ...prev, [name]: value }));
    }, []);
    const handleClear = useCallback(() => {
        setTempData(contactData);
    }, [contactData]);
    const onEditClick = useCallback(() => {
        openModal();
    }, [openModal]);


    const handleSave = async () => {
        const PersonalrequestBody = {
            email: tempData.email,
            phone: tempData.phone,
        };
        const addressRequestBody = {
            address: {
                street: tempData.address,
                city: tempData.city,
                country: tempData.country,                 
            }
        }; 
        
        console.log("PersonalrequestBody:", JSON.stringify(PersonalrequestBody, null, 4));
        console.log("addressRequestBody:", JSON.stringify(addressRequestBody, null, 4));
        
        setLoading(true);
        try {
            // 1. PATCH request for address information
            const addressResponse = await axios.patch(
                `https://api.clockincare.com/User/${userId}`,
                addressRequestBody,
                { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
            );
            if (addressResponse) {
                console.log("address response:", addressResponse);
                // 2. PATCH request for personal information (phone/email)
                const personalResponse = await axios.patch(
                    `https://api.clockincare.com/User/${userId}`,
                    PersonalrequestBody,
                    { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
                );
                if (personalResponse) {
                    console.log("personal response:", personalResponse);
                    
                    // Update main state only on success of both requests
                    setContactData(tempData);

                    setShowPopUp(true);
                    setPopUpTitle("Overview");
                    setPopUpMessage("Overview details updated successfully");
                    closeModal(); 
                }
            }

        } catch (error) {
            console.error("API error:", error);
            
            // Do not update setContactData(tempData) on failure
            setShowPopUp(true);
            setPopUpTitle("Caregiver Form");
            setPopUpMessage("Unable to update overview at the moment!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {showPopUp && <ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}
            
            <div className="bg-white border shadow-md relative">
                <div className="flex items-center justify-between px-2 py-1 back-color border-b">
                    <h3 className="text-[11px] font-semibold text-white uppercase tracking-wide">Contact Info</h3>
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


                <div className="space-y-1 p-6">
                    <ContactInfoPair label="Email" value={contactData.email} />
                    <ContactInfoPair label="Phone" value={contactData.phone} />
                    <ContactInfoPair label="Address" value={contactData.address} />
                    <ContactInfoPair label="City" value={contactData.city} />
                    <ContactInfoPair label="Country" value={contactData.country} />
                </div>
            </div>
            
            <RetroModal
                loading={loading}
                open={isModalOpen}
                onClose={closeModal}
                title="Edit Contact Information"
                onSave={handleSave}
                onClear={handleClear}
                isEditing={isEditing}>
                <EditContactModalContent
                    formData={tempData} 
                    handleChange={handleTempChange} 
                />
            </RetroModal>
        </>
    );
};