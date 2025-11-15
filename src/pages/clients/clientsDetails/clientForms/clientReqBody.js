import { addressInfoData } from "./AddressInfo";
import { vitalsFormData } from "./ClientVitals";
import { documentData } from "./Documents";
import { healthOverviewData } from "./HealthOverview";
import { responsiblePartiesData } from "./ResponsibleParties";

// -------------------------------------------------------------
// CLEANER: Removes empty/null/undefined/""/empty-arrays/objects
// -------------------------------------------------------------
const cleanObject = (obj) => {
    if (Array.isArray(obj)) {
        const cleaned = obj
            .map(item => cleanObject(item))
            .filter(item => item !== undefined);

        return cleaned.length > 0 ? cleaned : undefined;
    }

    if (typeof obj === "object" && obj !== null) {
        const cleaned = Object.entries(obj).reduce((acc, [key, value]) => {
            const v = cleanObject(value);
            if (
                v !== undefined &&
                !(typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === 0)
            ) {
                acc[key] = v;
            }
            return acc;
        }, {});

        return Object.keys(cleaned).length > 0 ? cleaned : undefined;
    }

    return (obj === "" || obj === null || obj === undefined) ? undefined : obj;
};

// -------------------------------------------------------------
// MAIN REQUEST BODY
// -------------------------------------------------------------
export const clientReqbody = async () => {
    console.log('responsiblePartiesData', JSON.stringify(responsiblePartiesData, null, 4));
    // ---------------------------------------------------------
    // FAMILY HEALTH HISTORY (remove empty rows)
    // ---------------------------------------------------------
    const familyHealthRaw = [
        ...Object.entries(healthOverviewData?.familyHistory || {})
            .filter(([_, val]) => typeof val === "object" && !Array.isArray(val))
            .flatMap(([key, val]) => [
                {
                    label: key,
                    age: val?.age,
                    healthStatus: val?.currentHealth
                },
                {
                    label: key + "_chronicProblem",
                    healthStatus: val?.chronicProblem
                }
            ]),

        ...(healthOverviewData?.familyHistory?.siblings || []).map(s => ({
            label: s?.type,
            age: s?.age,
            healthStatus: s?.currentHealth
        }))
    ];

    const familyHealth = familyHealthRaw.filter(item =>
        ["age", "healthStatus"].some(f =>
            item[f] !== undefined && item[f] !== null && item[f] !== ""
        )
    );

    // ---------------------------------------------------------
    // WOMEN HEALTH (remove empty dates)
    // ---------------------------------------------------------
    const womenHealth = [
        { label: "LastMenstrualPeriod", date: healthOverviewData?.womenOnly?.lastMenstrualPeriod },
        { label: "LastPregnancyDate", date: healthOverviewData?.womenOnly?.lastPregnancyDate },
        { label: "LastPapSmearDate", date: healthOverviewData?.womenOnly?.lastPapSmearDate }
    ].filter(item => item.date && item.date !== "");

    // ---------------------------------------------------------
    // REVIEW OF SYSTEMS (remove empty sections)
    // ---------------------------------------------------------
    const reviewSystems = Object.entries(healthOverviewData?.reviewOfSystems || {})
        .map(([systemName, systemData]) => {
            const trueValues = Object.entries(systemData || {})
                .filter(([k, v]) => v === true)
                .map(([key]) => ({
                    value: key,
                    description: "true"
                }));

            return {
                systemName,
                comment: systemData?.comment,
                clientReviewOfSystemValues: trueValues
            };
        })
        .filter(item =>
            item.clientReviewOfSystemValues.length > 0 ||
            (item.comment && item.comment.trim() !== "")
        );

    // ---------------------------------------------------------
    // LAST EXAMINATIONS (strict filter)
    // ---------------------------------------------------------
    const lastExamsRaw = [
        {
            label: "Physical",
            date: healthOverviewData?.lastExaminations?.lastPhysicalDate,
            outcome: healthOverviewData?.lastExaminations?.lastPhysicalOutcome
        },
        {
            label: "Vision",
            date: healthOverviewData?.lastExaminations?.lastVisionDate,
            outcome: healthOverviewData?.lastExaminations?.lastVisionOutcome
        },
        {
            label: "Dental",
            date: healthOverviewData?.lastExaminations?.lastDentalDate,
            outcome: healthOverviewData?.lastExaminations?.lastDentalOutcome
        }
    ];

    const lastExams = lastExamsRaw.filter(item =>
        (item.date && item.date !== "") ||
        (item.outcome && item.outcome !== "")
    );

    // ---------------------------------------------------------
    // MAIN BODY
    // ---------------------------------------------------------
    const body = {
        /*         client: { */
            // Address
            street: addressInfoData?.street,
            city: addressInfoData?.city,
            state: addressInfoData?.state,
            zip: addressInfoData?.postalCode,
            region: addressInfoData?.county,
            apartmentNumber: addressInfoData?.apartment,

            // Responsible Parties
            clientResponsibleParty: {
                powerOfAntony: {
                    name: responsiblePartiesData?.poaDetails?.name,
                    relationship: responsiblePartiesData?.poaDetails?.relationship,
                    phone: responsiblePartiesData?.poaDetails?.phone,
                    email: responsiblePartiesData?.poaDetails?.email,
                    expiry: responsiblePartiesData?.poaDetails?.expiry,
                    type: responsiblePartiesData?.poaDetails?.type
                },

                billingDetails: {
                    fullName: responsiblePartiesData?.billingDetails?.fullName,
                    relationship: responsiblePartiesData?.billingDetails?.relationship,
                    email: responsiblePartiesData?.billingDetails?.email,
                    phone: responsiblePartiesData?.billingDetails?.phone,
                    address: responsiblePartiesData?.billingDetails?.address
                },

                // Family Members
                clientFamilyMembers: (responsiblePartiesData?.familyMembers || []).map(p => ({
                    firstName: p?.firstName,
                    middleName: p?.middleName,
                    lastName: p?.lastName,
                    phone: p?.phone,
                    email: p?.email,
                    relationship: p?.relationship
                })),

                communicationPrefs: [
                    {
                        method: responsiblePartiesData?.communicationPrefs?.method,
                        time: responsiblePartiesData?.communicationPrefs?.time,
                        frequency: responsiblePartiesData?.communicationPrefs?.frequency,
                        instructions: responsiblePartiesData?.communicationPrefs?.instructions
                    }
                ],

                emergencyContacts: [
                    {
                        fullName: responsiblePartiesData?.emergencyContacts?.fullName,
                        relationship: responsiblePartiesData?.emergencyContacts?.relationship,
                        phone: responsiblePartiesData?.emergencyContacts?.phone,
                        alternatePhone: responsiblePartiesData?.emergencyContacts?.alternatePhone
                    }
                ]
            },

            // -----------------------------------------------------
            // HEALTH OVERVIEW
            // -----------------------------------------------------
            clientHealthHistory: {
                reasonForSeekingHomeCare: healthOverviewData?.reasonForSeekingHomeCare,
                presentingHealthStatus: healthOverviewData?.presentingHealthStatus,

                tobaccoUse: healthOverviewData?.personalHabits?.tobaccoMarijuanaUse === "Yes",
                packsPerDay: healthOverviewData?.personalHabits?.packsPerDay,
                yearsSmoked: healthOverviewData?.personalHabits?.yearsSmoked,

                alcoholIntake: healthOverviewData?.personalHabits?.alcoholIntake === "Yes",
                drinksPerDay: healthOverviewData?.personalHabits?.drinksPerDay,

                drugUse: healthOverviewData?.personalHabits?.recreationalDrugUse === "Yes",
                recreationalDrugDescription: healthOverviewData?.personalHabits?.recreationalDrugDescription,
                deniesAll: healthOverviewData?.personalHabits?.deniesAll,

                clientPreviousMedicalCondition: {
                    name: healthOverviewData?.majorHealthHistory?.nameAndType,
                    type: healthOverviewData?.majorHealthHistory?.nameAndType,
                    date: healthOverviewData?.majorHealthHistory?.dateOrYear,
                    resedualProblems: healthOverviewData?.majorHealthHistory?.residualProblems
                },

                clientPreviousHospitalization: {
                    name: healthOverviewData?.hospitalizations?.[0]?.nameAndType,
                    type: healthOverviewData?.hospitalizations?.[0]?.nameAndType,
                    date: healthOverviewData?.hospitalizations?.[0]?.dateOrYear,
                    resedualProblems: healthOverviewData?.hospitalizations?.[0]?.residualProblems
                },

                clientSexualHealth: {
                    description: healthOverviewData?.sexualActivity?.natureOfRelationship,

                    clientSexualActivity: {
                        currentlyInvolved: healthOverviewData?.sexualActivity?.inRelationship,
                        relationshipNature: healthOverviewData?.sexualActivity?.natureOfRelationship,
                        partnersIn3Months: healthOverviewData?.sexualActivity?.partnersLast3Months,
                        protectsFromSTD: healthOverviewData?.sexualActivity?.protectFromSTD,
                        protectionMethods: healthOverviewData?.sexualActivity?.stdMethodUsed,
                        usesBirthControl: healthOverviewData?.sexualActivity?.useBirthControl,
                        birthControlMethods: healthOverviewData?.sexualActivity?.bcMethodUsed
                    },

                    clientProblemsWithSexualActivity: {
                        comment: healthOverviewData?.sexualActivity?.problems?.comment,

                        clientProblemsWithSexualActivityValues: Object.entries(
                            healthOverviewData?.sexualActivity?.problems || {}
                        )
                            .filter(([_, val]) => val === true)
                            .map(([key]) => ({
                                value: key,
                                description: "true"
                            }))
                    }
                },

                clientMedicalHistorys: (healthOverviewData?.medicalHistory || []).map(item => ({
                    date: item?.date,
                    title: item?.title,
                    treatmentName: item?.treatmentName,
                    treatedBy: item?.treatedBy,
                    description: item?.description
                })),

                chronicIllnesses: (healthOverviewData?.chronicIllnesses || []).map(name => ({ name })),

                allergys: (healthOverviewData?.allergies || []).map(a => ({
                    allergicTo: a?.allergicTo,
                    typeOfReaction: a?.typeOfReaction
                })),

                childhoodIllnesses: (healthOverviewData?.childhoodIllnesses || []).map(name => ({ name })),

                clientSugerys: (healthOverviewData?.surgeries || []).map(s => ({
                    name: s?.nameAndType,
                    type: s?.nameAndType,
                    date: s?.dateOrYear,
                    resedualProblems: s?.residualProblems
                })),

                clientAcidentsOrInjurys: (healthOverviewData?.accidentsOrInjuries || []).map(acc => ({
                    name: acc?.nameAndType,
                    type: acc?.nameAndType,
                    date: acc?.dateOrYear,
                    resedualProblems: acc?.residualProblems
                })),

                clientImmunizations: (healthOverviewData?.immunisations || []).map(im => ({
                    label: im?.immunization,
                    date: im?.dates,
                    outcome: im?.outcome
                })),

                clientFamilyHealthHistorys: familyHealth,

                clientLastExaminations: lastExams,

                clientWomenHealths: womenHealth,

                clientReviewOfSystems: reviewSystems
            },

            // -----------------------------------------------------
            // VITALS
            // -----------------------------------------------------
            clientVitals: [
                {
                    bloodPressure: vitalsFormData?.bloodPressure,
                    heartRate: vitalsFormData?.heartRate,
                    temperature: vitalsFormData?.temperature,
                    pulse: vitalsFormData?.pulse,
                    weight: vitalsFormData?.weight,
                    date: vitalsFormData?.date,
                    time: vitalsFormData?.time,
                    o2: vitalsFormData?.o2
                }
            ],

            // -----------------------------------------------------
            // DOCUMENTS
            // -----------------------------------------------------
            clientAttachments: (documentData || []).map(doc => ({
                fileName: doc?.fileName,
                fileExtension: doc?.fileExtension,
                fileData: doc?.fileData,
                fileType: doc?.fileType,
                fileSizeInBytes: doc?.fileSizeInBytes,
                tag: doc?.tag,
                description: doc?.description
            }))
        /*         } */
    };

    return cleanObject(body);
};
