import React, { useState } from 'react';
import { ProfileCardPop } from './components/ProfileCard';
import ResponsiblePartyPop from './components/ResponsibleParty';
import HealthHistory from './components/HealthHistory';
import Medications from './components/Medications';
import { VitalCard } from './components/Vitals';
import Documents from './components/Documents';
import axios from 'axios';

const NewClientCardPop = ({ onClose, onSave,setFetchClients, fetchClients,currentGeo }) => {
    const pages = ['profile', 'respParty', 'health_History', 'medications', 'vital', 'document'];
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
        email: clientData?.profile?.email ?? null,
        userName: clientData?.profile?.email ?? null,
        phone: clientData?.profile?.phone ?? null,
        timeZone: null,
        dateOfBirth: clientData?.profile?.dateOfBirth ?? null,
        gender: clientData?.profile?.gender ?? null,
        password: null,
        chatName: null,
        location: {
            name: currentGeo.city ?? null,
            description: null,
            latitude: currentGeo.latitude ?? null,
            longitude: currentGeo.longitude ?? null,
            region: currentGeo.state ?? null,
            city: clientData?.profile?.city ?? null,
            state: clientData?.profile?.state ?? null,
            countryName: currentGeo.country ?? null,
        },
        address: {
            street: clientData?.profile?.street ?? null,
            apartment: null,
            city: clientData?.profile?.city ?? null,
            state: clientData?.profile?.state ?? null,
            country: geoData?.country ?? null,
            postalCode: clientData?.profile?.zip ?? currentGeo.zip ?? null,
            addressLine1: null,
            addressLine2: null
        },
        client: {
            name:`${clientData?.profile?.firstName ?? ''} ${clientData?.profile?.middleName ?? ''} ${clientData?.profile?.lastName ?? ''}`,
            region: currentGeo.state ?? null,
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
            email: clientData?.profile?.email ?? null,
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
                email: family?.email ?? null,
                relationship: family?.relationship ?? null
            })) ?? [],
            powerOfAntony: {
                name: clientData?.responsibleParty?.powerOfAntony?.name ?? null,
                relationship: clientData?.responsibleParty?.powerOfAntony?.relationship ?? null,
                phone: clientData?.responsibleParty?.powerOfAntony?.phone ?? null,
                email: clientData?.responsibleParty?.powerOfAntony?.email ?? null,
                expiry: clientData?.responsibleParty?.powerOfAntony?.expiry ?? null,
                type: clientData?.responsibleParty?.powerOfAntony?.type ?? null
            },
            billingDetails: {
                fullName: clientData?.responsibleParty?.billingDetails?.fullName ?? null,
                relationship: clientData?.responsibleParty?.billingDetails?.relationship ?? null,
                email: clientData?.responsibleParty?.billingDetails?.email ?? null,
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

            clientMedications: [
            {
                medicationName: clientData?.medications?.medicationName ?? null,
                dateFilled: clientData?.medications?.dateFilled ?? null,
                strengthValue: clientData?.medications?.strengthValue ?? null,
                strengthUnit: clientData?.medications?.strengthUnit ?? null,
                dosageValue: clientData?.medications?.dosageValue ?? null,
                dosageUnit: clientData?.medications?.dosageUnit ?? null,
                frequency: clientData?.medications?.frequency ?? null,
                time: clientData?.medications?.time ?? null,
                route: clientData?.medications?.route ?? null,
                duration: clientData?.medications?.duration ?? null,
                dateDiscontinued: clientData?.medications?.dateDiscontinued ?? null,
                enterPrescription: clientData?.medications?.enterPrescription ?? null,
                genericName: clientData?.medications?.genericName ?? null,
                sideEffect: clientData?.medications?.sideEffect ?? null,
                notes: clientData?.medications?.notes ?? null
            }
            ],

            clientVitals: [
            {
                bloodPressure: clientData?.vitals?.bloodPressure ?? null,
                heartRate: clientData?.vitals?.heartRate ?? null,
                temperature: clientData?.vitals?.temperature ?? null,
                pulse: clientData?.vitals?.palse ?? null,
                weight: clientData?.vitals?.weight ?? null
            }
            ],

            calientsAttachments: clientData?.documents?.map(doc => ({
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


    const handleSubmit = async () => {
        console.log(JSON.stringify(requestBody, null, 2));
        try {
            const response = await axios.post('https://api.clockincare.com/Custom/User/Client/add', requestBody,{
                headers:{
                    Authorization:`Bearer ${localStorage.getItem('token')}`
                },
                timeout: 600000
            });
            console.log(response.data);
            setFetchClients(!fetchClients);
        } catch (error) {
            console.log(error.response.data.message);
        }
    }


    const isCurrentPageValid = () => {
        return true;
    };

    const renderFields = () => {
        const current = pages[currentPage];
        switch (current) {
            case 'medications':
                return <Medications setClientData={setClientData} finishedMedications={pages[currentPage] === 'medications' && true}/>;
            case 'respParty':
                return <ResponsiblePartyPop setClientData={setClientData} finishedMedications={pages[currentPage] === 'respParty' && true}/>;
            case 'health_History':
                return <HealthHistory setClientData={setClientData} finishedMedications={pages[currentPage] === 'health_History' && true} />;
            case 'vital':
                return <VitalCard setClientData={setClientData} finishedMedications={pages[currentPage] === 'vital' && true} />;
            case 'document':
                return <Documents setClientData={setClientData} finishedMedications={pages[currentPage] === 'document' && true} />;
            default:
                return <ProfileCardPop setClientData={setClientData} finishedMedications={ true}/>;
        }
    };

    return (
        <div className="w-full max-w-[700px] h-full bg-white rounded shadow-lg mx-auto flex flex-col justify-between overflow-hidden">
            <div className="h-[80%]">
                <div className="bg-gray-100 p-4 border-b border-gray-300">
                    <h2 className="text-lg font-semibold text-gray-800">
                        New Client - {pages[currentPage].toUpperCase()}
                    </h2>
                    <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            style={{ width: `${((currentPage + 1) / pages.length) * 100}%` }}
                            className="h-full bg-blue-500 transition-all duration-300"
                        />
                    </div>
                </div>
                <div className="p-5 h-[90%] flex flex-col gap-5 justify-start overflow-y-auto">
                    {renderFields()}
                </div>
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
                            onClick={() => handleSubmit(requestBody)}
                            disabled={!isCurrentPageValid()}
                            className={`px-4 py-2 text-sm rounded ${!isCurrentPageValid()
                                ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                                : 'bg-green-600 text-white hover:bg-green-700'
                                }`}>
                            Submit
                        </button>
                    ) : (
                        <>
                            <button
                                onClick={() => {setCurrentPage(p => p + 1)}}
                                disabled={!isCurrentPageValid()}
                                className={`px-4 py-2 text-sm rounded ${!isCurrentPageValid()
                                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                                    : 'bg-blue-500 text-white hover:bg-blue-600'
                                    }`}>
                                Next
                            </button>
                            <button
                                onClick={() => setCurrentPage(p => p + 1)}
                                className="px-4 py-2 text-sm rounded bg-yellow-500 text-white hover:bg-yellow-600">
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
    );
};

export default NewClientCardPop;
