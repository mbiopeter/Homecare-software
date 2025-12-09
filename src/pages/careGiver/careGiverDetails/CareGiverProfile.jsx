import React, { useState, useCallback,useMemo, useEffect, useContext } from 'react';
import { getGlobalCaregiverDetails, VisitsContext } from '../../../api/FetchContextApi';
import { useParams } from 'react-router-dom';
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import isBetween from "dayjs/plugin/isBetween";
import {ToastModal} from '../../../components/ToastModal';
import axios from 'axios';
import { handleFetchSpecificDetails } from '../../../api/AllCaregiversApi';
import Loader from '../../../components/Loader';
import CaregiverAppLogin from '../../clients/MobileLogin';

dayjs.extend(duration);
dayjs.extend(isBetween);

const DataField = ({ label, value }) => (
    <div>
        <div className="uppercase tracking-wide text-legacy-muted font-semibold mb-0.5">
            {label}
        </div>
        <div className="text-legacy-text">
            {value || 'N/A'}
        </div>
    </div>
);

const DataFieldInput = ({ label, id, type = 'text', value, onChange, options = [], ...props }) => {
    const inputClasses = "w-full retro-input";
    let InputElement;
    if (options.length > 0 && type === 'select') {
        InputElement = (
            <select
                id={id}
                name={id}
                value={value}
                onChange={onChange}
                className={inputClasses}>
                <option value="">Select...</option>
                {options.map(option => (
                    <option key={option} value={option}>{option}</option>
                ))}
            </select>
        );
    } else {
        InputElement = (
            <input
                id={id}
                name={id}
                type={type}
                value={value || ''}
                onChange={onChange}
                className={inputClasses}
                {...props}
            />
        );
    }

    return (
        <div>
            <label htmlFor={id} className="block uppercase tracking-wide text-legacy-muted font-semibold mb-1">
                {label}
            </label>
            {InputElement}
        </div>
    );
};


const OverviewTab = ({ selectedEntity }) => {
    const { clientId } = useParams();

    const initialClinical = {
        primaryRole: selectedEntity?.primaryRole || "Caregiver",
        yearsOfExperience: selectedEntity?.yearsOfExperience || 0,
        skills: selectedEntity?.skills || "-",
        region: selectedEntity?.region || "-",
    };

    const schedule = {
        standardAvailability: selectedEntity?.cargiver?.caregiverAvailabilitys?.dayOfWeek || "-",
        maxWeeklyHours: selectedEntity?.cargiver?.caregiverAvailabilitys?.maxHours || "-",
        weeklyVisits: /* selectedEntity?.visits ||  */[],
    };

    // Initial state for compliance
    const initialCompliance = {
        backgroundCheck: selectedEntity?.backgroundCheck || "false",
        backgroundCheckExpiry: selectedEntity?.backgroundCheckExpiry || "false",
        tbTest: selectedEntity?.tbTest || "-",
        tbTestDue: selectedEntity?.tbTestDue || "-",
        firstAid: selectedEntity?.firstAid || "-",
        firstAidDue: selectedEntity?.firstAidDue || "-",
        hcaCredentialsStatus: selectedEntity?.hcaCredentialsStatus || "-",
        hcaCredentialsLicenseNumber: selectedEntity?.hcaCredentialsLicenseNumber || "-",
    };

    // States for editing
    const [clinical, setClinical] = useState(initialClinical);
    const [tempClinical, setTempClinical] = useState(initialClinical);
    const [isClinicalEditing, setIsClinicalEditing] = useState(false);

    const [compliance, setCompliance] = useState(initialCompliance);
    const [tempCompliance, setTempCompliance] = useState(initialCompliance);
    const [isComplianceEditing, setIsComplianceEditing] = useState(false);

    const [loading, setLoading] = useState(false);
    const [showPopUp, setShowPopUp] = useState(false);
    const [popUpTitle, setPopUpTitle] = useState('');
    const [popUpMessage, setPopUpMessage] = useState('');

    // Handlers for input changes
    const handleClinicalChange = (e) => {
        const { name, value } = e.target;
        setTempClinical(prev => ({ ...prev, [name]: value }));
    };

    const handleComplianceChange = (e) => {
        const { name, value } = e.target;
        setTempCompliance(prev => ({ ...prev, [name]: value }));
    };

    // Save handlers
    const handleSave = async (section) => {
        setLoading(true);
        let tempData, setDataFn, endpointLabel;
        switch (section) {
            case 'clinical':
                tempData = tempClinical;
                setDataFn = setClinical;
                endpointLabel = 'Clinical Summary';
                break;
            case 'compliance':
                tempData = tempCompliance;
                setDataFn = setCompliance;
                endpointLabel = 'Compliance Status';
                break;
            default:
                return;
        }

        try {
            const response = await axios.patch(
                `https://api.clockincare.com/Caregiver/${clientId}`,
                tempData,
                { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
            );

            if (response) {
                setDataFn(tempData);
                if (section === 'clinical') setIsClinicalEditing(false);
                if (section === 'compliance') setIsComplianceEditing(false);

                setShowPopUp(true);
                setPopUpTitle(endpointLabel);
                setPopUpMessage(`${endpointLabel} updated successfully!`);
            }
        } catch (error) {
            console.error(`Error updating ${section}`, error);
            setShowPopUp(true);
            setPopUpTitle(endpointLabel);
            setPopUpMessage(`Unable to update ${endpointLabel.toLowerCase()}.`);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = (section) => {
        switch (section) {
            case 'clinical':
                setTempClinical(clinical);
                setIsClinicalEditing(false);
                break;
            case 'compliance':
                setTempCompliance(compliance);
                setIsComplianceEditing(false);
                break;
            default:
                break;
        }
    };

    return (
        <>
            {showPopUp && <ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}

            <section id="tab-overview" className="tab-panel space-y-4">
                <div className='flex flex-row gap-2'>
                    {/* Clinical Summary */}
                    <div className="border w-1/2">
                        <div className="flex items-center background-color text-black font-bold px-2 py-1 border-b justify-between mb-2">
                            <h3 className="text-[11px] font-semibold text-legacy-header uppercase tracking-wide">
                                Clinical Summary
                            </h3>
                            {!isClinicalEditing ? (
                                <button onClick={() => setIsClinicalEditing(true)} className="text-[10px] retro-btn py-1">Edit</button>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] text-amber-600 font-semibold">Editing...</span>
                                    <button onClick={() => handleCancel('clinical')} className="text-[10px] retro-btn py-1">Cancel</button>
                                    <button onClick={() => handleSave('clinical')} className="text-[10px] retro-btn py-1">{loading ? 'Saving...' : 'Save Changes'}</button>
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-2 p-2">
                            {!isClinicalEditing ? (
                                <>
                                    <DataField label="Primary Role" value={clinical.primaryRole || 'N/A'} />
                                    <DataField label="Years of Experience" value={clinical.yearsOfExperience || 'N/A'} />
                                    <div className="col-span-2">
                                        <DataField label="Key Skills" value={clinical.skills || 'N/A'} />
                                    </div>
                                    <div className="col-span-2">
                                        <DataField label="Service Areas" value={clinical.region || 'N/A'} />
                                    </div>
                                </>
                            ) : (
                                <>
                                    <DataFieldInput label="Primary Role" id="primaryRole" name="primaryRole" value={tempClinical.primaryRole} onChange={handleClinicalChange} />
                                    <DataFieldInput label="Years of Experience" id="yearsOfExperience" name="yearsOfExperience" value={tempClinical.yearsOfExperience} onChange={handleClinicalChange} />
                                    <DataFieldInput label="Key Skills" id="skills" name="skills" value={tempClinical.skills} onChange={handleClinicalChange} />
                                    <DataFieldInput label="Service Areas" id="region" name="region" value={tempClinical.region} onChange={handleClinicalChange} />
                                </>
                            )}
                        </div>
                    </div>

                    {/* Schedule & Availability (view only) */}
                    <div className="border w-1/2">
                        <div className="flex items-center back-color text-white p-2 border-b justify-between mb-2">
                            <h3 className="text-[11px] font-semibold text-legacy-header uppercase tracking-wide">
                                Schedule & Availability
                            </h3>
                        </div>

                        <div className="grid grid-cols-2 gap-2 p-2">
                            <DataField label="Standard Availability" value={schedule.standardAvailability || 'N/A'} />
                            <DataField label="Max Weekly Hours" value={schedule.maxWeeklyHours || 'N/A'} />
                            <div className="border-t col-span-2 p-2">
                                <div className="uppercase tracking-wide text-legacy-muted font-semibold mb-1">
                                    This Week’s Visits
                                </div>
                                <ul className="space-y-1">
                                    {(schedule.weeklyVisits.length > 0 ? schedule.weeklyVisits : ['No visits scheduled']).map((visit, idx) => (
                                        <li key={idx}>• {visit}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Compliance Status */}
                <div className="border">
                    <div className="flex items-center background-color text-black font-bold px-2 py-1 border-b justify-between mb-2">
                        <h3 className="text-[11px] font-semibold text-legacy-header uppercase tracking-wide">
                            Compliance Status
                        </h3>
                        {!isComplianceEditing ? (
                            <button onClick={() => setIsComplianceEditing(true)} className="text-[10px] retro-btn py-1">Edit</button>
                        ) : (
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] text-amber-600 font-semibold">Editing...</span>
                                <button onClick={() => handleCancel('compliance')} className="text-[10px] retro-btn py-1">Cancel</button>
                                <button onClick={() => handleSave('compliance')} className="text-[10px] retro-btn py-1">{loading ? 'Saving...' : 'Save Changes'}</button>
                            </div>
                        )}
                    </div>

                    <div className="grid gap-3 md:grid-cols-4 p-2">
                        {!isComplianceEditing ? (
                            <>
                                <DataField label="Background Check" value={compliance.backgroundCheck || 'N/A'} />
                                <DataField label="TB Test" value={compliance.tbTest || 'N/A'} />
                                <DataField label="CPR / First Aid" value={compliance.cprFirstAid || 'N/A'} />
                                <DataField label="PNA/HCA Credential" value={compliance.hcaCredentialsStatus || 'N/A'} />
                            </>
                        ) : (
                            <>
                                <DataFieldInput label="Background Check" id="backgroundCheck" name="backgroundCheck" value={tempCompliance.backgroundCheck} onChange={handleComplianceChange} />
                                <DataFieldInput label="TB Test" id="tbTest" name="tbTest" value={tempCompliance.tbTest} onChange={handleComplianceChange} />
                                <DataFieldInput label="CPR / First Aid" id="cprFirstAid" name="cprFirstAid" value={tempCompliance.cprFirstAid} onChange={handleComplianceChange} />
                                <DataFieldInput label="PNA/HCA Credential" id="hcaCredentialsStatus" name="hcaCredentialsStatus" value={tempCompliance.hcaCredentialsStatus} onChange={handleComplianceChange} />
                            </>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
};

const DemographicsTab = ({selectedEntity}) => {
    const {clientId } = useParams();

    const calculateAge = (dob) => {
        if (!dob) return "-";
        const birth = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        return age;
    };


    const initialDemographics = {
        firstName: selectedEntity?.user?.firstName || "-",
        middleInitial: selectedEntity?.middleName || "-",
        lastName: selectedEntity?.lastName || "-",
        goesBy: selectedEntity?.nickName || "-",
        gender:selectedEntity?.gender || "-",
        ethnicity: selectedEntity?.race || "-",
        dob: selectedEntity?.dateOfBirth || "-", 
        age: calculateAge(selectedEntity?.dateOfBirth),
        ssn: selectedEntity?.ssn || '3832235289624',
    };

    const initialIdentification = {
        dlNumber: selectedEntity?.drivingLicenseNumber || '-',
        dlIssueDate: selectedEntity?.drivingLicenseNumberIssueDate ,
        dlExpiration: selectedEntity?.drivingLicenseNumberExpirationDate ,
    };

    // State for demographics section
    const [demographics, setDemographics] = useState(initialDemographics);
    const [tempDemographics, setTempDemographics] = useState(initialDemographics);
    const [isDemoEditing, setIsDemoEditing] = useState(false);
    const [loading, setLoading] = useState(false);

    // State for identification section
    const [identification, setIdentification] = useState(initialIdentification);
    const [tempIdentification, setTempIdentification] = useState(initialIdentification);
    const [isIdEditing, setIsIdEditing] = useState(false);

    // Handler for all temp input changes
    const handleDemoChange = useCallback((e) => {
        setTempDemographics(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }, []);

    const handleIdChange = useCallback((e) => {
        setTempIdentification(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }, []);

    const handleEditDemo = () => {
        setTempDemographics(demographics); 
        setIsDemoEditing(true);
    };
    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');

    const handleSaveDemo = async () => {
        setLoading(true);

        try {
            // Build PATCH body from tempDemographics
            const reqBody = {
                firstName: tempDemographics.firstName !== "-" ? tempDemographics.firstName : null,
                lastName: tempDemographics.lastName !== "-" ? tempDemographics.lastName : null,
                middleName: tempDemographics.middleInitial || null,
                nickName: tempDemographics.goesBy || null,
                gender: tempDemographics.gender || null,
                race: tempDemographics.ethnicity || null,
                dateOfBirth: tempDemographics.dob || null,

            };

            console.log("endpoint:", `https://api.clockincare.com/Caregiver/${clientId}`);
            console.log("requestBody:", JSON.stringify(reqBody, null, 4));

            const response = await axios.patch(
                `https://api.clockincare.com/Caregiver/${clientId}`,
                reqBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            if (response) {
                setDemographics(tempDemographics);
                setIsDemoEditing(false);

                setShowPopUp(true);
                setPopUpTitle("Caregiver Form");
                setPopUpMessage("Caregiver information updated successfully!");
            }

        } catch (error) {
            console.log("error updating caregiver", error);

            setShowPopUp(true);
            setPopUpTitle("Caregiver Form");
            setPopUpMessage("Unable to update client information!");

        } finally {
            setLoading(false);
        }
    };


    const handleCancelDemo = () => {
        setTempDemographics(demographics);
        setIsDemoEditing(false);
    };

    const handleEditId = () => {
        setTempIdentification(identification); 
        setIsIdEditing(true);
    };

    const[savingId, setSavingId] = useState(false);
    const handleSaveId = async () => {
        setSavingId(true);
        try{
            const requestBody = {
                drivingLicenseNumber: tempIdentification.dlNumber || null,
                drivingLicenseNumberIssueDate: tempIdentification.dlIssueDate || null,
                drivingLicenseNumberExpirationDate: tempIdentification.dlExpiration || null,
            }
            const response = await axios.patch(
                `https://api.clockincare.com/Caregiver/${clientId}`,
                requestBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );
            if(response){
                setIdentification(tempIdentification);
                setIsIdEditing(false);
                setShowPopUp(true);
                setPopUpTitle("Caregiver Identification");
                setPopUpMessage("Identification information updated successfully!");
            }
        }catch(error){
            console.error("Error updating identification", error); 
            setShowPopUp(true);
            setPopUpTitle("Caregiver Identification");
            setPopUpMessage("Unable to update identification information!");
        }finally{

        }
    };

    const handleCancelId = () => {
        setTempIdentification(identification);
        setIsIdEditing(false);
    };

    const formatDate = (isoDate) => {
        if (!isoDate) return 'N/A';
        const date = new Date(isoDate + "T00:00:00");
        return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    };

    return (
        <>
            {showPopUp &&<ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}/>}
            <section id="tab-demographics" className="tab-panel space-y-4">
                {/* Demographics Section */}
                <div className="border">
                    <div className="flex px-2 py-2 items-center background-color text-black   border-b border-black justify-between mb-2">
                        <h3 className="text-[11px]  text-legacy-header uppercase font-bold tracking-wide">
                            Demographics
                        </h3>
                        {!isDemoEditing ? (
                            <button
                                onClick={handleEditDemo}
                                className="text-[10px] retro-btn py-1">
                                Edit
                            </button>
                        ) : (
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] text-amber-600 font-semibold">Editing...</span>
                                <button
                                    onClick={handleCancelDemo}
                                    className="text-[10px] retro-btn py-1">
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSaveDemo}
                                    className="text-[10px] retro-btn py-1">
                                    {loading ? 'Saving...': 'Save Changes'}
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Demographics View Mode */}
                    {!isDemoEditing ? (
                        <div className="grid p-2 gap-3 md:grid-cols-3">
                            <DataField label="First Name" value={demographics.firstName} />
                            <DataField label="Middle Initial" value={demographics.middleInitial} />
                            <DataField label="Last Name" value={demographics.lastName} />
                            <DataField label="Goes By" value={demographics.goesBy} />
                            <DataField label="Gender" value={demographics.gender} />
                            <DataField label="Ethnicity" value={demographics.ethnicity} />
                            <DataField label="Date of Birth" value={formatDate(demographics.dob)} />
                            <DataField label="Age (System)" value={demographics.age} />
                            <DataField label="SSN (Masked)" value={demographics.ssn} />
                        </div>
                    ) : (
                        /* Demographics Edit Mode */
                        <div className="grid p-2 gap-3 md:grid-cols-3">
                            <DataFieldInput label="First Name" id="firstName" value={tempDemographics.firstName} onChange={handleDemoChange} />
                            <DataFieldInput label="Middle Initial" id="middleInitial" value={tempDemographics.middleInitial} onChange={handleDemoChange} maxLength="2" />
                            <DataFieldInput label="Last Name" id="lastName" value={tempDemographics.lastName} onChange={handleDemoChange} />
                            <DataFieldInput label="Goes By" id="goesBy" value={tempDemographics.goesBy} onChange={handleDemoChange} placeholder="Preferred name" />
                            <DataFieldInput
                                label="Gender" id="gender" type="select"
                                value={tempDemographics.gender}
                                onChange={handleDemoChange}
                                options={['Male', 'Female', 'Non-binary', 'Prefer not to say', 'Other']}
                            />
                            <DataFieldInput label="Ethnicity" id="ethnicity" value={tempDemographics.ethnicity} onChange={handleDemoChange} />
                            <DataFieldInput label="Date of Birth" id="dob" type="date" value={tempDemographics.dob} onChange={handleDemoChange} />
                            <DataFieldInput label="Age (System)" id="age" type="number" min="16" max="120" value={tempDemographics.age} onChange={handleDemoChange} />
                            <DataField label="SSN (Masked)" value={demographics.ssn} />
                        </div>
                    )}
                </div>

                {/* Identification Section */}
                <div className="border ">
                    <div className="flex items-center background-color text-black  border-b border-black justify-between px-2 py-1 mb-2">
                        <h3 className="text-[11px] font-semibold text-legacy-header font bold uppercase tracking-wide">
                            Identification
                        </h3>
                        {!isIdEditing ? (
                            <button
                                onClick={handleEditId}
                                className="text-[10px] retro-btn py-1">
                                Edit
                            </button>
                        ) : (
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] text-amber-600 font-semibold">Editing...</span>
                                <button
                                    onClick={handleCancelId}
                                    className="text-[10px] retro-btn py-1">
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSaveId}
                                    className="text-[10px] retro-btn py-1">
                                    {savingId ? 'Saving...': 'Save Changes'}
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Identification View Mode */}
                    {!isIdEditing ? (
                        <div className="grid p-2 gap-3 md:grid-cols-3">
                            <DataField label="Driver License #" value={identification.dlNumber} />
                            <DataField label="DL Issue Date" value={formatDate(identification.dlIssueDate)} />
                            <DataField label="DL Expiration" value={formatDate(identification.dlExpiration)} />
                        </div>
                    ) : (
                        /* Identification Edit Mode */
                        <div className="grid p-2 gap-3 md:grid-cols-3">
                            <DataFieldInput label="Driver License #" id="dlNumber" value={tempIdentification.dlNumber} onChange={handleIdChange} />
                            <DataFieldInput label="DL Issue Date" id="dlIssueDate" type="date" value={tempIdentification.dlIssueDate} onChange={handleIdChange} />
                            <DataFieldInput label="DL Expiration" id="dlExpiration" type="date" value={tempIdentification.dlExpiration} onChange={handleIdChange} />
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

const EmploymentTab = ({selectedEntity}) => {
    const {clientId } = useParams();
    const initialEmployment = {
        employeeId: selectedEntity?.id,
        hireDate: selectedEntity?.hiredDate || '-',
        status: selectedEntity?.user?.chatStatus || '-',
        primaryBranch: 'Yakima — HomeCare',
        supervisor: `${selectedEntity?.caregiverAdmin?.user?.firstName} ${selectedEntity?.caregiverAdmin?.user?.lastName}` || '-',
        unionStatus: selectedEntity?.caregiverUnion || 'Non-union',
    };

    const initialPay = {
        baseHourly: `$${selectedEntity?.caregiverPayDetails?.baseRate}` || '-',
        overtime: `${selectedEntity?.caregiverPayDetails?.overtimeMultiplier}x (>${selectedEntity?.caregiverPayDetails?.overtimeThresholdHoursPerWeek} hrs/week)`,
        holidayRate: `${selectedEntity?.caregiverHolidayConfig?.standardMultiplier}x`,
        travelRate: `$${selectedEntity?.caregiverMileagePayDetails?.ratePerMile}`,
        payCycle: 'Bi-weekly · Friday',
    };

    const [employment, setEmployment] = useState(initialEmployment);
    const [tempEmployment, setTempEmployment] = useState(initialEmployment);
    const [isEmploymentEditing, setIsEmploymentEditing] = useState(false);
    const [loading, setLoading] = useState(false);

    const [pay, setPay] = useState(initialPay);
    const [tempPay, setTempPay] = useState(initialPay);
    const [isPayEditing, setIsPayEditing] = useState(false);

    const handleEmploymentChange = useCallback((e) => {
        setTempEmployment(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }, []);

    const handlePayChange = useCallback((e) => {
        setTempPay(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }, []);

    const handleEditEmployment = () => {
        setTempEmployment(employment);
        setIsEmploymentEditing(true);
    };

    const buildEmploymentRequestBody = (employment) => {

        let caregiverAdmin = null;

        if (employment.supervisor && employment.supervisor !== '-') {
            const parts = employment.supervisor.trim().split(/\s+/); 

            if (parts.length === 3) {
                caregiverAdmin = {
                    firstName: parts[0],
                    middleName: parts[1],
                    lastName: parts[2],
                };
            } else if (parts.length === 2) {
                caregiverAdmin = {
                    firstName: parts[0],
                    lastName: parts[1],
                };
            } else if (parts.length === 1) {
                caregiverAdmin = {
                    firstName: parts[0],
                };
            }
        }

        return {
            hireDate: employment.hireDate || null,
            chatStatus: employment.status || null,
            primaryBranch: employment.primaryBranch || null,
            unionStatus: employment.unionStatus || null,
            caregiverAdmin: caregiverAdmin || null,
            caregiverUnion: employment.unionStatus || null,
        };
    };


    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');
    
    const handleSaveEmployment = async () => {
        setLoading(true);

        try {
            const reqBody = buildEmploymentRequestBody(tempEmployment);

            console.log("employment requestBody:", JSON.stringify(reqBody, null, 4));

            const response = await axios.patch(
                `https://api.clockincare.com/Caregiver/${clientId}`,
                reqBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            if (response) {
                console.log('response:', JSON.stringify(response.data, null, 4));
                setEmployment(tempEmployment);
                setIsEmploymentEditing(false);

                setShowPopUp(true);
                setPopUpTitle("Caregiver Employment");
                setPopUpMessage("Employment information updated successfully!");
            }

        } catch (error) {
            console.error("Error updating employment", error);

            setShowPopUp(true);
            setPopUpTitle("Caregiver Employment");
            setPopUpMessage("Unable to update employment information!");
        } finally {
            setLoading(false);
        }
    };

    const handleCancelEmployment = () => {
        setTempEmployment(employment);
        setIsEmploymentEditing(false);
    };

    const handleEditPay = () => {
        setTempPay(pay);
        setIsPayEditing(true);
    };

    const buildPayRequestBody = (pay) => {
        return {
            caregiverPayRules: {
                rate: pay.baseHourly !== '-' ? pay.baseHourly : null,
                overtimeRate: pay.overtime || null,
                holidayRate: pay.holidayRate || null,
                travelRate: pay.travelRate || null,
                payCycle: pay.payCycle || null,
            }
        };
    };

    const handleSavePay = async () => {
        setLoading(true);

        try {
            const reqBody = buildPayRequestBody(tempPay);

            console.log("pay requestBody:", JSON.stringify(reqBody, null, 4));

            const response = await axios.patch(
                `https://api.clockincare.com/Caregiver/${clientId}`,
                reqBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            if (response) {
                setPay(tempPay);
                setIsPayEditing(false);

                setShowPopUp(true);
                setPopUpTitle("Caregiver Pay");
                setPopUpMessage("Pay information updated successfully!");
            }

        } catch (error) {
            console.error("Error updating pay info:", error);

            setShowPopUp(true);
            setPopUpTitle("Caregiver Pay");
            setPopUpMessage("Unable to update pay information!");
        } finally {
            setLoading(false);
        }
    };

    const handleCancelPay = () => {
        setTempPay(pay);
        setIsPayEditing(false);
    };

    const formatDate = (isoDate) => {
        if (!isoDate) return 'N/A';
        const date = new Date(isoDate + "T00:00:00");
        return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    };

    return (
        <>
            {showPopUp &&<ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}
            <section id="tab-employment" className="tab-panel space-y-4">
                {/* Employment Details Section */}
                <div className="border">
                    <div className="flex px-2 py-1 background-color border-b items-center justify-between mb-2">
                        <h3 className="text-[11px] font-semibold text-legacy-header uppercase tracking-wide">
                            Employment Details
                        </h3>
                        {!isEmploymentEditing ? (
                            <button
                                onClick={handleEditEmployment}
                                className="text-[`10px] retro-btn py-1">
                                Edit
                            </button>
                        ) : (
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] text-amber-600 font-semibold">Editing...</span>
                                <button
                                    onClick={handleCancelEmployment}
                                    className="text-[10px] retro-btn py-1">
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSaveEmployment}
                                    className="text-[10px] retro-btn py-1">
                                    Save Changes
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Employment View Mode */}
                    {!isEmploymentEditing ? (
                        <div className="grid gap-3 md:grid-cols-3 p-2">
                            <DataField label="Employee ID" value={employment.employeeId} />
                            <DataField label="Hire Date" value={formatDate(employment.hireDate)} />
                            <DataField label="Status" value={employment.status} />
                            <DataField label="Primary Branch" value={employment.primaryBranch} />
                            <DataField label="Supervisor" value={employment.supervisor} />
                            <DataField label="Union / Non-union" value={employment.unionStatus} />
                        </div>
                    ) : (
                        /* Employment Edit Mode */
                        <div className="grid gap-3 md:grid-cols-3 p-2">
                            <DataField label="Employee ID" value={employment.employeeId} /> 
                            <DataFieldInput label="Hire Date" id="hireDate" type="date" value={tempEmployment.hireDate} onChange={handleEmploymentChange} />
                            <DataField label="Status" value={employment.status} />
                            <DataFieldInput label="Primary Branch" id="primaryBranch" value={tempEmployment.primaryBranch} onChange={handleEmploymentChange} />
                            <DataFieldInput label="Supervisor" id="supervisor" value={tempEmployment.supervisor} onChange={handleEmploymentChange} />
                            <DataFieldInput label="Union / Non-union" id="unionStatus" type="select" value={tempEmployment.unionStatus} onChange={handleEmploymentChange} options={['Union', 'Non-union']} />
                        </div>
                    )}
                </div>

                {/* Pay & Rates Section */}
                <div className="border">
                    <div className="flex p-2 back-color text-white border-b items-center justify-between mb-2">
                        <h3 className="text-[11px] font-semibold text-legacy-header uppercase tracking-wide">
                            Pay & Rates (Summary)
                        </h3>
                    </div>

                    {/* Pay View Mode */}
                    {!isPayEditing ? (
                        <div className="grid gap-3 md:grid-cols-3 p-2">
                            <DataField label="Base Hourly" value={pay.baseHourly} />
                            <DataField label="Overtime" value={pay.overtime} />
                            <DataField label="Holiday Rate" value={pay.holidayRate} />
                            <DataField label="Travel / Mileage" value={pay.travelRate + ' / mile'} />
                            <DataField label="Pay Cycle" value={pay.payCycle} />
                        </div>
                    ) : (
                        /* Pay Edit Mode */
                        <div className="grid gap-3 p-2 md:grid-cols-3">
                            <DataFieldInput label="Base Hourly ($)" id="baseHourly" value={tempPay.baseHourly.replace('$', '')} onChange={handlePayChange} type="text" placeholder="e.g., 21.50" />
                            <DataFieldInput label="Overtime" id="overtime" value={tempPay.overtime} onChange={handlePayChange} />
                            <DataFieldInput label="Holiday Rate" id="holidayRate" value={tempPay.holidayRate} onChange={handlePayChange} />
                            <DataFieldInput label="Travel Rate ($/mile)" id="travelRate" value={tempPay.travelRate.replace('$', '')} onChange={handlePayChange} type="text" placeholder="e.g., 0.65" />
                            <DataFieldInput label="Pay Cycle" id="payCycle" value={tempPay.payCycle} onChange={handlePayChange} />
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

const activityData = [
    { id: 1, date: "2025-12-02", time: "09:18 AM", type: "visit", icon: "🩺", title: "Completed visit for Mary Johnson", detail: "Clock-out recorded: 09:18 AM · 3.0 hours billed.", meta: "Client: Mary Johnson · Shift: 06:15–09:15" },
    { id: 2, date: "2025-12-02", time: "08:45 AM", type: "note", icon: "📝", title: "Supervisor note added", detail: "“Arrived early and assisted with extra meal prep at client request.”", meta: "By: Jane Smith (RN)" },
    { id: 3, date: "2025-12-02", time: "07:55 AM", type: "schedule", icon: "📅", title: "Schedule updated for Thursday", detail: "Visit with James Martin extended by 1 hour (extra ADL support).", meta: "Effective: Thu, 10:00 AM – 3:00 PM" },
    { id: 4, date: "2025-12-01", time: "04:05 PM", type: "payroll", icon: "💵", title: "Timesheet approved for pay period 11/16–11/30", detail: "32.0 regular hours · 0.0 overtime · 2.5 travel hours.", meta: "Approved by Payroll: R. Turner" },
    { id: 5, date: "2025-12-01", time: "02:32 PM", type: "visit", icon: "🕒", title: "Late clock-in flagged", detail: "Visit with Robert Young – 14 minutes late.", meta: "Exception cleared by Scheduler · No further action." },
    { id: 6, date: "2025-12-01", time: "10:08 AM", type: "compliance", icon: "✅", title: "Infection Control training completed", detail: "Online module via LMS · Score: 96%.", meta: "Renewal due: 12/01/2026" },
    { id: 7, date: "2025-11-29", time: "03:11 PM", type: "profile", icon: "👤", title: "Preferred service radius updated", detail: "Max miles adjusted from 25 to 20.", meta: "Updated by: Scheduler Team" },
    { id: 8, date: "2025-11-29", time: "11:45 AM", type: "compliance", icon: "📄", title: "TB test recorded", detail: "Result: Negative · Next due: 11/29/2026.", meta: "Recorded by: HR/Compliance" },
    { id: 9, date: "2025-11-28", time: "05:20 PM", type: "visit", icon: "🩺", title: "Completed visit for James Martin", detail: "Clock-out: 05:20 PM · 4.0 hours billed.", meta: "Client: James Martin · Shift: 1:15–5:15" },
    { id: 10, date: "2025-11-26", time: "09:05 AM", type: "note", icon: "📝", title: "Internal note: Strong client feedback", detail: "“Hallison consistently arrives on time and communicates changes.”", meta: "By: Client Services" },
    { id: 11, date: "2025-11-24", time: "03:30 PM", type: "schedule", icon: "📅", title: "New recurring schedule created", detail: "Mon/Wed/Fri · 9:00 AM–12:00 PM for Mary Johnson.", meta: "Effective starting 11/25/2025" },
    { id: 12, date: "2025-11-23", time: "01:15 PM", type: "payroll", icon: "💵", title: "Mileage payout processed", detail: "12.4 miles @ $0.65/mile.", meta: "Included in pay period 11/01–11/15" },
];

// Helper hook for debouncing search input
function useDebounce(value, delay) {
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
}

const ActivityTab = ({selectedEntity}) => {
    const [timeframe, setTimeframe] = useState('30');
    const [typeFilter, setTypeFilter] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [visibleLimit, setVisibleLimit] = useState(10);

    const debouncedSearchTerm = useDebounce(searchTerm, 200);

    const filteredActivity = useMemo(() => {
        let list = [...activityData];

        const days = parseInt(timeframe, 10);
        if (timeframe !== 'all' && !isNaN(days)) {
            const today = new Date();
            const cutoff = new Date(today);
            cutoff.setDate(today.getDate() - days);
            cutoff.setHours(0, 0, 0, 0);

            list = list.filter(item => {
                const itemDate = new Date(item.date + "T00:00:00");
                return itemDate >= cutoff;
            });
        }

        if (typeFilter) {
            list = list.filter(item => item.type === typeFilter);
        }

        const term = debouncedSearchTerm.trim().toLowerCase();
        if (term) {
            list = list.filter(item => {
                const blob = (item.title + item.detail + item.meta).toLowerCase();
                return blob.includes(term);
            });
        }

        list.sort((a, b) => {
            if (a.date !== b.date) {
                return b.date.localeCompare(a.date);
            }
            return b.time.localeCompare(a.time);
        });

        return list;
    }, [timeframe, typeFilter, debouncedSearchTerm]);

    const loadMore = () => {
        setVisibleLimit(prev => prev + 10);
    };

    const handleFilterChange = (setter) => (e) => {
        setter(e.target.value);
    };

    React.useEffect(() => {
        setVisibleLimit(10);
    }, [timeframe, typeFilter, debouncedSearchTerm]);

    const groupedActivity = useMemo(() => {
        const map = new Map();
        const slice = filteredActivity.slice(0, visibleLimit);

        slice.forEach(item => {
            if (!map.has(item.date)) map.set(item.date, []);
            map.get(item.date).push(item);
        });

        return Array.from(map.entries());
    }, [filteredActivity, visibleLimit]);

    const formatDateLabel = (iso) => {
        const d = new Date(iso + "T00:00:00");
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(today.getDate() - 1);

        const isSameDay = (d1, d2) => d1.toDateString() === d2.toDateString();

        if (isSameDay(d, today)) return "Today";
        if (isSameDay(d, yesterday)) return "Yesterday";

        return d.toLocaleDateString("en-US", {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric"
        });
    };

    return (
        <section id="tab-activity" className="tab-panel space-y-4">
            <div className="bg-white border  px-4 py-3 text-[11px]">

                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between mb-3">
                    <div>
                        <h2 className="text-[11px] font-semibold text-legacy-header uppercase tracking-wide">
                            Recent Activity
                        </h2>
                        <p className="text-[10px] text-legacy-muted">
                            Stream of visits, schedules, payroll, compliance, and profile changes.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        {/* Timeframe Filter */}
                        <div>
                            <label className="block text-[10px] text-legacy-muted uppercase font-semibold mb-0.5">
                                Timeframe
                            </label>
                            <select
                                id="timeframeFilter"
                                value={timeframe}
                                onChange={handleFilterChange(setTimeframe)}
                                className="retro-input">
                                <option value="7">Last 7 days</option>
                                <option value="30">Last 30 days</option>
                                <option value="90">Last 90 days</option>
                                <option value="all">All</option>
                            </select>
                        </div>
                        {/* Type Filter */}
                        <div>
                            <label className="block text-[10px] text-legacy-muted uppercase font-semibold mb-0.5">
                                Type
                            </label>
                            <select
                                id="typeFilter"
                                value={typeFilter}
                                onChange={handleFilterChange(setTypeFilter)}
                                className="retro-input">
                                <option value="">All</option>
                                <option value="visit">Visits</option>
                                <option value="schedule">Schedule</option>
                                <option value="payroll">Payroll</option>
                                <option value="compliance">Compliance</option>
                                <option value="profile">Profile/Admin</option>
                                <option value="note">Notes</option>
                            </select>
                        </div>
                        {/* Search Input */}
                        <div>
                            <label className="block text-[10px] text-legacy-muted uppercase font-semibold mb-0.5">
                                Search
                            </label>
                            <input
                                id="activitySearch"
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Client, action, keyword..."
                                className="retro-input"/>
                        </div>
                    </div>
                </div>

                {/* Scrollable list */}
                <div className="border  max-h-[420px] overflow-y-auto">
                    <div id="activityList" className="divide-y divide-legacy-border">
                        {groupedActivity.length === 0 ? (
                            <div className="px-4 py-6 text-center text-[11px] text-legacy-muted">
                                No activity matches the current filters.
                            </div>
                        ) : (
                            groupedActivity.map(([date, items]) => (
                                <div key={date} className="">
                                    {/* Date Group Header */}
                                    <div className="sticky top-0 back-color text-white p-2 border-b flex items-center justify-between z-10">
                                        <div className="text-[10px] font-semibold uppercase tracking-wide text-legacy-muted">
                                            {formatDateLabel(date)}
                                        </div>
                                        <div className="text-[10px] text-legacy-muted">
                                            {items.length} entr{items.length === 1 ? "y" : "ies"}
                                        </div>
                                    </div>

                                    {/* Activity Items */}
                                    {items.map(item => (
                                        <div key={item.id} className="flex gap-3 py-2 p-2 border-b last:border-b-0">
                                            <div className="pt-0.5">
                                                <div className="h-6 w-6 rounded border bg-white flex items-center justify-center text-[12px]">
                                                    {item.icon}
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between gap-2">
                                                    <div className="flex items-center gap-2 min-w-0">
                                                        <div className="font-semibold text-legacy-header truncate">
                                                            {item.title}
                                                        </div>
                                                        <span className="inline-flex items-center px-1.5 py-0.5 rounded-full border bg-white text-[10px] text-legacy-muted">
                                                            {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                                                        </span>
                                                    </div>
                                                    <div className="text-[10px] text-legacy-muted whitespace-nowrap">
                                                        {item.time}
                                                    </div>
                                                </div>
                                                <div className="mt-0.5 text-legacy-text">
                                                    {item.detail}
                                                </div>
                                                <div className="mt-0.5 text-[10px] text-legacy-muted">
                                                    {item.meta}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Footer and Load More */}
                <div className="mt-2 flex items-center justify-between text-[10px] text-legacy-muted">
                    <div>
                        Older items are retained in the audit log and may be archived per policy.
                    </div>
                    <button
                        id="loadMoreBtn"
                        onClick={loadMore}
                        disabled={visibleLimit >= filteredActivity.length}
                        className="text-[10px] retro-btn py-1 disabled:opacity-50">
                        {visibleLimit >= filteredActivity.length ? 'All Activity Loaded' : 'Load older activity'}
                    </button>
                </div>
            </div>
        </section>
    );
};

const NotesTab = ({selectedEntity}) => {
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
// --- Main Application Component ---

const tabComponents = {
    overview: OverviewTab,
    demographics: DemographicsTab,
    employment: EmploymentTab,
    activity: ActivityTab,
    notes: NotesTab,
    app: CaregiverAppLogin,
};

const CaregiverProfile = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const ActiveComponent = tabComponents[activeTab];
    const {clientId } = useParams();
    const {fetchCaregiversDetails, initialVisits} = useContext(VisitsContext);

    
    const VALID_STATUSES = ["Scheduled", "Completed", "Inprogress", "Verified"];

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'demographics', label: 'Demographics' },
        { id: 'employment', label: 'Employment & Pay' },
        { id: 'activity', label: 'Activity' },
        { id: 'notes', label: 'Notes' },
        { id: 'app', label: 'Mobile App' },
    ];
    const [allCaregiverDetails, setAllCaregiverDetails] = useState();
    const [selectedEntity, setSelectedEntity] = useState({});

    useEffect(() => {
        const fetcDetails = async () => {
            await fetchCaregiversDetails();

            const caregiverDetails = getGlobalCaregiverDetails();      
            setAllCaregiverDetails(caregiverDetails);
        }
        fetcDetails();
    },[clientId])



    useEffect(() => {
        const entity =  allCaregiverDetails?.find(c => String(c.caregiverId) === String(clientId))
        setSelectedEntity(entity || {});
    }, [clientId, allCaregiverDetails]);



    const calculateWeeklyVisitStats = (data, caregiverId, setStats) => {
        if (!Array.isArray(data) || !caregiverId) {
            setStats({ numberOfVisitsThisWeek: 0, hoursScheduledThisWeek: 0 });
            return;
        }

        const startOfWeek = dayjs().startOf("week");
        const endOfWeek = dayjs().endOf("week");

        const caregiverVisits = data.filter(v => v.caregiverId === caregiverId);

        const thisWeekVisits = caregiverVisits.filter(visit =>
            dayjs(visit.startingTime).isBetween(startOfWeek, endOfWeek, null, "[]")
        );

        const numberOfVisitsThisWeek = thisWeekVisits.length;

        const hoursScheduledThisWeek = thisWeekVisits
            .filter(v => VALID_STATUSES.includes(v.status))
            .reduce((sum, visit) => {
            const start = dayjs(visit.startingTime);
            const end = dayjs(visit.endingTime);
            const diffHours = dayjs.duration(end.diff(start)).asHours();
            return sum + diffHours;
            }, 0);

        setStats({
            numberOfVisitsThisWeek,
            hoursScheduledThisWeek,
        });
    };


    const [stats, setStats] = useState({
        numberOfVisitsThisWeek: 0,
        hoursScheduledThisWeek: 0,
    });

    useEffect(() => {
        calculateWeeklyVisitStats(initialVisits,clientId, setStats);
    }, [initialVisits]);


    const getLast3ClientsServed = (data, caregiverId) => {
        if (!Array.isArray(data) || !caregiverId) return [];
        const caregiverVisits = data.filter(v => v.caregiverId === caregiverId);

        if (caregiverVisits.length === 0) return [];
        const sorted = caregiverVisits.sort(
            (a, b) => dayjs(b.startingTime).valueOf() - dayjs(a.startingTime).valueOf()
        );
        const uniqueClients = [];
        const seen = new Set();

        for (const visit of sorted) {
            if (!seen.has(visit.clientId)) {
            seen.add(visit.clientId);
            uniqueClients.push({
                clientId: visit.clientId,
                clientName: visit.client,
            });
            }
            if (uniqueClients.length === 3) break;
        }
        return uniqueClients.map(client => {
            const totalVisits = caregiverVisits.filter(
            v => v.clientId === client.clientId
            ).length;

            return {
                ...client,
                totalVisits,
            };
        });
    };

    const [recentClients, setRecentClients] = useState([]);
        useEffect(() => {
        if (!initialVisits || initialVisits.length === 0) return;

        const last3 = getLast3ClientsServed(initialVisits, clientId);
        setRecentClients(last3);

    }, [initialVisits]);


    return (
        <div className="antialiased">
            <div className="flex items-center justify-center p-2">
                <div className="w-full flex flex-col gap-4">
                    {/* MAIN LAYOUT */}
                    <div className="grid gap-2 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)]">
                        {/* LEFT COLUMN: PROFILE SUMMARY (UNCHANGED) */}
                        <aside className="space-y-2 border p-1">
                            <section className="bg-white border  p-2">
                                <div className="flex items-start gap-3">
                                    <div className="h-16 w-16 rounded-full bg-legacy-surface border flex items-center justify-center text-xs font-semibold text-legacy-muted">
                                        Photo
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <h2 className="text-sm font-semibold text-legacy-header">
                                                {selectedEntity?.name}
                                            </h2>
                                            <span className="px-2 py-0.5 text-[10px] rounded-full border bg-slate-200 font-semibold">
                                                Caregiver · {selectedEntity?.caregiverAdmin?.user?.userName}
                                            </span>
                                        </div>
                                        <div className="text-[11px] text-legacy-muted mt-1">
                                            ID: <span className="font-mono">{selectedEntity?.id}</span> · Hired: {selectedEntity?.hiredDate || '-'}
                                        </div>
                                        <div className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
                                            <DataField label="Primary Branch" value="Yakima — HomeCare" />
                                            <DataField label="Status" value={selectedEntity?.user?.chatStatus} />
                                        </div>
                                    </div>
                                </div>
                            </section>
                            <section className="bg-white border text-[11px]">
                                <div className="flex items-center p-2 back-color text-white justify-between mb-2">
                                    <h3 className="text-[11px] font-semibold text-legacy-header uppercase tracking-wide">
                                        Contact & Preferences
                                    </h3>
                                </div>
                                <div className="space-y-2 p-2">
                                    <div className="grid grid-cols-2 gap-2">
                                        <DataField label="Mobile" value={selectedEntity?.phone || '-'}/>
                                        <div className="col-span-1">
                                            <DataField label="Email" value={selectedEntity?.email || '-'} />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <div>
                                            <DataField label="Home Address" value={selectedEntity?.street || '-'} />
                                        </div>
                                        <div>
                                            <DataField label="Preferred Contact" value={[selectedEntity?.phone && "Phone",selectedEntity?.email && "Email",].filter(Boolean).join(" · ")}/>
                                        </div>
                                    </div>
                                    <div className="grid col-span-3 grid-cols-2 gap-2">
                                        <DataField label="Time Preferences" value="Days · Evenings · No NOC" />
                                        <DataField label="Client Preference" value="Adults · Seniors" />
                                    </div>
                                </div>
                            </section>
                            <section className="bg-white border  text-[11px]">
                                <div className="flex px-2 items-center back-color text-white p-2 justify-between mb-2">
                                    <h3 className="text-[11px] font-semibold text-legacy-header uppercase tracking-wide">
                                        Workload Snapshot
                                    </h3>
                                </div>
                                <div className="grid px-2 grid-cols-3 gap-3">
                                    <div>
                                        <div className="text-[10px] text-legacy-muted uppercase tracking-wide">
                                            Visits This Week
                                        </div>
                                        <div className="mt-1 text-lg font-semibold text-legacy-header">
                                            {stats?.numberOfVisitsThisWeek}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-[10px] text-legacy-muted uppercase tracking-wide">
                                            Hours Scheduled
                                        </div>
                                        <div className="mt-1 text-lg font-semibold text-legacy-header">
                                            {stats?.hoursScheduledThisWeek}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-[10px] text-legacy-muted uppercase tracking-wide">
                                            Rating (Last 90d)
                                        </div>
                                        <div className="mt-1 text-lg font-semibold text-legacy-header">
                                            4.7
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-3 border-t px-2 pt-2">
                                    <div className="text-[10px] text-legacy-muted mb-1">
                                        Last 3 Clients Served
                                    </div>
                                    <ul className="space-y-0.5">
                                        {recentClients.map((client) => (
                                            <li key={client.clientId}>
                                                • {client.clientName} · {client.totalVisits} visits
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </section>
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
                                <ActiveComponent caregiverId={clientId} selectedEntity={selectedEntity}/>
                            </div>
                        </main>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CaregiverProfile;