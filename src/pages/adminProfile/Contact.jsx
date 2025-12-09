import { useState } from "react";
import { RetroModal } from "../../components/RetroModal";
import axios from "axios";
import { ToastModal } from "../../components/ToastModal";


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
const EditContactModalContent = ({ formData, handleChange }) => {
    const FormField = ({ label, name, value, type = "text" }) => (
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
                className="p-2 border border-gray-400 bg-white shadow-inner focus:outline-none focus:border-blue-500 transition duration-150"/>
        </div>
    );

    return (
        <div className="p-2">
            <FormField 
                label="Email" 
                name="email" 
                value={formData.email} 
                handleChange={handleChange} 
                type="email" />
            <FormField 
                label="Phone" 
                name="phone" 
                value={formData.phone} 
                handleChange={handleChange} />
            <FormField 
                label="Address" 
                name="address" 
                value={formData.address} 
                handleChange={handleChange} />
            <FormField 
                label="City" 
                name="city" 
                value={formData.city} 
                handleChange={handleChange}/>
            <FormField 
                label="Country" 
                name="country" 
                value={formData.country} 
                handleChange={handleChange} />
        </div>
    );
};

export const Contact = ({userId}) => {
    const [contactData, setContactData] = useState(initialContactData);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [tempData, setTempData] = useState(initialContactData);
    const [isEditing, setIsEditing] = useState(false); 
    const [loading, setLoading] = useState(false);

    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');

    const openModal = () => {
        setTempData(contactData);
        setIsEditing(true);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setIsEditing(false);
    };

    const handleTempChange = (e) => {
        const { name, value } = e.target;
        setTempData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        setContactData(tempData);
        const PersonalrequestBody = {
            email:tempData.email,
            phone:tempData.phone,

        }
        const addressRequestBody = {
            address:{
                street:tempData.address,
                city:tempData.city,
                country:tempData.country,                
            }
        }  
        setLoading(true)
        try{
            const response = await axios.patch(
                `https://api.clockincare.com/User/${userId}`,
                addressRequestBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );
            if(response){
                const res = await axios.patch(
                    `https://api.clockincare.com/User/${userId}`,
                    PersonalrequestBody,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );
                if(res){
                    setShowPopUp(true);
                    setPopUpTitle("Overview");
                    setPopUpMessage("Overview details updatd successfully");
                    setIsEditing(false);
                    closeModal(); 
                }
            }

        }catch(error){
            console.log(error);
            setShowPopUp(true);
            setPopUpTitle("Caregiver Form");
            setPopUpMessage("Unable to update overviw at the moment!");
        } finally{
            setLoading(false);
        }

    };

    const handleClear = () => {
        setTempData(initialContactData);
    }
    
    const handleEdit = () => {
        setIsEditing(prev => !prev); 
    }

    return (
        <>
            {showPopUp && <ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}
            <div className="bg-white border shadow-md">
                <div className="flex background-color justify-between border-b items-center mb-2">
                    <h2 className="text-[14px] px-2 py-1 font-bold text-black">Contact Info</h2>
                    <button 
                        onClick={openModal}
                        className="retro-btn text-sm  px-3 m-2">
                        Edit
                    </button>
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
                onCliear={handleClear}
                isEditing={isEditing}>
                <EditContactModalContent
                    formData={tempData}
                    handleChange={handleTempChange}
                />
            </RetroModal>
        </>
    );
};