import React from 'react';

export const ReasonForSeekingHomeCare = ({reasonForSeekingHomeCare}) => {
    return (
        <div className="  flex flex-col shadow-md border border-gray-200 rounded-md">
            <span className='text-[14px] px-4 mt-4 font-bold text-gray-700'>Reason for seaking Home care</span>
            <div className="relative  text-gray-800 ">
                    <p className="text-[14px] leading-relaxed p-4">
                        {reasonForSeekingHomeCare}
                    </p>
            </div>
        </div>
    );
};

export const PresentingHealthStatus = ({presentingHealthStatus}) => {
    return(
        <div className="  flex flex-col shadow-md border border-gray-200 rounded-md">
            <span className='text-[14px] px-4 mt-4 font-bold text-gray-700'>Presenting Health Status</span>
            <div className="relative  text-gray-800 ">
                    <p className="text-[14px] leading-relaxed p-4">
                        {presentingHealthStatus}
                    </p>
            </div>
        </div>
    )
}
export const PersonalHabits = ({clientHealthHistory}) => {
    const lifestyleHabits = {
        tobaccoUse: clientHealthHistory?.tobaccoUse,
        packsPerDay: clientHealthHistory?.packsPerDay,
        yearsSmoked: clientHealthHistory?.yearsSmoked ,
        alcoholIntake: clientHealthHistory?.alcoholIntake,
        drinksPerDay: clientHealthHistory?.drinksPerDay,
        drugUse: clientHealthHistory?.drugUse,
        recreationalDrugDescription: clientHealthHistory?.recreationalDrugDescription,
        deniesAll: clientHealthHistory?.deniesAll,
    };
    
    return (
        <div className=" shadow-md border border-gray-200 rounded-md p-4 text-gray-800">
            <h2 className=" font-bold mb-4 text-[14px]">Personal Lifestyle Habits</h2>
            <div className="mb-2">
                <span className="font-normal text-[14px]">Tobacco Use:</span> {lifestyleHabits.tobaccoUse ? 'Yes' : 'No'}
            </div>
            {lifestyleHabits.tobaccoUse && (
                <>
                    <div className="mb-2">
                        <span className="font-normal text-[14px]">Packs per Day:</span> {lifestyleHabits.packsPerDay}
                    </div>
                    <div className="mb-2">
                        
                    </div>
                </>
            )}
            <div className="mb-2">
                <span className="font-normal text-[14px]">Alcohol Intake:</span> {lifestyleHabits.alcoholIntake ? 'Yes' : 'No'}
                </div>
                {lifestyleHabits.alcoholIntake && (
                <div className="mb-2">
                    <span className="font-normal text-[14px]">Drinks per Day:</span> {lifestyleHabits.drinksPerDay || 'N/A'}
                </div>
                )}
                <div className="mb-2">
                <span className="font-normal text-[14px]">Drug Use:</span> {lifestyleHabits.drugUse ? 'Yes' : 'No'}
            </div>
            {lifestyleHabits.drugUse && (
                <div className="mb-2">
                    <span className="font-normal text-[14px]">Recreational Drug Description:</span> {lifestyleHabits.recreationalDrugDescription || 'N/A'}
                </div>
            )}
            <div>
                <span className="font-normal text-[14px]">Denies All Habits:</span> {lifestyleHabits.deniesAll ? 'Yes' : 'No'}
            </div>
        </div>
    );
};

export const PastMedicalHistory = ({clientMedications}) => {
    const pastMedicalHistory =clientMedications?.filter(
        (item) =>
            item.medicationName || item.dateFilled || item.notes
        )
        .map((item) => ({
        date: item.dateFilled
            ? new Date(item.dateFilled).toISOString().split("T")[0]
            : "N/A",
        title: item.medicationName || "Medication Record",
        treatmentName: item.genericName || item.medicationName || "Unknown",
        treatedBy: "Prescribing Doctor",
        description: `
            ${item.dosageValue ? `${item.dosageValue} ${item.dosageUnit || ""}` : ""} 
            ${item.frequency ? `, ${item.frequency}` : ""} 
            ${item.route ? `, Route: ${item.route}` : ""} 
            ${item.duration ? `, Duration: ${item.duration}` : ""} 
            ${item.sideEffect ? `, Side Effects: ${item.sideEffect}` : ""} 
            ${item.notes ? `, Notes: ${item.notes}` : ""}
        `.replace(/\s+/g, " ").trim(),
        })) || [];
    return(
        <div className='grid grid-cols-3 gap-5'>
            {pastMedicalHistory.map((item) => (
                <div className='border  border-gray-200 shadow-md p-3 rounded-sm flex flex-col gap-1 justify-start items-start'>
                    <h6 className={`font-[700] text-sm text-gay-700`}>{item.title}</h6>
                    <span className='text-gray-400 font-normal text-[12px]'>{item.date}</span>
                    <span className='text-gray-500 font-[500] text-[12px]'>Treatment Name: {item.treatmentName}</span>
                    <span className='text-gray-500 font-[500] text-[12px]'>Treatment By: {item.treatedBy}</span>
                    <span className='text-gray-500 font-[500] text-[12px]'>Description: {item.description}</span>
                </div>
            ))}
        </div>
    )
}

export const ChronicIllness = ({clientHealthHistory}) => {
/*     const data = [
        "Coronary Artery Disease",
        "Osteoarthritis",
        "Chronic Obstructive Pulmonary Disease (COPD)",
        "Type 2 Diabetes",
        "Chronic Kidney Disease",
        "Hypertension (High Blood Pressure)",
        "Asthma",
        "Hypothyroidism",
        "Congestive Heart Failure",
        "Chronic Liver Disease",
        "Multiple Sclerosis",
        "Epilepsy"
    ] */
    const data =
    clientHealthHistory?.chronicIllnesses
        ?.filter((illness) => illness.type && illness.description) 
        .map((illness) => illness.name) || [];

    const femaleData = [
        "Dysfunctional Uterine Bleeding",
        "Fibrocystic Breast Disease",
        "Premenstrual Syndrome (PMS)",
        "Polycystic Ovary Syndrome (PCOS)",
        "Endometriosis",
        "Chronic Pelvic Pain",
        "Menorrhagia",
        "Interstitial Cystitis"
    ]
    const maleData = [
        "Benign Prostatic Hyperplasia (BPH)",
        "Prostate Cancer",
        "Low Testosterone (Hypogonadism)",
        "Erectile Dysfunction",
        "Male Pattern Baldness (Androgenetic Alopecia)"
    ]
    return(
        <div className='flex flex-col gap-5'>
            {data.length > 0 &&<span className='text-[14px] text-gray-700 font-bold'>Chronic Illness</span>}
            <div className='flex flex-row items-center gap-5 flex-wrap'>
                {data && data.map((item,index) => (
                    <div key={index} className='p-2 shadow-md border border-gray-200 rounded-md'>
                        <span className='text-[14px] text-gray-700 ' >{item}</span>
                    </div>
                ))}
            </div>
            <span className='text-[14px] text-gray-700 font-bold'>Female Chronic Illness</span>
            <div className='flex flex-row items-center gap-5 flex-wrap'>
                {femaleData && femaleData.map((item,index) => (
                    <div key={index} className='p-2 shadow-md border border-gray-200 rounded-md'>
                        <span className='text-[14px] text-gray-700 ' >{item}</span>
                    </div>
                ))}
            </div>
            <span className='text-[14px] text-gray-700 font-bold'>Male Chronic Illness</span>
            <div className='flex flex-row items-center gap-5 flex-wrap'>
                {maleData && maleData.map((item,index) => (
                    <div key={index} className='p-2 shadow-md border border-gray-200 rounded-md'>
                        <span className='text-[14px] text-gray-700 ' >{item}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export const Allergies = ({Allergies}) => {
const allergiesData = Allergies
        ?.filter(allergy => allergy.allergicTo && allergy.typeOfReaction)
        .map(allergy => ({
        allergicTo: allergy.allergicTo,
        typeOfReaction: allergy.typeOfReaction,
        })) || [];
    return(
        <div className='grid grid-cols-4 gap-5'>
            {allergiesData && allergiesData.map((item) => (
                <div className='border pr-20  border-gray-200 shadow-md p-3 rounded-sm flex flex-col gap-1 justify-start items-start'>
                    <span className='text-gray-500  text-[13px] font-bold'>Allergic To:</span>
                    <span className='text-gray-500 font-[500] text-[12px]'>{item.allergicTo}</span>
                    <span className='text-gray-500  text-[13px] font-bold'>Type of Reaction:</span>
                    <span className='text-gray-500 font-[500] text-[12px]'>{item.typeOfReaction}</span>
                </div>
            ))}
        </div>
    )
}

export const ChildIllness = ({childhoodIllnesses}) => {
    const data = childhoodIllnesses
        ?.filter(illness => illness.type && illness.description) 
        .map(illness => illness.name) || [];
    return(
        <div className='flex flex-col gap-5'>
            <div className='flex flex-row items-center gap-5 flex-wrap'>
                {data && data.map((item,index) => (
                    <div key={index} className='p-2 shadow-md border border-gray-200 rounded-md'>
                        <span className='text-[14px] text-gray-700 ' >{item}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
export const MajorHealthHistory = ({ clientHealthHistory }) => {
    const data = {
        sugeries:
        clientHealthHistory?.clientSugerys?.map((surgery) => ({
            NameAndType: `${surgery.name} (${surgery.type})`,
            DateAndYear: surgery.date,
            ResedualProblems: surgery.resedualProblems,
        })) || [],

        acidentsOrInjuries:
        clientHealthHistory?.clientAcidentsOrInjurys?.map((injury) => ({
            NameAndType: `${injury.name} (${injury.type})`,
            DateAndYear: injury.date,
            ResedualProblems: injury.resedualProblems,
        })) || [],
    };

    const sections = [
        {
            title: "Accidents or Injuries",
            data: data.acidentsOrInjuries,
        },
        {
            title: "Surgeries",
            data: data.sugeries,
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-5">
            {sections.map(
                (section, index) =>
                section.data.length > 0 && (
                    <div
                        key={index}
                        className="border border-gray-200 shadow-md p-3 rounded-sm flex flex-col gap-2">
                        <h6 className="font-[700] text-sm text-gray-700 mb-1">
                            {section.title}
                        </h6>
                        {section.data.map((item, idx) => (
                            <div key={idx} className="flex flex-col gap-1 text-[12px]">
                                <span className="text-gray-500 font-bold">Name and Type</span>
                                <span className="text-gray-500">{item.NameAndType}</span>
                                <span className="text-gray-500 font-bold">Date/Year</span>
                                <span className="text-gray-500">{item.DateAndYear}</span>
                                <span className="text-gray-500 font-bold">
                                    Resedual Problems
                                </span>
                                <span className="text-gray-500">{item.ResedualProblems}</span>
                            </div>
                        ))}
                    </div>
                )
            )}
        </div>
    );
};

export const Immunization = ({clientImmunizations}) => {
    const data =clientImmunizations
        ?.filter((imm) => imm.date && imm.outcome)
        .map((imm) => ({
            label: imm.label,
            date: imm.date,
            outcome: imm.outcome,
        })) || [];
    return(
        <div className='grid grid-cols-3 gap-5'>
            {data && data.map((item) => (
                <div className='border  border-gray-200 shadow-md p-3 rounded-sm flex flex-col gap-1 justify-start items-start'>
                    <h6 className={`font-[700] text-sm text-gay-700`}>{item.label}</h6>
                    <span className='text-gray-400 font-normal text-[12px]'>{item.date}</span>
                    <span className='text-gray-500 font-[500] text-[12px]'>Outcome:{item.outcome}</span>
                </div>
            ))}
        </div>
    )
}

export const LastExaminations = ({clientLastExaminations}) => {
    const data = clientLastExaminations || 'N/A'
    return(
        <div className='border  w-full border-gray-200 shadow-md p-3 rounded-sm flex flex-col gap-1 justify-start items-start'>
            <span className='text-gray-500 font-[500] text-[12px]'>{data}</span>
        </div>
    )
}
export const WomenHealth = ({clientWomenHealths}) => {
    const data = clientWomenHealths || 'N/A'
    return(
        <div className='border  w-full border-gray-200 shadow-md p-3 rounded-sm flex flex-col gap-1 justify-start items-start'>
            <span className='text-gray-500 font-[500] text-[12px]'>{data}</span>
        </div>
    )
}

export const FamilyHistory = ({clientFamilyHealthHistorys}) => {
    const data =
        clientFamilyHealthHistorys
        ?.filter(
            (f) =>
            f.label && f.label !== "N/A" &&
            f.age && f.age !== "N/A" &&
            f.healthStatus && f.healthStatus !== "N/A"
        )
        .map((f) => ({
            label: f.label,
            age: f.age,
            healthStatus: f.healthStatus,
        })) || [];
    return(
        <div className='grid grid-cols-3 gap-5'>
            {data && data.map((item) => (
                <div className='border  border-gray-200 shadow-md p-3 rounded-sm flex flex-col gap-1 justify-start items-start'>
                    <h6 className={`font-[700] text-sm text-gay-700`}>{item.label}</h6>
                    <span className='text-gray-500 font-normal text-[12px]'>Age: {item.age}</span>
                    <span className='text-gray-500 font-[500] text-[12px]'>Health Status: {item.healthStatus}</span>
                </div>
            ))}
        </div>
    )
}

export const FunctionalAbility = () => {
    const data = [
        "Eating",
        "Cooking",
        "Ambulating",
        "Bathing",
        "Dressing",
        "Toileting",
    ]
    return(
        <div className='flex flex-col gap-5'>
            <div className='flex flex-row items-center gap-5 flex-wrap'>
                {data && data.map((item,index) => (
                    <div key={index} className='p-2 shadow-md border border-gray-200 rounded-md'>
                        <span className='text-[14px] text-gray-700 ' >{item}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}


export const HealthPromotion = () => {
    const data = {
        exercise: "Engages in moderate aerobic activity (e.g., brisk walking) 4 times per week for 30 minutes.",
        selfExamination: "Performs monthly breast self-examinations and skin checks; no abnormalities reported.",
        oralHygiene: "Brushes twice daily and flosses regularly; sees dentist biannually.",
        lastScreeningDate: "2024-11-20",
        environment: "Home environment is clean, safe, and free of fall hazards; smoke-free household."
    }
    return(
        <div className='grid grid-cols-2 gap-5'>
            {data &&  (
                <div className='border  border-gray-200 shadow-md p-3 rounded-sm flex flex-col gap-1 justify-start items-start'>
                    <span className='text-gray-500 font-bold text-[13px]'>Exercise</span>
                    <span className='text-gray-500 font-normal text-[12px]'>{data.exercise}</span>
                    <span className='text-gray-500 font-bold text-[13px]'>Self Examination</span>
                    <span className='text-gray-500 font-normal text-[12px]'>{data.selfExamination}</span>
                    <span className='text-gray-500 font-bold text-[13px]'>Oral Hygiene</span>
                    <span className='text-gray-500 font-normal text-[12px]'>{data.oralHygiene}</span>
                    <span className='text-gray-500 font-bold text-[13px]'>Last Screening Date</span>
                    <span className='text-gray-500 font-normal text-[12px]'>{data.lastScreeningDate}</span>
                    <span className='text-gray-500 font-bold text-[13px]'>Environment</span>
                    <span className='text-gray-500 font-normal text-[12px]'>{data.environment}</span>
                </div>
            )}
        </div>
    )
}

export const SystemReview = ({ clientReviewOfSystems }) => {
    if (!clientReviewOfSystems || clientReviewOfSystems.length === 0) {
        return (
            <div className="text-gray-500 text-sm italic">
                No review of systems data available.
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-5">
            {clientReviewOfSystems.map((system, index) => {
                const hasValues =
                    Array.isArray(system.clientReviewOfSystemValues) &&
                    system.clientReviewOfSystemValues.length > 0;
                const hasComment = system.comment && system.comment.trim() !== "";

                // Skip rendering if no values and no comment
                if (!hasValues && !hasComment) return null;

                return (
                    <fieldset
                        key={index}
                        className="border border-gray-300 p-4 w-full flex flex-col gap-2 rounded-xl"
                    >
                        <legend className="text-[14px] px-2 text-gray-700 font-bold">
                            {system.systemName}
                        </legend>

                        {hasValues && (
                            <div className="flex flex-row items-center gap-5 flex-wrap">
                                {system.clientReviewOfSystemValues.map((value, idx) => (
                                    <div
                                        key={idx}
                                        className="p-2 shadow-md border border-gray-200 rounded-md"
                                    >
                                        <span className="text-[14px] text-gray-700">
                                            {value.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {hasComment && (
                            <div className="flex flex-col gap-1">
                                <span className="text-[14px] text-gray-700 font-bold">
                                    Comment:
                                </span>
                                <span className="text-[14px] text-gray-700 font-normal">
                                    {system.comment}
                                </span>
                            </div>
                        )}
                    </fieldset>
                );
            })}
        </div>
    );
};


export const SexualActivities = () => {
    const sexualActivity = {
        currentlyInvolved: "Yes",
        relationshipNature: "Monogamous relationship with long-term partner",
        partnersIn3Months: "1",
        protectsFromSTD: "Yes",
        protectionMethods: "Condoms",
        usesBirthControl: "Yes",
        birthControlMethods: "Oral contraceptive pills"
    };
    
    const problemsWithSexualActivity = {
    values: [
        "Painful intercourse",
        "Impotence"
    ],
    comment: "Patient reports occasional discomfort during intercourse; no concerns expressed by partner. Referred to gynecology for further evaluation."
    };
    return(
        <div className='grid grid-cols-2 gap-5'>
            
            {sexualActivity &&  (    
                <div className='border  border-gray-200 shadow-md p-3 rounded-sm flex flex-col gap-1 justify-start items-start'>
                    <h6 className={`font-[700] text-sm pb-2 text-gay-700`}>Sexual Activities</h6>
                    <span className='text-gray-500 font-normal text-[12px]'><span className='font-bold'>Currently Involved: </span>{sexualActivity.currentlyInvolved}</span>
                    <span className='text-gray-500 font-bold text-[13px]'>Relationship Nature</span>
                    <span className='text-gray-500 font-normal text-[12px]'>{sexualActivity.relationshipNature}</span>
                    <span className='text-gray-500 font-normal text-[12px]'><span className='font-bold'>Partners In Last 3 Months: </span>{sexualActivity.currentlyInvolved}</span>
                    <span className='text-gray-500 font-normal text-[12px]'><span className='font-bold'>Protects From STD: </span>{sexualActivity.protectsFromSTD}</span>
                    <span className='text-gray-500 font-bold text-[13px]'>Protection Methods</span>
                    <span className='text-gray-500 font-normal text-[12px]'>{sexualActivity.protectionMethods}</span>
                    <span className='text-gray-500 font-normal text-[12px]'><span className='font-bold'>Uses Birth Control: </span>{sexualActivity.usesBirthControl}</span>
                    <span className='text-gray-500 font-bold text-[13px]'>Birth Control Methods</span>
                    <span className='text-gray-500 font-normal text-[12px]'>{sexualActivity.birthControlMethods}</span>
                </div>
            )}
            {problemsWithSexualActivity &&  (
                <div className='border  border-gray-200 shadow-md p-3 rounded-sm flex flex-col gap-5'>
                    <h6 className={`font-[700] text-sm text-gay-700`}>Problems With Sexual Activity</h6>
                    <div className='flex flex-row items-center gap-5 flex-wrap'>
                        {problemsWithSexualActivity && problemsWithSexualActivity.values.map((item,index) => (
                            <div key={index} className='p-2 shadow-md border border-gray-200 rounded-md'>
                                <span className='text-[14px] text-gray-700 ' >{item}</span>
                            </div>
                        ))}
                    </div>
                    <div className='flex flex-col gap-1'>
                        {problemsWithSexualActivity.comment &&<span className='text-[14px] text-gray-700 font-bold'>Comment:</span>}
                        <span className='text-[14px] text-gray-700 font-normal'>{problemsWithSexualActivity.comment && problemsWithSexualActivity.comment}</span>
                    </div>
                </div>
            )}

        </div>
    )
}
