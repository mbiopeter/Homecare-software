import React, { useEffect, useState } from 'react';
import { FormInput } from './InputFields';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { Delete } from '@mui/icons-material';

const chronicDiseases = [
    'Anemia','Asthma','Artery Disease','Arthritis, Osteo','Athritis, Rheumatoid','Bronchititis','Cholecystitis','Chronic obstructive','cirhosis','communicable disease','Congestive Heart Failure','Coronary Heart Disease','Emphysema','Glaucoma','Gout','Hemophilia','Hernia','Hypertension','Irritable Bowel Syndrome','Multiple Sclerosis','Osteoporosis','Parkinsons Disease','Psoriasis','Renal Failure','Seizure Disorder','Thyroid Disease','Venous insufficiency','Vision Disturbance','Cancer','Tuberclosis','Recurrent','Stroke','Other:'
];
const childHoodIllness = [
    'Measles','Mumps','Rubeils','Chicken pox','Pertusis','Influenza','Ear infection','Throat infection'
];

const HealthHistory = ({setClientData,finishedMedications,healthHistoryData}) => {
    const [expandChronic, setExpandChronic] = useState(false);
    const [expandEarly, setExpandEarly] = useState(false);

    //collect user inputs
    const[reasonForSeekingHomeCare, setReasonForSeekingHomeCare] = useState(
        healthHistoryData?.overView?.reasonForSeekingHomeCare || ''
    );
    const[presentingHealthStatus, setPresentingHealthStatus] = useState(
        healthHistoryData?.overView?.presentingHealthStatus || ''
    );

    const [selectedChronicIllnesses, setSelectedChronicIllnesses] = useState(
        healthHistoryData?.medicalHistory?.chronicIllnesses?.chronicIllnesses || []
    );
    const handleChronicChange = (option) => {
        setSelectedChronicIllnesses((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };
    
    const [selectedFemaleChronicIllnesses, setSelectedFemaleChronicIllnesses] = useState(
        healthHistoryData?.medicalHistory?.chronicIllnesses?.femaleChronicIllnesses || []
    );
    const handleFemaleChronicChange = (option) => {
        setSelectedFemaleChronicIllnesses((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };

    const [selectedMaleChronicIllnesses, setSelectedMaleChronicIllnesses] = useState(
        healthHistoryData?.medicalHistory?.chronicIllnesses?.maleChronicIllnesses || []
    );
    const handleMaleChronicChange = (option) => {
        setSelectedMaleChronicIllnesses((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };

    const [allergies, setAllergies] = useState(() =>
        healthHistoryData?.medicalHistory?.allergies?.length > 0
            ? healthHistoryData?.medicalHistory?.allergies
            : [
                { allergicTo: '', typeOfReaction: '' },
                { allergicTo: '', typeOfReaction: '' },
                { allergicTo: '', typeOfReaction: '' },
                { allergicTo: '', typeOfReaction: '' }
            ]
    );

    const handleAlergicChange = (index, field, value) => {
        const updatedAllergies = [...allergies];
        updatedAllergies[index][field] = value;
        setAllergies(updatedAllergies);
    };

    const [medicalHistory, setMedicalHistory] = useState(() =>
        healthHistoryData.medicalHistory?.medicalHistory?.length > 0
            ? healthHistoryData.medicalHistory.medicalHistory
            : [
                { date: '', title: '', treatmentName: '', treatedBy: '', description: '' }
            ]
    );
    const handleTreatmentChange = (index, field, value) => {
        setMedicalHistory(prev => 
            prev.map((entry, i) => 
                i === index ? { ...entry, [field]: value } : entry
            )
        );
    };
    const handleAddTreatment = () => setMedicalHistory(prev => [...prev, { date: '', title: '', treatmentName: '', treatedBy: '', description: '' }]);
    const handleRemoveTreatment = (i) => setMedicalHistory(prev => prev.filter((_, index) => index !== i));

    const [selectedChildhoodIllnesses, setSelectedChildhoodIllnesses] = useState(() =>
        healthHistoryData.medicalHistory?.childhoodIllness?.length > 0
            ? healthHistoryData.medicalHistory.childhoodIllness
            : []
    );
    const handleChildhoodChange = (option) => {
        setSelectedChildhoodIllnesses((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };

    const [majorHealthHistory, setMajorHealthHistory] = useState(() =>
        healthHistoryData.medicalHistory?.majorHealthHistory || {
            previousMedicalconditionOrProblem: { NameAndType: '', DateAndYear: '', ResedualProblems: '' },
            acidentsOrInjuries: { NameAndType: '', DateAndYear: '', ResedualProblems: '' },
            previousHospitalization: { NameAndType: '', DateAndYear: '', ResedualProblems: '' },
            sugeries: { NameAndType: '', DateAndYear: '', ResedualProblems: '' }
        }
    );
    const handleMajorHealthHistoryChange = (sectionKey, field, value) => {
        setMajorHealthHistory(prev => ({
            ...prev,
            [sectionKey]: {
                ...prev[sectionKey],
                [field]: value
            }
        }));
    };
    const labels = {
        previousMedicalconditionOrProblem: 'Previous medical condition or problem',
        acidentsOrInjuries: 'Accidents / Injuries',
        previousHospitalization: 'Previous Hospitalization',
        sugeries: 'Surgeries'
    };

    const [immunizations, setImmunizations] = useState(() =>
        healthHistoryData.HospitalizationAndSugeries?.immunizations?.length > 0
            ? healthHistoryData.HospitalizationAndSugeries.immunizations
            : [
                'Diphtheria',
                'Pertusis',
                'Tetanus',
                'Inactivated poliomyclitis(IPV)',
                'Haemophilus influenza type b (Hib)',
                'Hepatitis B',
                'Meningococcal conjugate vaccine (MCV)',
                'Pneumococcal',
                'Measles, mumps, rubella (MMR)',
                'Varicella',
                'Influenza vaccine',
                'Hepatitis A',
                'Human papillomavirus(HPV)'
            ].map(label => ({ label, date: '', outcome: '' }))
    );

    
    const handleImmunizationChange = (index, field, value) => {
        setImmunizations(prev => {
            const updated = [...prev];
            updated[index] = { ...updated[index], [field]: value };
            return updated;
        });
    };

    const [examinations, setExaminations] = useState(() =>
        healthHistoryData.WomenHealth?.lastExaminations?.length > 0
            ? healthHistoryData.WomenHealth.lastExaminations
            : [
                'Last Physical',
                'Last Vision',
                'Last Dental',
                'other(describe)'
            ].map(label => ({ label, date: '', outcome: '' }))
    );

    const [womenOnly, setWomenOnly] = useState(() =>
        healthHistoryData.WomenHealth?.womenHealth?.length > 0
            ? healthHistoryData.WomenHealth.womenHealth
            : [
                'Last Mestrual Period (LMP)',
                'Last Pregnancy',
                'Last Pap Smear'
            ].map(label => ({ label, date: '', outcome: '' }))
    );
    const handleExaminationChange = (index, field, value) => {
        setExaminations(prev => {
            const updated = [...prev];
            updated[index] = { ...updated[index], [field]: value };
            return updated;
        });
    };
    const handleWomenOnlyChange = (index, field, value) => {
        setWomenOnly(prev => {
            const updated = [...prev];
            updated[index] = { ...updated[index], [field]: value };
            return updated;
        });
    };

    const [familyHistory, setFamilyHistory] = useState(() =>
        healthHistoryData.FunctionalHistory?.familyHistory?.length > 0
            ? healthHistoryData.FunctionalHistory.familyHistory
            : [
                'Mother', 'Father', 'Maternal Grandmother', 'Marternal GrandFather',
                'Paternal Grandmother', 'Paternal Grandmother', 'Maternal Aunts/Uncles',
                'Paternal Aunts/Uncles', 'Sister 1', 'Sister 2', 'Sister 3',
                'Brother 1', 'Brother 2', 'Brother 3'
            ].map(label => ({
                label,
                age: '',
                healthStatus: ''
            }))
    );
    const handleFamilyHistoryChange = (index, field, value) => {
        setFamilyHistory(prev => {
            const updated = [...prev];
            updated[index] = { ...updated[index], [field]: value };
            return updated;
        });
    };

    //wkgdeg
    const [socialRelationship, setSocialRelationship] = useState(() =>
        healthHistoryData.FunctionalHistory?.socialRelationship || ''
    );
    const [personalAndPhychologicalHistory, setPersonalAndPhychologicalHistory] = useState(() =>
        healthHistoryData.FunctionalHistory?.socialRelationship || ''
    );

    const [selectedFunctionalAbility, setSelectedFunctionalAbility] = useState(() =>
        healthHistoryData.FunctionalHistory?.functionalAbility || []
    );
    const handleFunctionalAbilityChange = (option) => {
        setSelectedFunctionalAbility((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };

    const [selectedFunctionalAbilityUnableComment, setSelectedFunctionalAbilityUnableComment] = useState(() =>
        healthHistoryData.FunctionalHistory?.functionalAbilityUnableComment || ''
    );

    const [mentalHealth, setMentalHealth] = useState(() =>
        healthHistoryData.FunctionalHistory?.mentalHealth || ''
    );

    const [lifestyleHabits, setLifestyleHabits] = useState(() =>
        healthHistoryData.overView?.lifestyleHabits || {
            tobaccoUse: false,
            packsPerDay: '',
            yearsSmoked: '',
            alcoholIntake: false,
            drinksPerDay: '',
            drugUse: false,
            recreationalDrugDescription: '',
            deniesAll: false,
        }
    );

    const handleLifestyleChange = (field, value) => {
        setLifestyleHabits(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const [healthPromotion, setHealthPromotion] = useState(() =>
        healthHistoryData.FunctionalHistory?.healthPromotion || {
            exercise: '',
            selfExamination: '',
            oralHygiene: '',
            lastScreeningDate: '',
            environment: '',
        }
    );
    const handleHealthPromotionChange = (field, value) => {
        setHealthPromotion(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const [selectedGeneralSystem, setSelectedGeneralSystem] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.generalSystem || []
    );
    const handleGeneralSystemChange = (option) => {
        setSelectedGeneralSystem((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };

    const [selectedIntegumentarySystem, setSelectedIntegumentarySystem] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.integumentarySystem?.values || []
    );
    const handleIntegumentarySystemChange = (option) => {
        setSelectedIntegumentarySystem((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };
    const [integumentarySystemComment, setIntegumentarySystemComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.integumentarySystem?.comment || ''
    );
    
    const [selectedEyes, setSelectedEyes] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.eyes?.values || []
    );

    const handleEyesChange = (option) => {
        setSelectedEyes((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };
    const [eyeComment, setEyeComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.eyes?.comment || ''
    );

    const [selectedEar, setSelectedEar] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.ear?.values || []
    );
    const handleEarChange = (option) => {
        setSelectedEar((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };

    const [earComment, setEarComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.ear?.comment || ''
    );

    const [selectedNoseNasopharynxSinuses, setSelectedNoseNasopharynxSinuses] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.noseNasopharynxSinuses?.values || []
    );
    const handleNoseNasopharynxSinusesChange = (option) => {
        setSelectedNoseNasopharynxSinuses((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };
    const [noseNasopharynxSinusesComment, setNoseNasopharynxSinusesComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.noseNasopharynxSinuses?.comment || ''
    );

    const [selectedMouth, setSelectedMouth] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.mouth?.values || []
    );
    const handleMouthChange = (option) => {
        setSelectedMouth((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };
    const [mouthComment, setMouthComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.mouth?.comment || ''
    );

    const [selectedNeck, setSelectedNeck] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.neck?.values || []
    );
    const handleNeckChange = (option) => {
        setSelectedNeck((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };
    const [neckComment, setNeckComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.neck?.comment || ''
    );

    const [selectedBreasts, setSelectedBreasts] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.breasts?.values || []
    );
    const handleBreastsChange = (option) => {
        setSelectedBreasts((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };
    const [breastsComment, setBreastsComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.breasts?.comment || ''
    );

    const [selectedRespiratorySystem, setSelectedRespiratorySystem] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.respiratorySystem?.values || []
    );

    const handleRespiratorySystemChange = (option) => {
        setSelectedRespiratorySystem((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };

    const [respiratorySystemComment, setRespiratorySystemComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.respiratorySystem?.comment || ''
    );

    const [selectedCardiovascularSystem, setSelectedCardiovascularSystem] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.cardiovascularSystem?.values || []
    );

    const handleCardiovascularSystemChange = (option) => {
        setSelectedCardiovascularSystem((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };
    const [cardiovascularSystemComment, setCardiovascularSystemComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.cardiovascularSystem?.comment || ''
    );

    const [selectedGastrointestinalSystem, setSelectedGastrointestinalSystem] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.gastrointestinalSystem?.values || []
    );
    const handleGastrointestinalSystemChange = (option) => {
        setSelectedGastrointestinalSystem((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };
    const [gastrointestinalSystemComment, setGastrointestinalSystemComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.gastrointestinalSystem?.comment || ''
    );


    const [selectedUrinarySystem, setSelectedUrinarySystem] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.urinarySystem?.values || []
    );
    const handleUrinarySystemChange = (option) => {
        setSelectedUrinarySystem((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };
    const [urinarySystemComment, setUrinarySystemComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.urinarySystem?.comment || ''
    );

    const [selectedMusculoskeletalSystem, setSelectedMusculoskeletalSystem] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.musculoskeletalSystem?.values || []
    );
    const handleMusculoskeletalSystemChange = (option) => {
        setSelectedMusculoskeletalSystem((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };
    const [musculoskeletalSystemComment, setMusculoskeletalSystemComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.musculoskeletalSystem?.comment || ''
    );

    const [selectedNeurologicSystem, setSelectedNeurologicSystem] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.neurologicSystem?.values || []
    );
    const handleNeurologicSystemChange = (option) => {
        setSelectedNeurologicSystem((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };

    const [neurologicSystemComment, setNeurologicSystemComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.neurologicSystem?.comment || ''
    );


    const [selectedReproductiveSystem, setSelectedReproductiveSystem] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.reproductiveSystem?.values || []
    );
    const handleReproductiveSystemChange = (option) => {
        setSelectedReproductiveSystem((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };
    const [reproductiveSystemComment, setReproductiveSystemComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.reproductiveSystem?.comment || ''
    );

    const [selectedFemales, setSelectedFemales] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.females?.values || []
    );
    const handleFemalesChange = (option) => {
        setSelectedFemales((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };

    const [femalesComment, setFemalesComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.ReviewOfSystem?.females?.comment || ''
    );

    const [sexualActivity, setSexualActivity] = useState(() =>
        healthHistoryData?.ReviewAndSexualHealth?.sexualHealth?.sexualActivity || {
            currentlyInvolved: '',
            relationshipNature: '',
            partnersIn3Months: '',
            protectsFromSTD: '',
            protectionMethods: '',
            usesBirthControl: '',
            birthControlMethods: '',
        }
    );

    const handleSexualActivityChange = (field, value) => {
        setSexualActivity(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const [selectedProblemsWithSexualActivity, setSelectedProblemsWithSexualActivity] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.sexualHealth?.problemsWithSexualActivity?.values || []
    );

    const handleProblemsWithSexualActivityChange = (option) => {
        setSelectedProblemsWithSexualActivity((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };
    const [problemsWithSexualActivityComment, setProblemsWithSexualActivityComment] = useState(() =>
        healthHistoryData.ReviewAndSexualHealth?.sexualHealth?.problemsWithSexualActivity?.comment || ''
    );


    useEffect(() => {
        setClientData((prev) => ({
            ...prev,
            HealthHistory: {overView:{
                reasonForSeekingHomeCare,
                presentingHealthStatus,
                lifestyleHabits,
            },
            medicalHistory:{
                medicalHistory,
                chronicIllnesses:{
                    chronicIllnesses: selectedChronicIllnesses,
                    femaleChronicIllnesses: selectedFemaleChronicIllnesses,
                    maleChronicIllnesses: selectedMaleChronicIllnesses
                },
                allergies,
                childhoodIllness: selectedChildhoodIllnesses,
                majorHealthHistory
            },
            HospitalizationAndSugeries:{
                immunizations
            },
            WomenHealth:{
                lastExaminations: examinations,
                womenHealth: womenOnly
            },
            FunctionalHistory :{
                familyHistory,
                functionalAbility: selectedFunctionalAbility,
                healthPromotion,
                socialRelationship
            },
            ReviewAndSexualHealth :{
                ReviewOfSystem:{
                    generalSystem: selectedGeneralSystem,
                    integumentarySystem: {
                        values: selectedIntegumentarySystem,
                        comment: integumentarySystemComment
                    },
                    eyes:{
                        values: selectedEyes,
                        comment: eyeComment
                    },
                    ear:{
                        values: selectedEar,
                        comment: earComment
                    },
                    noseNasopharynxSinuses:{
                        values: selectedNoseNasopharynxSinuses,
                        comment: noseNasopharynxSinusesComment
                    },
                    mouth:{
                        values: selectedMouth,
                        comment: mouthComment
                    },
                    neck:{
                        values: selectedNeck,
                        comment: neckComment
                    },
                    breasts:{
                        values: selectedBreasts,
                        comment: breastsComment
                    },
                    respiratorySystem:{
                        values: selectedRespiratorySystem,
                        comment: respiratorySystemComment
                    },
                    cardiovascularSystem:{
                        values: selectedCardiovascularSystem,
                        comment: cardiovascularSystemComment
                    },
                    gastrointestinalSystem: {
                        values: selectedGastrointestinalSystem,
                        comment: gastrointestinalSystemComment
                    },
                    urinarySystem: {
                        values: selectedUrinarySystem,
                        comment: urinarySystemComment
                    },
                    musculoskeletalSystem: {
                        values: selectedMusculoskeletalSystem,
                        comment: musculoskeletalSystemComment
                    },
                    neurologicSystem: {
                        values: selectedNeurologicSystem,
                        comment: neurologicSystemComment
                    },
                    reproductiveSystem: {
                        values: selectedReproductiveSystem,
                        comment: reproductiveSystemComment
                    },
                    females: {
                        values: selectedFemales,
                        comment: femalesComment
                    }
                },
                sexualHealth: {
                    sexualActivity,
                    problemsWithSexualActivity:{
                        values: selectedProblemsWithSexualActivity,
                        comment: problemsWithSexualActivityComment
                    }
                }
            }}
        }));
}, [finishedMedications,reasonForSeekingHomeCare,presentingHealthStatus,selectedChronicIllnesses,selectedFemaleChronicIllnesses,selectedMaleChronicIllnesses,allergies,medicalHistory,selectedChildhoodIllnesses,majorHealthHistory,immunizations,examinations,womenOnly,familyHistory,socialRelationship,personalAndPhychologicalHistory,selectedFunctionalAbility,mentalHealth,lifestyleHabits,healthPromotion,selectedGeneralSystem,selectedIntegumentarySystem,integumentarySystemComment,selectedEyes,eyeComment,selectedEar,earComment,selectedNoseNasopharynxSinuses,noseNasopharynxSinusesComment,selectedMouth,mouthComment,selectedNeck,neckComment,selectedBreasts,breastsComment,selectedRespiratorySystem,respiratorySystemComment,selectedCardiovascularSystem,cardiovascularSystemComment,selectedGastrointestinalSystem,gastrointestinalSystemComment,selectedUrinarySystem,urinarySystemComment,selectedMusculoskeletalSystem,musculoskeletalSystemComment,selectedNeurologicSystem,neurologicSystemComment,reproductiveSystemComment,selectedFemales,sexualActivity,selectedProblemsWithSexualActivity, problemsWithSexualActivityComment]);  


    return (
        <div className="flex flex-col gap-4">
            <FormInput label="Reason For Seaking Home Care" name="date" type="text" value={reasonForSeekingHomeCare} onChange={(e) => setReasonForSeekingHomeCare(e.target.value)}  />
            <FormInput label="Presenting Health Status" name="date" type="text" value={presentingHealthStatus} onChange={(e) => setPresentingHealthStatus(e.target.value)} />
            <div onClick={() => setExpandChronic(!expandChronic)} className='w-full cursor-pointer  p-2 bg-gray-100 shadow-sm flex items-center border border-gray-200 justify-between'>
                <span className='text-sm text-gray-700'>Chronic Illnesses(Check all that Apply)</span>
                {expandChronic ? <RemoveIcon  fontSize='medium' className='text-gray-700'/> :<AddIcon  fontSize='medium' className='text-gray-700'/>}
            </div>
            <div className={`${expandChronic ? 'h-[80vh]' : 'h-0 overflow-hidden transition-all ease-linear duration-300'} flex-col gap-2 px-4`}>
                <div className={` w-[95%] grid grid-cols-2 pt-2 gap-2 `}>
                    {chronicDiseases.map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 wrap'>
                            <input
                                type="checkbox"
                                checked={selectedChronicIllnesses.includes(item)}
                                onChange={() => handleChronicChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <div className='flex flex-row gap-2 py-2 wrap'>
                    <span className='text-sm text-gray-700 font-bold'>Female:</span>
                    {['Dysfunctional Uterine Bleeding','Fibrocystic Breast Disease','Premenstrual Syndrome'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-2 wrap'>
                            <input
                                checked={selectedFemaleChronicIllnesses.includes(item)}
                                onChange={() => handleFemaleChronicChange(item)}
                                type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <div className='flex flex-row pb-2 gap-5 wrap'>
                    <span className='text-sm text-gray-700 font-bold'>Male:</span>
                    {['Prostrate Disease'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-2 wrap'>
                            <input
                                checked={selectedMaleChronicIllnesses.includes(item)}
                                onChange={() => handleMaleChronicChange(item)}
                                type="checkbox"/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
            </div>
            <span className='text-sm  capitalize text-gray-700 border-gray-400'>Alergies to medicine/Food/medical products/others</span>
            <div className='w-full grid grid-cols-2 gap-0'>
                <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-t-[2px]'>
                    Allergic To
                </span>
                <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-r-[2px] border-t-[2px]'>
                    Type of reaction
                </span>
                {allergies.map((entry, index) => (
                    <React.Fragment key={index}>
                        <textarea
                            className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'
                            value={entry.allergicTo}
                            onChange={(e) => handleAlergicChange(index, 'allergicTo', e.target.value)}
                        ></textarea>
                        <textarea
                            className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1'
                            value={entry.typeOfReaction}
                            onChange={(e) => handleAlergicChange(index, 'typeOfReaction', e.target.value)}
                        ></textarea>
                    </React.Fragment>
                ))}
            </div>
            {medicalHistory.map((entry, i) => (
                <fieldset className=' border border-gray-300 rounded '>
                    <legend className="text-sm font-semibold ml-5 text-gray-700 px-1">Past Medical history</legend>
                    <div className="relative  p-4 grid grid-cols-2 gap-2">
                        {i !== 0 &&<button onClick={() => handleRemoveTreatment(i)} className="text-red-500  text-sm absolute top-2 right-2">
                            <Delete />
                        </button>}
                        <FormInput label="Date" name="date" type="date" value={entry.date} onChange={e => handleTreatmentChange(i, 'date', e.target.value)} />
                        <FormInput label="Title" name="title" value={entry.title} onChange={e => handleTreatmentChange(i, 'title', e.target.value)} />
                        <FormInput label="Treatment Name" name="treatmentName" value={entry.treatmentName} onChange={e => handleTreatmentChange(i, 'treatmentName', e.target.value)} />
                        <FormInput label="Treated By" name="treatedBy" value={entry.treatedBy} onChange={e => handleTreatmentChange(i, 'treatedBy', e.target.value)} />
                        <FormInput label="Description" name="description" value={entry.description} onChange={e => handleTreatmentChange(i, 'description', e.target.value)} />
                        
                    </div>
                </fieldset>
            ))}
            <button onClick={handleAddTreatment} className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">+ Add Health History</button>
            <div onClick={() => setExpandEarly(!expandEarly)} className='w-full cursor-pointer  p-2 bg-gray-100 shadow-sm flex items-center border border-gray-200 justify-between'>
                <span className='text-sm text-gray-700'>Childhood illnesses(Check all that appy)</span>
                {expandEarly ? <RemoveIcon  fontSize='medium' className='text-gray-700'/> :<AddIcon  fontSize='medium' className='text-gray-700'/>}
            </div>
            <div className={`${expandEarly ? 'h-[25vh]' : 'h-0 overflow-hidden'} w-[95%] grid grid-cols-2 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                {childHoodIllness.map((item,index) => (
                    <div key={index} className='flex flex-row gap-5 items-center wrap'>
                        <input
                            type="checkbox"
                            checked={selectedChildhoodIllnesses.includes(item)}
                            onChange={() => handleChildhoodChange(item)} />
                        <span className='text-sm text-gray-700'>{item}</span>
                    </div>
                ))}
            </div>

            
            <span className='text-sm  capitalize text-gray-700 border-gray-400'>Major Health History</span>
            <div className='w-full grid grid-cols-4 gap-0'>
                {/* Table Header */}
                <span className=''></span>
                <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-t-[2px] border-l-[2px]'>Name and Type</span>
                <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-t-[2px]'>Date/year</span>
                <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-r-[2px] border-t-[2px]'>Resedual Problems</span>
                {Object.entries(majorHealthHistory).map(([key, entry]) => (
                    <React.Fragment key={key}>
                    <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-l-[2px]'>
                        {labels[key] || key}
                    </span>
                    <textarea
                        className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'
                        value={entry.NameAndType}
                        onChange={e => handleMajorHealthHistoryChange(key, 'NameAndType', e.target.value)}/>
                    <input
                        className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'
                        value={entry.DateAndYear}
                        type='date'
                        onChange={e => handleMajorHealthHistoryChange(key, 'DateAndYear', e.target.value)}/>
                    <textarea
                        className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1'
                        value={entry.ResedualProblems}
                        onChange={e => handleMajorHealthHistoryChange(key, 'ResedualProblems', e.target.value)}/>
                    </React.Fragment>
                ))}
            </div>
            <span className='text-sm  capitalize text-gray-700 border-gray-400'>Immunisations Records</span>
            <div className='w-full flex flex-col'>
                {/* Header */}
                <div className='grid grid-cols-3 gap-2 border border-gray-400'>
                    <span className='text-sm text-gray-700 font-bold border-r border-gray-400 p-2'>Immunization</span>
                    <span className='text-sm text-gray-700 font-bold border-r border-gray-400 p-2'>Date/s</span>
                    <span className='text-sm text-gray-700 font-bold p-2'>Outcome</span>
                </div>

                {/* Data Rows */}
                {immunizations.map((entry, index) => (
                    <div key={index} className='grid grid-cols-3 gap-2 border border-gray-400 h-20'>
                        <span className='text-sm text-gray-700 font-normal border-r border-gray-400 p-2'>{entry.label}</span>
                        <input
                            className='w-full py-2 resize-none border-r-gray-400 border-r text-[15px] text-gray-700 outline-none'
                            placeholder='date'
                            value={entry.date}
                            type='date'
                            onChange={e => handleImmunizationChange(index, 'date', e.target.value)}/>
                        <textarea
                            className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none'
                            value={entry.outcome}
                            onChange={e => handleImmunizationChange(index, 'outcome', e.target.value)}/>
                    </div>
                ))}
            </div>
            <span className='text-sm  capitalize text-gray-700 border-gray-400'>Last Examination</span>
            <div className='w-full flex flex-col'>
                {/* Header */}
                <div className='grid grid-cols-3 gap-2 border border-gray-400 '>
                    <span className='text-sm text-gray-700 font-bold border-r border-r-gray-400 p-2'>Last examinations</span>
                    <span className='text-sm text-gray-700 font-bold p-2 border-r border-r-gray-400'>Date/s</span>
                    <span className='text-sm text-gray-700 font-bold p-2'>Outcome</span>
                </div>

                {/* Examinations Section */}
                {examinations.map((item, index) => (
                    <div key={index} className='grid grid-cols-3 gap-2 border border-gray-400 h-20'>
                    <span className='text-sm text-gray-700 font-normal border-r border-r-gray-400 p-2'>{item.label}</span>
                    <div className='border-r border-r-gray-400'>
                        <input
                        className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none'
                        type='date'
                        value={item.date}
                        onChange={e => handleExaminationChange(index, 'date', e.target.value)}/>
                    </div>
                    <textarea
                        className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none'
                        value={item.outcome}
                        onChange={e => handleExaminationChange(index, 'outcome', e.target.value)}/>
                    </div>
                ))}

                {/* Women Only Header */}
                <div className='grid grid-cols-1 gap-2 border border-gray-400 h-10'>
                    <span className='text-sm text-gray-700 font-bold bg-gray-300 border-r border-r-gray-400 p-2'>Women Only</span>
                </div>

                {/* Women Only Section */}
                {womenOnly.map((item, index) => (
                    <div key={index} className='grid grid-cols-3 gap-2 border border-gray-400 h-20'>
                    <span className='text-sm text-gray-700 font-normal border-r border-r-gray-400 p-2'>{item.label}</span>
                    <div className='border-r border-r-gray-400'>
                        <input
                        className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none'
                        type='date'
                        value={item.date}
                        onChange={e => handleWomenOnlyChange(index, 'date', e.target.value)}/>
                    </div>
                    <textarea
                        className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none'
                        value={item.outcome}
                        onChange={e => handleWomenOnlyChange(index, 'outcome', e.target.value)}/>
                    </div>
                ))}
            </div>
            <span className='text-sm  capitalize text-gray-700 border-gray-400'><span className='font-bold'>Family history</span> (Indicate age and current health. If deceased, indicate age and couse of death.)</span>
            <div className='w-full flex flex-col'>
                <div className='grid grid-cols-3 gap-2 border border-gray-400 '>
                    <span className='text-sm text-gray-700 font-bold border-r border-r-gray-400 p-2'>Persona</span>
                    <span className='text-sm text-gray-700 font-bold p-2 border-r border-r-gray-400'>Age</span>
                    <span className='text-sm text-gray-700 font-bold p-2'>
                    Current Health<br />
                    A&amp;W = alive and well Deceased<br />
                    Chronic Problem (describe) UmK = Unknown
                    </span>
                </div>

                {familyHistory.map((entry, index) => (
                    <div key={index} className='grid grid-cols-3 gap-2 border border-gray-400 h-20'>
                    <span className='text-sm text-gray-700 font-normal border-r border-r-gray-400 p-2'>{entry.label}</span>

                    <div className='border-r border-r-gray-400'>
                        <textarea
                        className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none'
                        value={entry.age}
                        onChange={e => handleFamilyHistoryChange(index, 'age', e.target.value)}/>
                    </div>

                    <textarea
                        className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none'
                        value={entry.healthStatus}
                        onChange={e => handleFamilyHistoryChange(index, 'healthStatus', e.target.value)}/>
                    </div>
                ))}
                </div>
            <fieldset className='border flex flex-col gap-2 border-gray-400 rounded p-2'>
                <legend className="text-sm font-semibold ml-5 text-gray-700 px-1">Personal and Phychological History</legend>
                <FormInput label="Family/ Social Relationships (significant others)" value={socialRelationship} onChange={(e) => setSocialRelationship(e.target.value)} />
                <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Personal and Phychological History</span>
                <textarea className='w-full py-2 border border-gray-300 p-2 resize-none  text-[15px] text-gray-700 outline-none' type="text"  value={personalAndPhychologicalHistory} onChange={(e) => setPersonalAndPhychologicalHistory(e.target.value)}/>
                <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Funtional Ability (indicates ability to indipendently perform following self care activities)</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Dressing','Toiletting','Bathing','Eating','Ambulating','Shopping','Cooking','HouseKeeping'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input
                                type="checkbox"
                                checked={selectedFunctionalAbility.includes(item)}
                                onChange={() => handleFunctionalAbilityChange(item)} />
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>

                <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Personal Habits</span>
                <div className='flex flex-row justify-between'>
                    <div className='pt-3 flex-row justify-center wrap gap-2 item-center'>
                        <input
                        type="checkbox"
                        checked={lifestyleHabits.tobaccoUse}
                        onChange={e => handleLifestyleChange('tobaccoUse', e.target.checked)}
                        />
                        <span className='pl-2 text-sm capitalize text-gray-700 border-gray-400'>
                        Tobacco/marijuana use
                        </span>
                    </div>
                    <div className='flex pl-2 flex-row wrap gap-2 item-center '>
                        <label className='text-sm text-gray-700'>
                        Packs Per Day
                        <input
                            type="number"
                            value={lifestyleHabits.packsPerDay}
                            onChange={e => handleLifestyleChange('packsPerDay', e.target.value)}
                            className='block w-full border rounded border-gray-300 p-1 text-sm text-gray-700 outline-none'
                            placeholder="0"
                        />
                        </label>
                    </div>
                    <div className='flex pl-2 flex-row wrap gap-2 item-center '>
                        <label className='text-sm text-gray-700'>
                        Years Smoked
                        <input
                            type="number"
                            value={lifestyleHabits.yearsSmoked}
                            onChange={e => handleLifestyleChange('yearsSmoked', e.target.value)}
                            className='block w-full border border-gray-300 rounded p-1 text-sm text-gray-700 outline-none'
                            placeholder="0"
                        />
                        </label>
                    </div>
                    </div>

                    <div className='flex flex-row gap-15'>
                    <div className='pt-3 flex-row gap-2 item-center'>
                        <input
                        type="checkbox"
                        checked={lifestyleHabits.alcoholIntake}
                        onChange={e => handleLifestyleChange('alcoholIntake', e.target.checked)}
                        />
                        <span className='pl-2 text-sm capitalize text-gray-700 border-gray-400'>
                        Alcohol intake
                        </span>
                    </div>
                    <div className='flex pl-2 flex-row wrap gap-2 item-center '>
                        <label className='text-sm text-gray-700'>
                        Drinks per day
                        <input
                            type="number"
                            value={lifestyleHabits.drinksPerDay}
                            onChange={e => handleLifestyleChange('drinksPerDay', e.target.value)}
                            className='block w-full border border-gray-300 rounded p-1 text-sm text-gray-700 outline-none'
                            placeholder="0"
                        />
                        </label>
                    </div>
                    </div>

                    <div className='flex flex-row gap-15'>
                    <div className='pt-3 flex-row gap-2 item-center'>
                        <input
                        type="checkbox"
                        checked={lifestyleHabits.drugUse}
                        onChange={e => handleLifestyleChange('drugUse', e.target.checked)}
                        />
                        <span className='pl-2 text-sm capitalize text-gray-700 border-gray-400'>
                        Recreational drug use:
                        </span>
                    </div>
                    <div className='flex pl-2 flex-row wrap gap-2 item-center '>
                        <label className='text-sm text-gray-700'>
                        Describe
                        <input
                            type="text"
                            value={lifestyleHabits.recreationalDrugDescription}
                            onChange={e => handleLifestyleChange('recreationalDrugDescription', e.target.value)}
                            className='block w-full border border-gray-300 rounded p-1 text-sm text-gray-700 outline-none'
                        />
                        </label>
                    </div>
                    </div>

                    <div className='flex flex-row gap-15'>
                    <div className='pt-3 flex-row gap-2 item-center'>
                        <input
                        type="checkbox"
                        checked={lifestyleHabits.deniesAll}
                        onChange={e => handleLifestyleChange('deniesAll', e.target.checked)}
                        />
                        <span className='pl-2 text-sm capitalize text-gray-700 border-gray-400'>
                        Deny use of any above
                        </span>
                    </div>
                </div>
                <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>
                Health Promotion
                </span>

                <div className='flex flex-col gap-4 pt-4 h-auto '>
                <FormInput
                    label="Excersice (type/frequency):"
                    name="exercise"
                    value={healthPromotion.exercise}
                    onChange={(e) => handleHealthPromotionChange('exercise', e.target.value)}/>
                <FormInput
                    label="Self-examination (type/frequency):"
                    name="selfExamination"
                    value={healthPromotion.selfExamination}
                    onChange={(e) => handleHealthPromotionChange('selfExamination', e.target.value)}/>
                <FormInput
                    label="Oral hygine practice (frequency of brushing/flossing)"
                    name="oralHygiene"
                    value={healthPromotion.oralHygiene}
                    onChange={(e) => handleHealthPromotionChange('oralHygiene', e.target.value)}/>
                </div>

                <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>
                Date of last screening examination (blood pressure, prostrate, breast, glucose)
                </span>

                <input
                className='w-full py-2 border border-gray-300 p-2 resize-none text-[15px] text-gray-700 outline-none'
                type='date'
                value={healthPromotion.lastScreeningDate}
                onChange={(e) => handleHealthPromotionChange('lastScreeningDate', e.target.value)}
                />

                <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>
                Environment (include living and work environment)
                </span>

                <textarea
                className='w-full py-2 border border-gray-300 p-2 resize-none text-[15px] text-gray-700 outline-none'
                value={healthPromotion.environment}
                onChange={(e) => handleHealthPromotionChange('environment', e.target.value)}
                type="text"/>
                <span className='text-sm  capitalize text-gray-700 border-gray-400'>Review of Sytem (Check all that apply and comment below)</span>
                <span className='text-sm  capitalize text-gray-700 border-gray-400'>General Sytems:</span>

                <div className={`h-auto w-full grid grid-cols-2 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Pain','Fatique','Weakness','Fever','Problems Sleeping','Unexplained changes in weight','Dryness of skin or Hair','Intolerance of Heat/Cold','Excessive Thirst','Denies all the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input
                                type="checkbox"
                                checked={selectedGeneralSystem.includes(item)}
                                onChange={() => handleGeneralSystemChange(item)} />
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <span className='text-sm  capitalize text-gray-700 border-gray-400'>Integumentary System:</span>
                <div className={`h-auto w-full grid grid-cols-2 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Changes in skin Color/texture','Excessive bruising','Itching','Skin lesions','Sores that do not heal','changes in mole','Recent hair loss','changes in nails or hair texture','Do you see sunscreen?','How much sun exposure do you experience?','Excessive diaphoresis','Areas of breakdown','denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input
                                type="checkbox"
                                checked={selectedIntegumentarySystem.includes(item)}
                                onChange={() => handleIntegumentarySystemChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment" value={integumentarySystemComment} onChange={(e) => setIntegumentarySystemComment(e.target.value)} /><br />
                <span className='text-sm  capitalize text-gray-700 border-gray-400'>Eyes:</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Changes in vision','Discharge','Excessive tearing','Eye pain','Sensitivity to light','Flashing lights','Halos around lights','Difficulty reading','Do you wear corrective lenses?','Contact lenses','Eye glasses','Denies all above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input
                                type="checkbox"
                                checked={selectedEyes.includes(item)}
                                onChange={() => handleEyesChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment" value={eyeComment} onChange={(e) => setEyeComment(e.target.value)}  /><br />

                <span className='text-sm  capitalize text-gray-700 border-gray-400'>Ears:</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Ear pain','Drainage','Recurrent infections','Excessive ear war','Changes in hearing','Ringing in ears','Sensitivity to noises','Use of hearing device','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input
                                type="checkbox"
                                checked={selectedEar.includes(item)}
                                onChange={() => handleEarChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment" value={earComment} onChange={(e) => setEarComment(e.target.value)}  /><br />

                <span className='text-sm  capitalize text-gray-700 border-gray-400'>Nose, Nasopharynx, Sinuses</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Nasal discharge','Frequent nosebleeds','Sneezing','Nasal obstruction','Sinus pain','Postnasal drip','Change in smell','Snoring','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input
                                type="checkbox"
                                checked={selectedNoseNasopharynxSinuses.includes(item)}
                                onChange={() => handleNoseNasopharynxSinusesChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment" value={noseNasopharynxSinusesComment} onChange={(e) => setNoseNasopharynxSinusesComment( e.target.value)}  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Mouth/Oropharynx</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Sore throat','Sore in mouth','Bleeding gums','Change in taste','Trouble chewing','Trouble swallowing','Dental prosthesis','Change in voice','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input 
                                type="checkbox"
                                checked={selectedMouth.includes(item)}
                                onChange={() => handleMouthChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment_mouth" value={mouthComment}  onChange={(e) => setMouthComment(e.target.value)} /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Neck</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Lymph node enlargement','Swelling or mass in neck','Neck pain','Neck stiffness','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input 
                                type="checkbox"
                                checked={selectedNeck.includes(item)}
                                onChange={() => handleNeckChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment_neck" value={neckComment} onChange={(e) => setNeckComment(e.target.value)}  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Breasts</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Pain','Swelling','Lumps or masses','Change in appearance','Nipple discharge','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input 
                                type="checkbox"
                                checked={selectedBreasts.includes(item)}
                                onChange={() => handleBreastsChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment_breasts" value={breastsComment} onChange={(e) => setBreastsComment(e.target.value)}  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Respiratory System</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {['Frequent colds','Shortness of breath','Wheezing','Pain with breathing','Cough','Coughing up blood','Night sweats','Home Oxygen','Exposure to noxious fumes','Sputum Production (Color, Consistency, Amount)','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input 
                                type="checkbox"
                                checked={selectedRespiratorySystem.includes(item)}
                                onChange={() => handleRespiratorySystemChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment_respiratory" value={respiratorySystemComment} onChange={(e) => setRespiratorySystemComment(e.target.value)}  /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Cardiovascular System</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {[
                        'Chest pain','Palpitations','Dyspnea','Dyspnea during sleep','Edema','Coldness to extremities',
                        'Discoloration','Varicose veins','Leg pain with activity','Paresthesia','Hypertension','Heart Conditions',
                        'Phlebitis','Rheumatic fever','Denies all of the above'
                    ].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input 
                                type="checkbox"
                                checked={selectedCardiovascularSystem.includes(item)}
                                onChange={() => handleCardiovascularSystemChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment_cardiovascular" value={cardiovascularSystemComment} onChange={(e) => setCardiovascularSystemComment(e.target.value)} /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Gastrointestinal System</span>
                <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                    {[
                        'Pain','Heartburn','Nausea/vomiting','Vomiting blood','Jaundice','Change in appetite',
                        'Diarrhea','Constipation','Flatus','Change in bowel habits','Hemorrhoids','Denies all of the above'
                    ].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input 
                                type="checkbox"
                                checked={selectedGastrointestinalSystem.includes(item)}
                                onChange={() => handleGastrointestinalSystemChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment_gastrointestinal" value={gastrointestinalSystemComment} onChange={(e) => setGastrointestinalSystemComment(e.target.value)} /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Urinary System</span>
                <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                    {['Hesitancy','Frequency','Change in stream','Nocturia','Pain/burning with urination','Flank pain','Blood in urine','Excessive urinary volume','Decreased urinary volume','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input 
                                type="checkbox"
                                checked={selectedUrinarySystem.includes(item)}
                                onChange={() => handleUrinarySystemChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment" value={urinarySystemComment}  onChange ={(e) => setUrinarySystemComment(e.target.value)}/><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Musculoskeletal System</span>
                <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                    {['Muscle pain','Weakness','Joint swelling','Joint pain','Stiffness','Limitations in range of motion','Limitations in mobility','Back pain','Tendon, ligament, muscle pain or stain','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input 
                                type="checkbox"
                                checked={selectedMusculoskeletalSystem.includes(item)}
                                onChange={() => handleMusculoskeletalSystemChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment" value={musculoskeletalSystemComment} onChange={(e) => setMusculoskeletalSystemComment(e.target.value)} /><br />
        
                <span className='text-sm capitalize text-gray-700 border-gray-400'>Neurologic System</span>
                <div className='h-auto w-full grid grid-cols-2 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                    {[
                        'Pain','Seizures','Fainting','Changes in cognition','Changes in memory','Problems with coordination/movement','Tremor','Spasms',
                        'Changes in sensation','Dizziness or blackouts','Tingling/numbness/weakness','Headaches',
                        'History of stroke, residual effects, paralysis','Changes in vision','Head injury','Denies all of the above'
                    ].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input 
                            type="checkbox"
                            checked={selectedNeurologicSystem.includes(item)}
                            onChange={() => handleNeurologicSystemChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment" value={neurologicSystemComment} onChange={(e) => setNeurologicSystemComment(e.target.value)} /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Reproductive System</span>
                <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                    {['Lesions','Discharge','Pain or masses','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input 
                                type="checkbox"
                                checked={selectedReproductiveSystem.includes(item)}
                                onChange={() => handleReproductiveSystemChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment"  value={reproductiveSystemComment} onChange={(e) => setReproductiveSystemComment(e.target.value)}/><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Females</span>
                <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                    {['Pain during menses','Heavy bleeding or prolonged menses','No menses'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input 
                                type="checkbox"
                                checked={selectedFemales.includes(item)}
                                onChange={() => handleFemalesChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment" value={femalesComment} onChange={(e) => setFemalesComment(e.target.value)} /><br />

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Sexual Activity</span>
                <div className='grid grid-cols-1'>
                    <FormInput
                        label="Are you currently involved in sexual relationship(s)?"
                        name="currentlyInvolved"
                        value={sexualActivity.currentlyInvolved}
                        onChange={(e) => handleSexualActivityChange('currentlyInvolved', e.target.value)}/>
                    <br />
                    <FormInput
                        label="If yes, what is the nature of relationship(s)?"
                        name="relationshipNature"
                        value={sexualActivity.relationshipNature}
                        onChange={(e) => handleSexualActivityChange('relationshipNature', e.target.value)}/>
                    <br />
                    <FormInput
                        label="Number of sexual partners in the last 3 months?"
                        name="partnersIn3Months"
                        value={sexualActivity.partnersIn3Months}
                        onChange={(e) => handleSexualActivityChange('partnersIn3Months', e.target.value)}/>
                    <br />
                    <FormInput
                        label="Do you protect yourself from sexually transmitted diseases (STD)?"
                        name="protectsFromSTD"
                        value={sexualActivity.protectsFromSTD}
                        onChange={(e) => handleSexualActivityChange('protectsFromSTD', e.target.value)}/>
                    <br />
                    <FormInput
                        label="If yes, method(s) used?"
                        name="protectionMethods"
                        value={sexualActivity.protectionMethods}
                        onChange={(e) => handleSexualActivityChange('protectionMethods', e.target.value)}/>
                    <br />
                    <FormInput
                        label="Do you use birth control?"
                        name="usesBirthControl"
                        value={sexualActivity.usesBirthControl}
                        onChange={(e) => handleSexualActivityChange('usesBirthControl', e.target.value)}/>
                    <br />
                    <FormInput
                        label="If yes, method(s) used?"
                        name="birthControlMethods"
                        value={sexualActivity.birthControlMethods}
                        onChange={(e) => handleSexualActivityChange('birthControlMethods', e.target.value)}/>
                </div>

                <span className='text-sm capitalize text-gray-700 border-gray-400'>Problems with Sexual Activity</span>
                <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                    {['Painful intercourse','Change in sex drive','Infertility','Impotence','Denies all of the above'].map((item,index) => (
                        <div key={index} className='flex flex-row gap-5 items-center wrap'>
                            <input 
                                type="checkbox"
                                checked={selectedProblemsWithSexualActivity.includes(item)}
                                onChange={() => handleProblemsWithSexualActivityChange(item)}/>
                            <span className='text-sm text-gray-700'>{item}</span>
                        </div>
                    ))}
                </div>
                <FormInput label="Comment" name="comment" value={problemsWithSexualActivityComment} onChange={(e) => setProblemsWithSexualActivityComment(e.target.value)} /><br />

            </fieldset>
        </div>
    );
};

export default HealthHistory;
