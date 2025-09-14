import React from 'react';

export const ReasonForSeekingHomeCare = ({ reasonForSeekingHomeCare }) => {
    return (
        <div className="flex flex-col bg-white border border-gray-200">
            <span className="text-sm px-4 mt-4 font-bold text-gray-900">Reason for seeking Home care</span>
            <div className="text-gray-800">
                <p className="text-sm leading-relaxed p-4">{reasonForSeekingHomeCare}</p>
            </div>
        </div>
    );
};

export const PresentingHealthStatus = ({ presentingHealthStatus }) => {
    return (
        <div className="flex flex-col bg-white border border-gray-200">
            <span className="text-sm px-4 mt-4 font-bold text-gray-900">Presenting Health Status</span>
            <div className="text-gray-800">
                <p className="text-sm leading-relaxed p-4">{presentingHealthStatus}</p>
            </div>
        </div>
    );
};

export const PersonalHabits = ({ clientHealthHistory }) => {
    const lifestyleHabits = {
        tobaccoUse: clientHealthHistory?.tobaccoUse,
        packsPerDay: clientHealthHistory?.packsPerDay,
        yearsSmoked: clientHealthHistory?.yearsSmoked,
        alcoholIntake: clientHealthHistory?.alcoholIntake,
        drinksPerDay: clientHealthHistory?.drinksPerDay,
        drugUse: clientHealthHistory?.drugUse,
        recreationalDrugDescription: clientHealthHistory?.recreationalDrugDescription,
        deniesAll: clientHealthHistory?.deniesAll,
    };

    return (
        <div className="bg-white border border-gray-200 p-4 text-gray-800">
            <h2 className="font-bold mb-4 text-sm text-gray-900">Personal Lifestyle Habits</h2>
            <div className="flex flex-col gap-2">
                <div className="text-sm">
                    <span className="font-semibold">Tobacco Use:</span> {lifestyleHabits.tobaccoUse ? 'Yes' : 'No'}
                </div>
                {lifestyleHabits.tobaccoUse && (
                    <div className="pl-4 flex flex-col gap-1">
                        <div className="text-sm">
                            <span className="font-normal">Packs per Day:</span> {lifestyleHabits.packsPerDay || 'N/A'}
                        </div>
                        <div className="text-sm">
                            <span className="font-normal">Years Smoked:</span> {lifestyleHabits.yearsSmoked || 'N/A'}
                        </div>
                    </div>
                )}
                <div className="text-sm">
                    <span className="font-semibold">Alcohol Intake:</span> {lifestyleHabits.alcoholIntake ? 'Yes' : 'No'}
                </div>
                {lifestyleHabits.alcoholIntake && (
                    <div className="pl-4 text-sm">
                        <span className="font-normal">Drinks per Day:</span> {lifestyleHabits.drinksPerDay || 'N/A'}
                    </div>
                )}
                <div className="text-sm">
                    <span className="font-semibold">Drug Use:</span> {lifestyleHabits.drugUse ? 'Yes' : 'No'}
                </div>
                {lifestyleHabits.drugUse && (
                    <div className="pl-4 text-sm">
                        <span className="font-normal">Recreational Drug Description:</span> {lifestyleHabits.recreationalDrugDescription || 'N/A'}
                    </div>
                )}
                <div className="text-sm">
                    <span className="font-semibold">Denies All Habits:</span> {lifestyleHabits.deniesAll ? 'Yes' : 'No'}
                </div>
            </div>
        </div>
    );
};

export const PastMedicalHistory = ({ clientMedications }) => {
    const pastMedicalHistory = clientMedications?.filter(
        (item) => item.medicationName || item.dateFilled || item.notes
    ).map((item) => ({
        date: item.dateFilled ? new Date(item.dateFilled).toISOString().split("T")[0] : "N/A",
        title: item.medicationName || "Medication Record",
        treatmentName: item.genericName || item.medicationName || "Unknown",
        treatedBy: "Prescribing Doctor",
        description: `${item.dosageValue ? `${item.dosageValue} ${item.dosageUnit || ""}` : ""}${item.frequency ? `, ${item.frequency}` : ""}${item.route ? `, Route: ${item.route}` : ""}${item.duration ? `, Duration: ${item.duration}` : ""}${item.sideEffect ? `, Side Effects: ${item.sideEffect}` : ""}${item.notes ? `, Notes: ${item.notes}` : ""}`.replace(/\s+/g, " ").trim(),
    })) || [];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {pastMedicalHistory.map((item, index) => (
                <div key={index} className="border border-gray-200 bg-white p-3 flex flex-col gap-1">
                    <h6 className="font-bold text-sm text-gray-800">{item.title}</h6>
                    <span className="text-gray-500 font-normal text-xs">{item.date}</span>
                    <span className="text-gray-600 font-medium text-xs">Treatment Name: {item.treatmentName}</span>
                    <span className="text-gray-600 font-medium text-xs">Treatment By: {item.treatedBy}</span>
                    <span className="text-gray-600 font-medium text-xs">Description: {item.description}</span>
                </div>
            ))}
        </div>
    );
};

export const ChronicIllness = ({ clientHealthHistory }) => {
    const data = clientHealthHistory?.chronicIllnesses?.filter((illness) => illness.type && illness.description).map((illness) => illness.name) || [];

    const femaleData = ["Dysfunctional Uterine Bleeding", "Fibrocystic Breast Disease", "Premenstrual Syndrome (PMS)", "Polycystic Ovary Syndrome (PCOS)", "Endometriosis", "Chronic Pelvic Pain", "Menorrhagia", "Interstitial Cystitis"];
    const maleData = ["Benign Prostatic Hyperplasia (BPH)", "Prostate Cancer", "Low Testosterone (Hypogonadism)", "Erectile Dysfunction", "Male Pattern Baldness (Androgenetic Alopecia)"];

    const renderIllnessList = (items) => (
        <div className="flex flex-row items-center gap-2 md:gap-4 flex-wrap">
            {items.map((item, index) => (
                <div key={index} className="p-2 bg-white border border-gray-200">
                    <span className="text-sm text-gray-800">{item}</span>
                </div>
            ))}
        </div>
    );

    return (
        <div className="flex flex-col gap-5">
            {data.length > 0 && (
                <>
                    <span className="text-sm text-gray-900 font-bold">Chronic Illness</span>
                    {renderIllnessList(data)}
                </>
            )}
            <span className="text-sm text-gray-900 font-bold">Female Chronic Illness</span>
            {renderIllnessList(femaleData)}
            <span className="text-sm text-gray-900 font-bold">Male Chronic Illness</span>
            {renderIllnessList(maleData)}
        </div>
    );
};

export const Allergies = ({ Allergies }) => {
    const allergiesData = Allergies?.filter(allergy => allergy.allergicTo && allergy.typeOfReaction).map(allergy => ({
        allergicTo: allergy.allergicTo,
        typeOfReaction: allergy.typeOfReaction,
    })) || [];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {allergiesData.map((item, index) => (
                <div key={index} className="border border-gray-200 bg-white p-3 flex flex-col gap-1">
                    <span className="text-gray-600 text-sm font-bold">Allergic To:</span>
                    <span className="text-gray-800 text-sm">{item.allergicTo}</span>
                    <span className="text-gray-600 text-sm font-bold">Type of Reaction:</span>
                    <span className="text-gray-800 text-sm">{item.typeOfReaction}</span>
                </div>
            ))}
        </div>
    );
};

export const ChildIllness = ({ childhoodIllnesses }) => {
    const data = childhoodIllnesses?.filter(illness => illness.type && illness.description).map(illness => illness.name) || [];
    return (
        <div className="flex flex-col gap-5">
            {data.length > 0 && (
                <div className="flex flex-row items-center gap-2 md:gap-4 flex-wrap">
                    {data.map((item, index) => (
                        <div key={index} className="p-2 bg-white border border-gray-200">
                            <span className="text-sm text-gray-800">{item}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export const MajorHealthHistory = ({ clientHealthHistory }) => {
    const data = {
        surgeries: clientHealthHistory?.clientSugerys?.map((surgery) => ({
            NameAndType: `${surgery.name} (${surgery.type})`,
            DateAndYear: surgery.date,
            ResedualProblems: surgery.resedualProblems,
        })) || [],
        accidentsOrInjuries: clientHealthHistory?.clientAcidentsOrInjurys?.map((injury) => ({
            NameAndType: `${injury.name} (${injury.type})`,
            DateAndYear: injury.date,
            ResedualProblems: injury.resedualProblems,
        })) || [],
    };

    const sections = [
        { title: "Accidents or Injuries", data: data.accidentsOrInjuries },
        { title: "Surgeries", data: data.surgeries },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {sections.map((section, index) => (
                section.data.length > 0 && (
                    <div key={index} className="border border-gray-200 bg-white p-3 flex flex-col gap-2">
                        <h6 className="font-bold text-sm text-gray-900 mb-1">{section.title}</h6>
                        {section.data.map((item, idx) => (
                            <div key={idx} className="flex flex-col gap-1 text-xs border-b border-gray-200 pb-2 last:border-b-0">
                                <div className="font-bold text-gray-600">Name and Type</div>
                                <div className="text-gray-800">{item.NameAndType}</div>
                                <div className="font-bold text-gray-600">Date/Year</div>
                                <div className="text-gray-800">{item.DateAndYear}</div>
                                <div className="font-bold text-gray-600">Resedual Problems</div>
                                <div className="text-gray-800">{item.ResedualProblems}</div>
                            </div>
                        ))}
                    </div>
                )
            ))}
        </div>
    );
};

export const Immunization = ({ clientImmunizations }) => {
    const data = clientImmunizations?.filter((imm) => imm.date && imm.outcome).map((imm) => ({
        label: imm.label,
        date: imm.date,
        outcome: imm.outcome,
    })) || [];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.map((item, index) => (
                <div key={index} className="border border-gray-200 bg-white p-3 flex flex-col gap-1">
                    <h6 className="font-bold text-sm text-gray-800">{item.label}</h6>
                    <span className="text-gray-500 font-normal text-xs">{item.date}</span>
                    <span className="text-gray-600 font-medium text-xs">Outcome: {item.outcome}</span>
                </div>
            ))}
        </div>
    );
};

export const LastExaminations = ({ clientLastExaminations }) => {
    const data = clientLastExaminations || 'N/A';
    return (
        <div className="border w-full border-gray-200 bg-white p-3 flex flex-col gap-1 justify-start items-start">
            <span className="text-gray-600 text-sm">{data}</span>
        </div>
    );
};

export const WomenHealth = ({ clientWomenHealths }) => {
    const data = clientWomenHealths || 'N/A';
    return (
        <div className="border w-full border-gray-200 bg-white p-3 flex flex-col gap-1 justify-start items-start">
            <span className="text-gray-600 text-sm">{data}</span>
        </div>
    );
};

export const FamilyHistory = ({ clientFamilyHealthHistorys }) => {
    const data = clientFamilyHealthHistorys?.filter(
        (f) => f.label && f.label !== "N/A" && f.age && f.age !== "N/A" && f.healthStatus && f.healthStatus !== "N/A"
    ).map((f) => ({
        label: f.label,
        age: f.age,
        healthStatus: f.healthStatus,
    })) || [];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.map((item, index) => (
                <div key={index} className="border border-gray-200 bg-white p-3 flex flex-col gap-1">
                    <h6 className="font-bold text-sm text-gray-800">{item.label}</h6>
                    <span className="text-gray-600 font-normal text-xs">Age: {item.age}</span>
                    <span className="text-gray-600 font-medium text-xs">Health Status: {item.healthStatus}</span>
                </div>
            ))}
        </div>
    );
};

export const FunctionalAbility = () => {
    const data = ["Eating", "Cooking", "Ambulating", "Bathing", "Dressing", "Toileting"];
    return (
        <div className="flex flex-col gap-5">
            <div className="flex flex-row items-center gap-2 md:gap-4 flex-wrap">
                {data.map((item, index) => (
                    <div key={index} className="p-2 bg-white border border-gray-200">
                        <span className="text-sm text-gray-800">{item}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const HealthPromotion = () => {
    const data = {
        exercise: "Engages in moderate aerobic activity (e.g., brisk walking) 4 times per week for 30 minutes.",
        selfExamination: "Performs monthly breast self-examinations and skin checks; no abnormalities reported.",
        oralHygiene: "Brushes twice daily and flosses regularly; sees dentist biannually.",
        lastScreeningDate: "2024-11-20",
        environment: "Home environment is clean, safe, and free of fall hazards; smoke-free household."
    };
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="border border-gray-200 bg-white p-3 flex flex-col gap-1">
                <div className="flex flex-col gap-1 pb-2">
                    <span className="text-gray-600 font-bold text-sm">Exercise</span>
                    <span className="text-gray-800 text-sm">{data.exercise}</span>
                </div>
                <div className="flex flex-col gap-1 pb-2">
                    <span className="text-gray-600 font-bold text-sm">Self Examination</span>
                    <span className="text-gray-800 text-sm">{data.selfExamination}</span>
                </div>
                <div className="flex flex-col gap-1 pb-2">
                    <span className="text-gray-600 font-bold text-sm">Oral Hygiene</span>
                    <span className="text-gray-800 text-sm">{data.oralHygiene}</span>
                </div>
                <div className="flex flex-col gap-1 pb-2">
                    <span className="text-gray-600 font-bold text-sm">Last Screening Date</span>
                    <span className="text-gray-800 text-sm">{data.lastScreeningDate}</span>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-gray-600 font-bold text-sm">Environment</span>
                    <span className="text-gray-800 text-sm">{data.environment}</span>
                </div>
            </div>
        </div>
    );
};

export const SystemReview = ({ clientReviewOfSystems }) => {
    if (!clientReviewOfSystems || clientReviewOfSystems.length === 0) {
        return <div className="text-gray-500 text-sm italic">No review of systems data available.</div>;
    }

    return (
        <div className="flex flex-col gap-5">
            {clientReviewOfSystems.map((system, index) => {
                const hasValues = Array.isArray(system.clientReviewOfSystemValues) && system.clientReviewOfSystemValues.length > 0;
                const hasComment = system.comment && system.comment.trim() !== "";

                if (!hasValues && !hasComment) return null;

                return (
                    <fieldset key={index} className="border border-gray-300 p-4 w-full flex flex-col gap-4">
                        <legend className="text-sm px-2 text-gray-900 font-bold">{system.systemName}</legend>
                        {hasValues && (
                            <div className="flex flex-row items-center gap-2 md:gap-4 flex-wrap">
                                {system.clientReviewOfSystemValues.map((value, idx) => (
                                    <div key={idx} className="p-2 bg-white border border-gray-200">
                                        <span className="text-sm text-gray-800">{value.value}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                        {hasComment && (
                            <div className="flex flex-col gap-1">
                                <span className="text-sm text-gray-900 font-bold">Comment:</span>
                                <span className="text-sm text-gray-800 font-normal">{system.comment}</span>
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
        values: ["Painful intercourse", "Impotence"],
        comment: "Patient reports occasional discomfort during intercourse; no concerns expressed by partner. Referred to gynecology for further evaluation."
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="border border-gray-200 bg-white p-3 flex flex-col gap-2">
                <h6 className="font-bold text-sm pb-2 text-gray-800">Sexual Activities</h6>
                <div className="flex flex-col gap-1">
                    <span className="text-gray-600 font-bold text-xs">Currently Involved:</span>
                    <span className="text-gray-800 text-sm">{sexualActivity.currentlyInvolved}</span>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-gray-600 font-bold text-xs">Relationship Nature:</span>
                    <span className="text-gray-800 text-sm">{sexualActivity.relationshipNature}</span>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-gray-600 font-bold text-xs">Partners In Last 3 Months:</span>
                    <span className="text-gray-800 text-sm">{sexualActivity.partnersIn3Months}</span>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-gray-600 font-bold text-xs">Protects From STD:</span>
                    <span className="text-gray-800 text-sm">{sexualActivity.protectsFromSTD}</span>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-gray-600 font-bold text-xs">Protection Methods:</span>
                    <span className="text-gray-800 text-sm">{sexualActivity.protectionMethods}</span>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-gray-600 font-bold text-xs">Uses Birth Control:</span>
                    <span className="text-gray-800 text-sm">{sexualActivity.usesBirthControl}</span>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-gray-600 font-bold text-xs">Birth Control Methods:</span>
                    <span className="text-gray-800 text-sm">{sexualActivity.birthControlMethods}</span>
                </div>
            </div>
            <div className="border border-gray-200 bg-white p-3 flex flex-col gap-5">
                <h6 className="font-bold text-sm text-gray-800">Problems With Sexual Activity</h6>
                <div className="flex flex-row items-center gap-2 md:gap-4 flex-wrap">
                    {problemsWithSexualActivity.values.map((item, index) => (
                        <div key={index} className="p-2 bg-white border border-gray-200">
                            <span className="text-sm text-gray-800">{item}</span>
                        </div>
                    ))}
                </div>
                {problemsWithSexualActivity.comment && (
                    <div className="flex flex-col gap-1">
                        <span className="text-sm text-gray-900 font-bold">Comment:</span>
                        <span className="text-sm text-gray-800 font-normal">{problemsWithSexualActivity.comment}</span>
                    </div>
                )}
            </div>
        </div>
    );
};