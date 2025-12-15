import React, { useState,useRef, useEffect } from 'react';
import { Overview } from './Overview';
import { Benefits } from './Benefits';
import { Contact } from './Contact';
import PayTax from './PayTax';
import Timeoff from './Timeoff';
import MyDocuments from './MyDocuments';
import Security from './Security';
import Notifications from './Notifications';
import Employment from './Employment';
import Compensation from './Compesation';
import SkillsCertifications from './skills';
import Equipments from './Equipments';
import Emergency from './Emergency';
import Compliance from './Compliance';
import ActivityLogs from './ActivityLogs';
import Notes from './Notes';
import { ArrowLeftFromLine, Pencil, Mail, Phone, Calendar, Plus,X, Menu,ArrowLeft,CalendarCheck,Clock,FileChartColumnIncreasing,ChartBarStacked,MapPin, UserRoundIcon  } from 'lucide-react';
import { RetroModal } from '../../components/RetroModal';
import axios from 'axios';
import Loader from '../../components/Loader';
import userAvotor from "../../assets/user.png";
import { handleFetchUserId } from '../../api/admin';


const tabs = [
    "Contact",
    "Employment",
    "Compensation & Payroll",
    "Pay & Tax",
    "Benefits",
    "Skills & certs",
    "Time Off",
    "Equipments",
    "Documents",
    "Emergency Contact",
    "Compliance & Training",
    "Security",
    "Activity Logs",
    "Notifications",
    "Notes",
];

const Input = ({ label, placeholder, type = 'text', children }) => (
    <div>
        <label className="block text-sm font-medium text-gray-900 mb-1">{label}</label>
        <div className="relative">
            <input
                type={type}
                placeholder={placeholder}
                className="w-full retro-input py-2"
            />
            {children}
        </div>
    </div>
);

const Select = ({ label, defaultValue, options }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <select defaultValue={defaultValue} className="w-full retro-input py-2">
            {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
    </div>
);

const EditPersonalModalContent = () => (
    <div className="space-y-4">
        <Input label="First Name" />
        <Input label="Middle Name" />
        <Input label="Last Name" />
        <Input label="Preferred Name" />
        <Input label="DOB" placeholder="dd/mm/yyyy">
            <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-700 cursor-pointer" />
        </Input>
        <Select label="Gender" defaultValue="Male" options={["Male", "Female", "Other"]} />
    </div>
);

const ManageDevicesModalContent = () => {
    const DeviceRow = ({ device, lastSeen, ip }) => (
        <tr className="border-b last:border-b-0">
            <td className="p-2 text-sm text-gray-900">{device}</td>
            <td className="p-2 text-sm text-gray-900">{lastSeen}</td>
            <td className="p-2 text-sm text-gray-900">{ip}</td>
            <td className="p-2 text-right">
                <button className="retro-btn">Revoke</button>
            </td>
        </tr>
    );

    return (
        <div className="space-y-4">
            <table className="min-w-full divide-y border">
                <thead className='table-background-color'>
                    <tr className="text-left text-xs font-semibold uppercase tracking-wider text-gray-900">
                        <th className="p-2">Device</th>
                        <th className="p-2">Last Seen</th>
                        <th className="p-2">IP</th>
                        <th className="p-2 text-right">Action</th>
                    </tr>
                </thead>
                <tbody>
                    <DeviceRow device="MacBook Pro • Chrome 117" lastSeen="2025-10-18 09:32" ip="73.162.*.*" />
                    <DeviceRow device="iPhone 15 • App v2.4" lastSeen="2025-10-17 21:10" ip="10.0.0.21" />
                </tbody>
            </table>
            <p className="text-xs text-right text-gray-500 pt-2">
                Revoke a device to sign it out immediately.
            </p>
        </div>
    );
};

export const ProfileCard = ({ activeEmployee, setActivePage }) => {
    const [image, setImage] = useState(activeEmployee?.image || "https://images.unsplash.com/photo-1761522001036-dc4a66722464?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=387");


    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => setImage(reader.result);
            reader.readAsDataURL(file);
        }
    };



    const employee = activeEmployee ?? {
        name: "Jemima Awiti",
        title: "System Administrator",
        dept: "Admin",
    };

    return (
        <div className="background-color relative border h-auto w-full md:w-80 flex flex-col items-center  top-0">
            <div className='flex justify-between w-full p-2 back-color'>
                {activeEmployee && (
                    <ArrowLeftFromLine
                        onClick={() => setActivePage("Employees")}
                        className='text-white cursor-pointer'
                    />
                )}
                <span className='text-[14px] font-semibold text-white'>Profile Overview</span>
            </div>

            <div className="flex mt-1 flex-col sm:flex-row gap-4 items-center sm:items-start w-full p-2">
                <div className="relative">
                    <img src={image} alt="Profile" className="w-24 h-34 rounded-sm object-cover border-4 border-white shadow-md"/>
                    <label htmlFor="upload" className="absolute bottom-0 right-0 bg-blue-600 text-white rounded-full p-1 cursor-pointer hover:bg-blue-700 transition" title="Change profile photo">
                        <Plus className="w-4 h-4" />
                    </label>
                    <input id="upload" type="file" accept="image/*" onChange={handleImageChange} className="hidden"/>
                </div>

                <div className="text-center sm:text-left space-y-1">
                    <h2 className="text-lg font-semibold text-gray-800">{employee.name}</h2>
                    <p className="text-xs text-gray-500">{employee.title}</p>
                    <div className="mt-2 space-y-1">
                        <p className="text-gray-600 text-sm">
                            <span className="font-medium text-gray-700">EMP-2048-73</span>
                        </p>
                        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded">Administrator</span>
                        <div>
                            <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded">Active</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full text-sm text-gray-700 p-2">
                <div className="flex justify-between flex-wrap gap-2">
                    <div className="flex flex-col gap-1">
                        <span className="text-gray-900">{employee.dept || 'Admin'}</span>
                        <span className="text-gray-900">Location</span>
                    </div>
                    <div className="flex flex-col gap-1 text-right">
                        <span className="font-medium">{employee.name}</span>
                        <span className="font-medium">Nairobi, Kenya</span>
                    </div>
                </div>
            </div>
        </div>
    );
};


const NavBar = ({ activeTab, setActiveTab }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <div className="background-color border border-black shadow-[inset_-1px_-1px_0_0_#000,inset_1px_1px_0_0_#fff,inset_-2px_-2px_0_0_#808080,inset_2px_2px_0_0_#dfdfdf] mt-0 px-4 sticky top-0 z-20">

            {/* Mobile Menu */}
            <div
                className={`fixed top-0 left-0 h-full w-full background-color z-50 transform ${
                    isMenuOpen ? 'translate-x-0' : '-translate-x-full'
                } transition-transform duration-300 ease-in-out md:hidden`}>
                <div className="flex justify-end p-4">
                    <button onClick={toggleMenu} className="text-black">
                        <X size={24} />
                    </button>
                </div>
                <nav className="flex p-2  flex-col">
                    {tabs.map((tab, index) => (
                        <button
                            key={index}
                            className="block dark-blue-text text-[14px] font-[500] py-2 hover:bg-[#c3c0b9] rounded w-full text-left"
                            onClick={() => {
                                setActiveTab(tab);
                                localStorage.setItem('AdminProfiletabs', tab);
                                setIsMenuOpen(false);
                            }}>
                            {tab}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex flex-wrap gap-1 text-[12px] items-center">
                {tabs.map((tab, index) => (
                    <div key={index} className="relative group cursor-pointer">
                        <button
                            onClick={() => setActiveTab(tab)}
                            className="flex gap-[2px] flex-col items-center px-1 py-1 whitespace-nowrap">
                            <span className="dark-blue-text text-[10px] font-bold uppercase mb-[2px]">
                                {tab}
                            </span>
                            <span
                                className={`absolute -bottom-[0px] left-0 h-[3px] transition-all bg-black duration-300 ${
                                    activeTab === tab ? 'w-full' : 'w-0 group-hover:w-full'
                                }`}
                            ></span>
                        </button>
                    </div>
                ))}
            </div>

            {/* Mobile toggle button */}
            <div className="flex md:hidden justify-between items-center">
                <button onClick={toggleMenu} className="text-black">
                    <Menu size={24} />
                </button>
                <span className="text-[14px] font-bold">{activeTab}</span>
            </div>
        </div>
    );
};

const AdminProfile = ({ setActivePage, activeEmployee,user }) => {
    const [userFullDetails, setUserFullDetails] = useState({});
    const person = {
        firstName: "Peter",
        middleName: "mbio",
        lastName: "Mberere",
        jobTitle: "Director, Demand Generation",
        phone: "+25412345678",
        email: "mbiopeter401@gmail.com",
        hireDate: "Aug 28, 2009",
        department: "Engineering",
        location: "Seattle, WA",
        image:{user},
        ...activeEmployee
    };
    const [userId, setUserId] = useState();
    const [image, setImage] = useState(null);

    const handleFetchImage = async () => {
        try {
            const response = await axios.get(
                `https://api.clockincare.com/SYS/sys?userIdFlt=${userId}&desc=gettingUserProfilePathByUserId&token=MhLoxqAbjwyU5Cdagg15kPdYNCOslawP8QTtsXyiRg0FPbAfS93eQK4JBjPnPtJ%2BKx%2BTby05ytDFlGJOb9y0w3MULD6MBq3te7cJTUJjq0kKh0%2BdgnrkTO0KFYG%2BMeEfGcPArPSJD7UvMUzPsd8%2BotrPtDtTRnrgfCTeMtDXlIFChkGeJXAICY%2FMqOcYtzg01cnXydV6g5LKaFebvQp9DHQYX%2Bw597Xn2LrFMs4Z0E6kPmCqNUim7llYmCwTpgn1p%2FS8Bt5z0uM%3D`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );
            if (!response.data || response.data.length === 0 || !response.data[0].profilePath) {
                return null;
            }

            const userImagePath = response.data[0].profilePath;
            const imageResponse = await axios.get(
                `https://api.clockincare.com${userImagePath}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    },
                    responseType: 'blob' 
                }
            );
            const imageUrl = URL.createObjectURL(imageResponse.data);
            return imageUrl;

        } catch (error) {
            console.error('Failed to fetch image:', error);
            return null;
        }
    };

    const [activeTab, setActiveTab] = useState('Contact');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeviceModalOpen, setIsDeviceModalOpen] = useState(false);


    const toggleMenu = () => setIsMenuOpen(s => !s);


    useEffect(() => {
        const load = async () => {
            const currentId = await handleFetchUserId();
            
            if (activeEmployee) {
                setUserId(activeEmployee.id);
            } else {
                setUserId(currentId);
            }
        };

        load();
    }, []);


    useEffect(() => {
        if (!userId) return; 

        const fetchImageData = async () => {
            const imageUrl = await handleFetchImage();
            if (imageUrl) {
                setImage(imageUrl);
            }
        };

        fetchImageData();
    }, [userId]);

    console.log("userId:", userId)
    const renderContent = () => {
        switch (activeTab) {
            case "Contact": return <Contact userId={userId} />;
            case "Employment": return <Employment activeEmployee={activeEmployee} userId={userId} />;
            case "Compensation & Payroll": return <Compensation activeEmployee={activeEmployee} />;
            case "Skills & certs": return <SkillsCertifications activeEmployee={activeEmployee} userId={userId}/>;
            case "Equipments": return <Equipments activeEmployee={activeEmployee} userId={userId} />;
            case "Emergency Contact": return <Emergency activeEmployee={activeEmployee} />;
            case "Compliance & Training": return <Compliance activeEmployee={activeEmployee} userId={userId}/>;
            case "Activity Logs": return <ActivityLogs />;
            case "Notes": return <Notes userId={userId}/>;
            case "Benefits": return <Benefits activeEmployee={activeEmployee} />;
            case "Pay & Tax": return <PayTax />;
            case "Time Off": return <Timeoff activeEmployee={activeEmployee} userId={userId} />;
            case "Documents": return <MyDocuments />;
            case "Security": return <Security />;
            case "Notifications": return <Notifications activeEmployee={activeEmployee} />;
            default:
                return <div className="background-color shadow-md p-6 text-gray-800 border rounded-lg">No content available for {activeTab}.</div>;
        }
    };

    const [loading, setLoading] = useState(false);

    const handleSave = async (file, base64Image) => {
        if (!file) {
            console.log("No image uploaded");
            return;
        }

        try {
            setLoading(true);
            const token = localStorage.getItem("token");
            if (!token) throw new Error("Authorization token not found.");

            const fileName = file.name;
            const fileExtension = file.name.split(".").pop();
            const fileType = file.type;
            const fileSize = file.size;

            // clean base64
            const fileBase64 = base64Image.split(",")[1];

            const requestBody ={
                fileName,
                fileExtension:fileExtension,
                fileData: fileBase64,
                fileType,
                fileSizeInBytes: fileSize.toString(),
                tag: "ProfilePhoto",
                description: "",
                user: { userId }
            }
            console.log('requestBody:', JSON.stringify(requestBody, null, 4));

            const upload = await axios.post(
                "https://api.clockincare.com/UserAttachment",
                requestBody,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            const id = upload.data?.userAttachmentId;
            if (!id) throw new Error("No userAttachmentId returned");
            console.log('id:',id)
            await axios.patch(
                `https://api.clockincare.com/User/${userId}`,
                { profilePath: `/attachmentBytes/UserAttachment/${id}` },
                { headers: { Authorization: `Bearer ${token}` } }
            );
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    console.log('User ID:', userId);

    const [fetching, setfetching] = useState(false);
    const handleFetchUserDetails = async () => {
        setfetching(true);
        try{
            if(!userId) return;
            const data = await axios.get(
                `https://api.clockincare.com/User/${userId}`,
                addressRequestBody,
                { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
            )
            const userData = data[0];
            return userData;
        }catch(error){

        }finally{
            setfetching(false)
        }
    }

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Profile Header */}
            <div className="w-full bg-[#0096D6] px-8 py-6 shadow-md sticky top-0 z-20 flex flex-col md:flex-row items-center md:items-start">
                <div className="relative">
                    <div className="absolute -bottom-28 left-14 w-32 h-32 rounded-full overflow-hidden border-4 border-white flex items-center justify-center">
                        {loading ? <Loader type='white'/> :<img src={image || userAvotor} alt="avatar" className="w-full h-full object-cover" />}
                    </div>

                    {/* Edit Icon */}
                    <label
                        htmlFor="profileUpload"
                        className="absolute -bottom-26 left-36 w-9 h-9 rounded-full bg-[#0096D6] border-2 border-white flex items-center justify-center shadow-md cursor-pointer hover:bg-[#0096D6] transition"
                        title="Change profile photo">
                        <Pencil className="text-white w-4 h-4" />
                    </label>

                    {/* Hidden File Input */}
                    <input
                        id="profileUpload"
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                            const selectedFile = e.target.files[0];
                            if (!selectedFile) return;

                            const reader = new FileReader();
                            reader.onload = async () => {
                                setImage(reader.result);
                                await handleSave(selectedFile, reader.result);
                            };

                            reader.readAsDataURL(selectedFile);
                        }}
                        className="hidden"
                    />
                </div>
                <div className='flex items-center gap-2 ml-0 md:ml-65 mt-32 md:mt-0'>
                    {activeEmployee &&<button 
                        onClick={() => setActivePage('Employees')} 
                        className=" bg-white absolute top-8 left-4 p-2 rounded-full shadow hover:bg-gray-100 transition flex items-center justify-center"
                        title="Go Back">
                        <ArrowLeft className="w-5 h-5 text-[#0096D6]" />
                    </button>}
                    <div className=" text-white ">
                        <div className="text-2xl font-semibold">{person?.name || user?.fullName}</div>
                        <div className="text-sm opacity-90">{person?.jobTitle}</div>
                    </div>
                </div>
                <div className="ml-auto flex flex-col md:flex-row items-center gap-2 mt-4 md:mt-0">
                    <button onClick={() => setIsEditModalOpen(true)} className="bg-white text-[#0096D6] hover:bg-gray-100 px-4 py-2 rounded text-sm shadow-sm">
                        Edit Personal Info
                    </button>
                    <button onClick={() => setIsDeviceModalOpen(true)} className="bg-white text-[#0096D6] hover:bg-gray-100 px-4 py-2 rounded text-sm shadow-sm">
                        Manage Devices
                    </button>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-2">

                {/* Sidebar */}
                <aside className="w-72 mt-10 p-5 sticky top-[150px] self-start">
                    <div className="mt-6 text-sm text-gray-700">
                        {/* Phone */}
                        <div className="flex pl-10 items-start gap-3">
                            <Phone className='w-5' /> 
                            <div>
                                <div className="text-xs text-gray-500">Phone</div>
                                <div className="text-sm">{person?.phone}</div>
                            </div>
                        </div>

                        {/* email */}
                        <div className="flex pl-10 items-start gap-3 mt-2">
                            <Mail className='w-5' /> 
                            <div>
                                <div className="text-xs text-gray-500">Email</div>
                                <div className="text-sm">{person?.email}</div>
                            </div>
                        </div>

                        {/* Additional details */}
                        <div className="mt-4 flex flex-col pl-10 border-t border-gray-200 pt-4 text-xs text-gray-500 space-y-2">
                            <div className="flex items-start gap-3 mt-2">
                                <CalendarCheck  className='w-5' /> 
                                <div>
                                    <div className="text-xs text-[#0096D6] font-bold">Hire Date</div>
                                    <div className="text-sm ">{person?.hireDate}</div>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 mt-2">
                                <Clock className='w-5' /> 
                                <div>
                                    <div className="text-xs text-[#0096D6] font-bold">Time with Company</div>
                                    <div className="text-sm ">4y • 2m • 10d</div>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 mt-2">
                                <FileChartColumnIncreasing  className='w-5' /> 
                                <div>
                                    <div className="text-xs text-[#0096D6] font-bold">Status</div>
                                    <div className="text-sm ">Full time</div>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 mt-2">
                                <ChartBarStacked  className='w-5' /> 
                                <div>
                                    <div className="text-xs text-[#0096D6] font-bold">Department</div>
                                    <div className="text-sm ">{person?.department}</div>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 mt-2">
                                <MapPin  className='w-5' /> 
                                <div>
                                    <div className="text-xs text-[#0096D6] font-bold">Location</div>
                                    <div className="text-sm ">{person?.location}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Content */}
                <main className="flex-1 bg-white border overflow-auto">
                    <NavBar
                        isMenuOpen={isMenuOpen}
                        setIsMenuOpen={setIsMenuOpen}
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                        toggleMenu={toggleMenu}
                    />
                    <div className="p-2 h-[80vh] overflow-auto">{renderContent()}</div>
                </main>
            </div>

            {/* Retro Modals */}
            <RetroModal open={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Personal Info">
                <EditPersonalModalContent />
            </RetroModal>
            <RetroModal open={isDeviceModalOpen} onClose={() => setIsDeviceModalOpen(false)} title="Manage Devices">
                <ManageDevicesModalContent />
            </RetroModal>
        </div>
    );
};

export default AdminProfile;
