import React, { useState } from 'react';
import { ProfileCardPop } from './components/ProfileCard';
import ResponsiblePartyPop from './components/ResponsibleParty';
import HealthHistory from './components/HealthHistory';
import Medications from './components/Medications';
import { VitalCard } from './components/Vitals';
import Documents from './components/Documents';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import FormProgressBar from './components/FormProgressBar';
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PersonIcon from "@mui/icons-material/Person";
import GroupIcon from "@mui/icons-material/Group";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import MedicationIcon from "@mui/icons-material/Medication";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
import DescriptionIcon from "@mui/icons-material/Description";
import { ToastModal } from '../../components/ToastModal';

const iconMap = {
    profile: { icon: PersonIcon, label: "Profile" },
    responsibleParty: { icon: GroupIcon, label: "Responsible Party" },
    health_History: { icon: LocalHospitalIcon, label: "Health History" },
    medications: { icon: MedicationIcon, label: "Medications" },
    vitals: { icon: MonitorHeartIcon, label: "Vitals" },
    document: { icon: DescriptionIcon, label: "Documents" },
};


const NewClientCardPop = ({ onClose, onSubmit, }) => {
    const pages = ['profile', 'responsibleParty', 'health_History', 'medications', 'vitals', 'document'];
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false)
    const [currentPage, setCurrentPage] = useState(0);
    const [clientData, setClientData] = useState({
        profile:{},
        responsibleParty:{},
        HealthHistory:{},
        medications:{},
        vitals:{},
        documents:[]
    });


    const requestBody = {
        firstName: clientData?.profile?.firstName ?? null,
        middleName: clientData?.profile?.middleName ?? null,
        lastName: clientData?.profile?.lastName ?? null,
        email: clientData?.profile?.email?.trim() === "" ? null : clientData?.profile?.email ?? null,
        userName: clientData?.profile?.email ?? null,
        phone: clientData?.profile?.phone ?? null,
        timeZone: null,
        dateOfBirth: clientData?.profile?.dateOfBirth ?? null,
        gender: clientData?.profile?.gender ?? null,
        password: null,
        chatName: null,
        location: {
            name: null,
            description: null,
            latitude: null,
            longitude:  null,
            region: `${clientData?.profile?.state} ${ clientData?.profile?.city}`,
            city:  clientData?.profile?.city,
            state:  clientData?.profile?.state,
            countryName:null,
        },
        address: {
            street: clientData?.profile?.street ?? null,
            apartment: null,
            city:  clientData?.profile?.city,
            state:   clientData?.profile?.state,
            country: null,
            postalCode: clientData?.profile?.zip ??  null,
            addressLine1: null,
            addressLine2: null
        },
        client: {
            name:`${clientData?.profile?.firstName ?? ''} ${clientData?.profile?.middleName ?? ''} ${clientData?.profile?.lastName ?? ''}`,
            region: `${clientData?.profile?.state} ${ clientData?.profile?.city}`,
            firstName: clientData?.profile?.firstName ?? null,
            middleName: clientData?.profile?.middleName ?? null,
            lastName: clientData?.profile?.lastName ?? null,
            nickName: clientData?.profile?.nickName ?? null,
            gender: clientData?.profile?.gender ?? null,
            dateOfBirth: clientData?.profile?.dateOfBirth ?? null,
            age: clientData?.profile?.age ?? null,
            race: clientData?.profile?.race ?? null,
            occupation: clientData?.profile?.occupation ?? null,
            maritalStatus: clientData?.profile?.maritalStatus ?? null,
            phone: clientData?.profile?.phone ?? null,
            email: clientData?.profile?.email?.trim() === "" ? null : clientData?.profile?.email ?? null,
            primaryInsuarance: clientData?.profile?.primaryInsuarance ?? null,
            policyNumber: clientData?.profile?.policyNumber ?? null,
            billingStreet: clientData?.profile?.billingStreet ?? null,
            billingCity: clientData?.profile?.billingCity ?? null,
            billingState: clientData?.profile?.billingState ?? null,
            billingZip: clientData?.profile?.billingZip ?? null,
            admin: clientData?.profile?.admin ?? null,
            status: clientData?.profile?.status ?? null,
            exeStatus: clientData?.profile?.exeStatus ?? null,
            location: clientData?.profile?.location ?? null,
            class: clientData?.profile?.class ?? null,
            street: clientData?.profile?.street ?? null,
            city: clientData?.profile?.city ?? null,
            state: clientData?.profile?.state ?? null,
            zip: clientData?.profile?.zip ?? null,

            clientResponsibleParty: {
            clientFamilyMembers: clientData?.responsibleParty?.familyMembers?.map(family => ({
                firstName: family?.firstName ?? null,
                middleName: family?.middleName ?? null,
                lastName: family?.lastName ?? null,
                phone: family?.phone ?? null,
                email: family?.email?.trim() === "" ? null : family?.email ?? null,
                relationship: family?.relationship ?? null
            })) ?? [],
            powerOfAntony: {
                name: clientData?.responsibleParty?.powerOfAntony?.name ?? null,
                relationship: clientData?.responsibleParty?.powerOfAntony?.relationship ?? null,
                phone: clientData?.responsibleParty?.powerOfAntony?.phone ?? null,
                email: clientData?.responsibleParty?.powerOfAntony?.email?.trim() === "" ? null : clientData?.responsibleParty?.powerOfAntony?.email ?? null,
                expiry: clientData?.responsibleParty?.powerOfAntony?.expiry ?? null,
                type: clientData?.responsibleParty?.powerOfAntony?.type ?? null
            },
            billingDetails: {
                fullName: clientData?.responsibleParty?.billingDetails?.fullName ?? null,
                relationship: clientData?.responsibleParty?.billingDetails?.relationship ?? null,
                email: clientData?.responsibleParty?.billingDetails?.email?.trim() === "" ? null : clientData?.responsibleParty?.billingDetails?.email ?? null,
                phone: clientData?.responsibleParty?.billingDetails?.phone ?? null,
                address: clientData?.responsibleParty?.billingDetails?.address ?? null
            },
            communicationPrefs:[ 
                {
                    method: clientData?.responsibleParty?.communicationPrefs?.method ?? null,
                    time: clientData?.responsibleParty?.communicationPrefs?.time ?? null,
                    frequency: clientData?.responsibleParty?.communicationPrefs?.frequency ?? null,
                    instructions: clientData?.responsibleParty?.communicationPrefs?.instructions ?? null
                }
            ],
            emergencyContacts: clientData?.responsibleParty?.emergencyContacts?.map(emer => ({
                fullName: emer?.fullName ?? null,
                relationship: emer?.relationship ?? null,
                phone: emer?.phone ?? null,
                alternatePhone: emer?.alternatePhone ?? null,
                street: emer?.street ?? null,
                city: emer?.city ?? null,
                state: emer?.state ?? null,
                zip: emer?.zip ?? null
            })) ?? []
            },

            clientHealthHistory: {
            reasonForSeekingHomeCare: clientData?.HealthHistory?.overView?.reasonForSeekingHomeCare ?? null,
            presentingHealthStatus: clientData?.HealthHistory?.overView?.presentingHealthStatus ?? null,
            tobaccoUse: clientData?.HealthHistory?.overView?.lifestyleHabits?.tobaccoUse ?? null,
            packsPerDay: clientData?.HealthHistory?.overView?.lifestyleHabits?.packsPerDay ?? null,
            yearsSmoked: clientData?.HealthHistory?.overView?.lifestyleHabits?.yearsSmoked ?? null,
            alcoholIntake: clientData?.HealthHistory?.overView?.lifestyleHabits?.alcoholIntake ?? null,
            drinksPerDay: clientData?.HealthHistory?.overView?.lifestyleHabits?.drinksPerDay ?? null,
            drugUse: clientData?.HealthHistory?.overView?.lifestyleHabits?.drugUse ?? null,
            recreationalDrugDescription: clientData?.HealthHistory?.overView?.lifestyleHabits?.recreationalDrugDescription ?? null,
            deniesAll: clientData?.HealthHistory?.overView?.lifestyleHabits?.deniesAll ?? false,

            clientMedicalHistorys: clientData?.HealthHistory?.medicalHistory?.medicalHistory?.map(med => ({
                date: med?.date ?? null,
                title: med?.title ?? null,
                treatmentName: med?.treatmentName ?? null,
                treatedBy: med?.treatedBy ?? null,
                description: med?.description ?? null
            })) ?? [],

            chronicIllnesses: clientData?.HealthHistory?.medicalHistory?.chronicIllnesses?.chronicIllnesses?.map(chron => ({
                name: chron ?? null,
                type: null,
                description: null,
                tag: null
            })) ?? [],

            allergys: clientData?.HealthHistory?.medicalHistory?.allergies?.map(aller => ({
                allergicTo: aller?.allergicTo ?? null,
                typeOfReaction: aller?.typeOfReaction ?? null,
                tag: aller?.allergicTo ?? null
            })) ?? [],

            childhoodIllnesses: clientData?.HealthHistory?.medicalHistory?.childhoodIllness?.map(child => ({
                name: child ?? null,
                type: null,
                description: null,
                tag: null
            })) ?? [],

            clientPreviousMedicalCondition: {
                name: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.previousMedicalconditionOrProblem?.NameAndType ?? null,
                type: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.previousMedicalconditionOrProblem?.NameAndType ?? null,
                date: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.previousMedicalconditionOrProblem?.DateAndYear ?? null,
                resedualProblems: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.previousMedicalconditionOrProblem?.ResedualProblems ?? null
            },

            clientPreviousHospitalization: {
                name: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.previousHospitalization?.NameAndType ?? null,
                type: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.previousHospitalization?.NameAndType ?? null,
                date: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.previousHospitalization?.DateAndYear ?? null,
                resedualProblems: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.previousHospitalization?.ResedualProblems ?? null
            },

            clientSugerys: [
                {
                name: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.sugeries?.NameAndType ?? null,
                type: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.sugeries?.NameAndType ?? null,
                date: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.sugeries?.DateAndYear ?? null,
                resedualProblems: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.sugeries?.ResedualProblems ?? null
                }
            ],

            clientAcidentsOrInjurys: [
                {
                name: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.acidentsOrInjuries?.NameAndType ?? null,
                type: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.acidentsOrInjuries?.NameAndType ?? null,
                date: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.acidentsOrInjuries?.DateAndYear ?? null,
                resedualProblems: clientData?.HealthHistory?.medicalHistory?.majorHealthHistory?.acidentsOrInjuries?.ResedualProblems ?? null
                }
            ],

            clientImmunizations: clientData?.HealthHistory?.HospitalizationAndSugeries?.immunizations?.map(imune => ({
                label: imune?.label ?? null,
                date: imune?.date ?? null,
                outcome: imune?.outcome ?? null
            })) ?? [],

            clientFamilyHealthHistorys: [
                {
                label: 'N/A',
                age: 'N/A',
                healthStatus: 'N/A'
                }
            ],

            clientReviewOfSystems: Object.entries(clientData?.HealthHistory?.ReviewAndSexualHealth?.ReviewOfSystem ?? {}).map(
            ([systemName, systemData]) => ({
                systemName,
                comment: systemData?.comment ?? '',
                clientReviewOfSystemValues: Array.isArray(systemData?.values)
                ? systemData.values.map(item => ({
                    value: item,
                    description: ''
                    }))
                : []
            })
            ),

            clientLastExaminations: clientData?.HealthHistory?.HospitalizationAndSugeries?.lastExaminations?.map(last => ({
                label: last?.label ?? null,
                date: last?.date ?? null,
                outcome: last?.outcome ?? null
            })) ?? [],

            clientWomenHealths: clientData?.HealthHistory?.HospitalizationAndSugeries?.womenHealth?.map(wom => ({
                label: wom?.label ?? null,
                date: wom?.date ?? null,
                outcome: wom?.outcome ?? null
            })) ?? []
            },

            clientMedications: clientData.medications.length > 0 ? clientData?.medications?.map(med => ({
                medicationName: med?.medicationName ?? null,
                dateFilled: med?.dateFilled ?? null,
                strengthValue: med?.strengthValue ?? null,
                strengthUnit: med?.strengthUnit ?? null,
                dosageValue: med?.dosageValue ?? null,
                dosageUnit: med?.dosageUnit ?? null,
                frequency: med?.frequency ?? null,
                time: med?.time ?? null,
                route: med?.route ?? null,
                duration: med?.duration ?? null,
                dateDiscontinued: med?.dateDiscontinued ?? null,
                enterPrescription: med?.enterPrescription ?? null,
                genericName: med?.genericName ?? null,
                sideEffect: med?.sideEffect ?? null,
                notes: med?.notes ?? null
            })) : [],

            clientVitals: [
            {
                bloodPressure: clientData?.vitals?.bloodPressure ?? null,
                heartRate: clientData?.vitals?.heartRate ?? null,
                temperature: clientData?.vitals?.temperature ?? null,
                pulse: clientData?.vitals?.palse ?? null,
                weight: clientData?.vitals?.weight ?? null
            }
            ],

            clientAttachments: clientData?.documents?.map(doc => ({
            fileName: doc?.fileName ?? null,
            fileExtension: doc?.fileExtension ?? null,
            fileData: doc?.fileData ?? null,
            fileType: doc?.fileType ?? null,
            fileSizeInBytes: doc?.fileSizeInBytes ?? null,
            tag: doc?.tag ?? null,
            description: doc?.description ?? null
            })) ?? []
        }
    };


    const requiredFields = {
        profile: [
            'firstName',
            'lastName',
            'gender',
            'dateOfBirth',
            'age',
            'phone',
            'email',
            'primaryInsuarance',
            'policyNumber',
            'billingStreet',
            'billingCity',
            'billingState',
            'billingZip',
            'admin',
            'status',
            'state',
            'city',
            'street',
            'zip'
        ],
        medications: [
            'medicationName',
            'dateFilled',
            'strengthValue',
            'strengthUnit',
            'dosageValue',
            'dosageUnit',
            'frequency',
            'route'
        ],
        vitals: [
            'bloodPressure',
            'heartRate',
            'temperature',
            'pulse',
            'weight'
        ],
/*         responsibleParty: [
            'name',
            'relationship',
            'phone',
            'email',
            'expiry',
            'type',
            'fullName',
            'address',
            'firstName'
        ] */
    };

    
    const isCurrentPageValid = () => {
        const current = pages[currentPage]; 
        const currentData = clientData[current];
        const required = requiredFields[current] || [];
        const newErrors = {};


        if (Array.isArray(currentData)) {
            currentData.forEach((item, index) => {
                required.forEach(field => {
                    const value = item[field];
                    const isEmpty = value === undefined || value === null || (typeof value === 'string' && value.trim() === '');
                    if (isEmpty) {
                        const label = field.replace(/([A-Z])/g, ' $1');
                        if (!newErrors[index]) newErrors[index] = {};
                        newErrors[index][field] = `${label.charAt(0).toUpperCase() + label.slice(1)} is required`;
                    }
                });
            });
        } else if (typeof currentData === 'object' && currentData !== null) {
            required.forEach(field => {
                const value = currentData[field];
                const isEmpty = value === undefined || value === null || (typeof value === 'string' && value.trim() === '');
                if (isEmpty) {
                    const label = field.replace(/([A-Z])/g, ' $1');
                    newErrors[field] = `${label.charAt(0).toUpperCase() + label.slice(1)} is required`;
                }
            });
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };


    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');
    const handleSubmit = async (requestBody) => {
        console.log('request body',JSON.stringify(requestBody, null, 2));
        try {
            setLoading(true);
            const response = await axios.post('https://api.clockincare.com/Custom/User/Client/add', requestBody,{
                headers:{
                    Authorization:`Bearer ${localStorage.getItem('token')}`
                },
            });
            if(response){
                setPopupTitle('Add Client!')
                setPopupMessage('Client added sucessfully')
                setShowPopup(true);
                const userId = response.data.userId
                onSubmit(requestBody, userId);
            }
        } catch (error) {
            console.log(error)
            setPopupTitle('Add Client!')
            setPopupMessage(error?.response?.data?.message ||'Failed to add the client data!')
            setShowPopup(true);
        }finally{
            setLoading(false);
        }
    }



    const renderFields = () => {
        const current = pages[currentPage];
        switch (current) {
            case 'medications':
                return <Medications setClientData={setClientData} medicalData={clientData.medications} errors={errors} finishedMedications={pages[currentPage] === 'medications' && true}/>;
            case 'responsibleParty':
                return <ResponsiblePartyPop setClientData={setClientData} responsibleData={clientData.responsibleParty} errors={errors}/>;
            case 'health_History':
                return <HealthHistory setClientData={setClientData} finishedMedications={pages[currentPage] === 'health_History' && true} healthHistoryData={clientData.HealthHistory} errors={errors}/>;
            case 'vitals':
                return <VitalCard setClientData={setClientData}  vitalsData={clientData.vitals} errors={errors} finishedMedications={pages[currentPage] === 'vital' && true} />;
            case 'document':
                return <Documents setClientData={setClientData} documentsData ={clientData.documents} errors={errors} finishedMedications={pages[currentPage] === 'document' && true} />;
            default:
                return <ProfileCardPop setClientData={setClientData}  profileData={clientData.profile} errors={errors}/>;
        }
    };

    return (
        <>
            {showPopup &&<ToastModal 
                title={popupTitle}
                message={popupMessage}
                onClose={() => setShowPopup(false)}
            />}
            <div className="w-full max-w-[700px] h-[100%] bg-white rounded shadow-lg mx-auto flex flex-col justify-start overflow-auto">
                <ToastContainer />
                <div className="bg-blue-500 w-full flex justify-center items-centerborder-b p-4 border-gray-300">
                    <FormProgressBar steps={pages} currentStep={currentPage} iconMap={iconMap} />
                </div>
                <div className="p-5 flex flex-col gap-5 justify-start overflow-y-auto">
                    {renderFields()}
                </div>

                <div className="flex justify-between items-center mt-4 px-5 my-6">
                    <button
                        onClick={() => setCurrentPage(p => p - 1)}
                        disabled={currentPage === 0}
                        className={`px-4 py-2 text-sm rounded ${currentPage === 0
                            ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                            : 'bg-blue-500 text-white hover:bg-blue-600'
                            }`}>
                        Previous
                    </button>
                    <div className="flex gap-3">
                        {currentPage === pages.length - 1 ? (
                            <button
                                onClick={() => {
                                    const valid = isCurrentPageValid();
                                    if (valid) {
                                        handleSubmit(requestBody);
                                    }
                                }}
                                className={`px-4 py-2 text-sm rounded bg-green-600 text-white hover:bg-green-700`}
                            >
                                {loading ? 'Submiting...' : 'Submit'}
                            </button>
                        ) : (
                            <>
                                <button
                                    onClick={() => {
                                        const valid = isCurrentPageValid();
                                        if (valid) {
                                            setErrors({});
                                            setCurrentPage((p) => p + 1);
                                        }
                                    }}
                                    className={`px-4 py-2 text-sm rounded bg-blue-500 text-white hover:bg-blue-600`}
                                >
                                    Next
                                </button>
                                <button
                                    onClick={() => setCurrentPage(p => p + 1)}
                                    className="px-4 py-2 text-sm rounded bg-yellow-500 text-white hover:bg-yellow-600"
                                >
                                    Skip
                                </button>
                            </> 
                        )}
                        <button onClick={onClose} className="bg-[#cc2b2b] text-sm rounded text-white px-4 py-2 shadow hover:bg-gray-300">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default NewClientCardPop;
