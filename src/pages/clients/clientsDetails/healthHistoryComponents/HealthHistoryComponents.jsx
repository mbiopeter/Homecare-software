import React from 'react';

export const ReasonForSeekingHomeCare = () => {
    return (
        <div className=" w-150 flex  flex-row gap-5  ">
            <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="Patient profile"
            className="w-20 h-20 rounded-full object-cover border-2 border-gray-300"/>
            <div className="relative bg-gray-200  text-gray-800 p-4 rounded-tr-xl rounded-br-xl rounded-bl-xl">
                    <p className="text-base leading-relaxed">
                        I recently had surgery and need assistance with wound care, medication management, and physical therapy during my recovery. Home care allows me to heal in a familiar, comfortable environment while receiving the professional support I need.
                    </p>
            </div>
        </div>
    );
};

export const PresentingHealthStatus = () => {
    return(
        <div className=" w-150 flex  flex-row gap-5  ">
            <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="Patient profile"
            className="w-20 h-20 rounded-full object-cover border-2 border-gray-300"/>
            <div className="relative bg-gray-200  text-gray-800 p-4 rounded-tr-xl rounded-br-xl rounded-bl-xl">
                    <p className="text-base leading-relaxed">
                        I'm currently in stable condition and recovering well. Vital signs are within normal ranges, and I'm following my medication and physical therapy schedule as directed. Overall, my progress has been steady and positive.
                    </p>
            </div>
        </div>
    )
}
export const PersonalHabits = () => {
    const lifestyleHabits = {
        tobaccoUse: true,
        packsPerDay: "1",
        yearsSmoked: "2",
        alcoholIntake: false,
        drinksPerDay: "",
        drugUse: false,
        recreationalDrugDescription: "",
        deniesAll: false,
    };
    
    return (
        <div className="max-w-md  bg-white font-sans text-gray-800">
            <h2 className="text-xl font-semibold mb-4">Personal Lifestyle Habits</h2>
            <div className="mb-2">
                <span className="font-semibold">Tobacco Use:</span> {lifestyleHabits.tobaccoUse ? 'Yes' : 'No'}
            </div>
            {lifestyleHabits.tobaccoUse && (
                <>
                    <div className="mb-2">
                        <span className="font-semibold">Packs per Day:</span> {lifestyleHabits.packsPerDay}
                    </div>
                    <div className="mb-2">
                        
                    </div>
                </>
            )}
            <div className="mb-2">
                <span className="font-semibold">Alcohol Intake:</span> {lifestyleHabits.alcoholIntake ? 'Yes' : 'No'}
                </div>
                {lifestyleHabits.alcoholIntake && (
                <div className="mb-2">
                    <span className="font-semibold">Drinks per Day:</span> {lifestyleHabits.drinksPerDay || 'N/A'}
                </div>
                )}
                <div className="mb-2">
                <span className="font-semibold">Drug Use:</span> {lifestyleHabits.drugUse ? 'Yes' : 'No'}
            </div>
            {lifestyleHabits.drugUse && (
                <div className="mb-2">
                    <span className="font-semibold">Recreational Drug Description:</span> {lifestyleHabits.recreationalDrugDescription || 'N/A'}
                </div>
            )}
            <div>
                <span className="font-semibold">Denies All Habits:</span> {lifestyleHabits.deniesAll ? 'Yes' : 'No'}
            </div>
        </div>
    );
};

export const PastMedicalHistory = () => {
    const pastmedicalHistory = [
    {
        "date": "2025-01-10",
        "title": "Initial Examination",
        "treatmentName": "General Health Check",
        "treatedBy": "Dr. Emily Carter",
        "description": "Comprehensive examination conducted, including vitals and patient history intake."
    },
    {
        "date": "2025-01-17",
        "title": "Dental Cleaning",
        "treatmentName": "Prophylaxis",
        "treatedBy": "Dr. Jacob Smith",
        "description": "Routine dental cleaning and polish performed. Advised regular flossing."
    },
    {
        "date": "2025-01-24",
        "title": "Vision Screening",
        "treatmentName": "Eye Exam",
        "treatedBy": "Dr. Nina Patel",
        "description": "Patient underwent visual acuity and eye pressure test. Prescription updated."
    },
    {
        "date": "2025-02-01",
        "title": "Vaccination Appointment",
        "treatmentName": "Influenza Vaccine",
        "treatedBy": "Nurse Laura Davis",
        "description": "Administered annual flu shot. No adverse reactions reported."
    },
    {
        "date": "2025-02-14",
        "title": "Dermatology Visit",
        "treatmentName": "Skin Evaluation",
        "treatedBy": "Dr. Kevin Tran",
        "description": "Examined skin rash on arms. Prescribed topical corticosteroid cream."
    },
    {
        "date": "2025-03-03",
        "title": "Chiropractic Session",
        "treatmentName": "Spinal Adjustment",
        "treatedBy": "Dr. Rachel Young",
        "description": "Performed spinal alignment and stretching for lower back pain."
    },
    {
        "date": "2025-03-15",
        "title": "ENT Check-up",
        "treatmentName": "Sinus Treatment",
        "treatedBy": "Dr. Omar Malik",
        "description": "Investigated chronic nasal congestion. Scheduled allergy testing."
    },
    {
        "date": "2025-03-28",
        "title": "Mental Health Appointment",
        "treatmentName": "Therapy Session",
        "treatedBy": "Dr. Angela Roberts",
        "description": "Discussed stress management techniques and coping mechanisms."
    },
    {
        "date": "2025-04-10",
        "title": "Cardiology Consultation",
        "treatmentName": "ECG Test",
        "treatedBy": "Dr. Steven Hall",
        "description": "Performed electrocardiogram. No arrhythmias detected."
    },
    {
        "date": "2025-04-22",
        "title": "Orthopedic Follow-up",
        "treatmentName": "Knee Pain Evaluation",
        "treatedBy": "Dr. Megan Lewis",
        "description": "Assessed mobility issues. Recommended MRI and referred to physical therapy."
    },
    {
        "date": "2025-05-05",
        "title": "Nutrition Counseling",
        "treatmentName": "Diet Plan Review",
        "treatedBy": "Dietitian John Kim",
        "description": "Reviewed food diary. Suggested adjustments for weight loss goals."
    },
    {
        "date": "2025-05-12",
        "title": "Physical Therapy Session",
        "treatmentName": "Post-surgery Rehab",
        "treatedBy": "Therapist Lisa Nguyen",
        "description": "Guided patient through mobility and strength exercises. Improvement observed."
    }
    ]
    return(
        <div className='grid grid-cols-3 gap-5'>
            {pastmedicalHistory.map((item) => (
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

export const ChronicIllness = () => {
    const data = [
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
    ]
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
            <span className='text-[14px] text-gray-700 font-bold'>Chronic Illness</span>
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

export const Allergies = () => {
    const allergiesData = [
    {
        "allergicTo": "Peanuts",
        "typeOfReaction": "Anaphylaxis"
    },
    {
        "allergicTo": "Shellfish",
        "typeOfReaction": "Swelling of lips and throat"
    },
    {
        "allergicTo": "Penicillin",
        "typeOfReaction": "Rash and itching"
    },
    {
        "allergicTo": "Pollen",
        "typeOfReaction": "Sneezing and watery eyes"
    },
    {
        "allergicTo": "Latex",
        "typeOfReaction": "Skin rash and hives"
    },
    {
        "allergicTo": "Dust mites",
        "typeOfReaction": "Nasal congestion and coughing"
    },
    {
        "allergicTo": "Bee stings",
        "typeOfReaction": "Swelling and difficulty breathing"
    },
    {
        "allergicTo": "Milk",
        "typeOfReaction": "Abdominal cramps and diarrhea"
    },
    {
        "allergicTo": "Eggs",
        "typeOfReaction": "Skin rashes and vomiting"
    },
    {
        "allergicTo": "Soy",
        "typeOfReaction": "Hives and wheezing"
    },
    {
        "allergicTo": "Tree nuts (e.g., almonds, walnuts)",
        "typeOfReaction": "Swelling and difficulty breathing"
    },
    {
        "allergicTo": "Wheat",
        "typeOfReaction": "Rash and digestive discomfort"
    },
    {
        "allergicTo": "Cat dander",
        "typeOfReaction": "Sneezing and itchy eyes"
    },
    {
        "allergicTo": "Mold",
        "typeOfReaction": "Respiratory irritation"
    },
    {
        "allergicTo": "Aspirin",
        "typeOfReaction": "Hives and shortness of breath"
    },
    {
        "allergicTo": "Ibuprofen",
        "typeOfReaction": "Skin rash and stomach upset"
    },
    {
        "allergicTo": "Nickel (jewelry)",
        "typeOfReaction": "Skin redness and itching"
    },
    {
        "allergicTo": "Fragrances",
        "typeOfReaction": "Headache and skin irritation"
    },
    {
        "allergicTo": "Chlorine",
        "typeOfReaction": "Eye irritation and coughing"
    },
    {
        "allergicTo": "Red dye #40",
        "typeOfReaction": "Hyperactivity and skin rash"
    }
    ]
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

export const ChildIllness = () => {
    const data = [
        "Chickenpox",
        "Hand, Foot, and Mouth Disease",
        "Croup",
        "Ear Infections",
        "Common Cold",
        "Influenza (Flu)",
        "Respiratory Syncytial Virus (RSV)",
        "Roseola",
        "Strep Throat",
        "Fifth Disease (Parvovirus B19)",
        "Whooping Cough (Pertussis)",
        "Gastroenteritis (Stomach Flu)"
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
export const MajorHealthHistory = () => {
    const data = {
        previousMedicalconditionOrProblem: {
        NameAndType: "Asthma (Chronic Respiratory Condition)",
        DateAndYear: "Diagnosed in March 2015",
        ResedualProblems:
            "Occasional wheezing and need for inhaler during cold weather or physical exertion",
        },
        acidentsOrInjuries: {
        NameAndType: "Fractured Right Arm (Playground Fall)",
        DateAndYear: "June 2018",
        ResedualProblems: "Mild stiffness during heavy lifting",
        },
        previousHospitalization: {
        NameAndType: "Severe Dehydration from Gastroenteritis",
        DateAndYear: "August 2020",
        ResedualProblems: "None",
        },
        sugeries: {
        NameAndType: "Appendectomy (Appendix Removal)",
        DateAndYear: "October 2022",
        ResedualProblems: "Slight scar at incision site",
        },
    };

    const sections = [
        {
            title: "Previous Medical Condition / Problem",
            data: data.previousMedicalconditionOrProblem,
        },
        {
            title: "Accidents or Injuries",
            data: data.acidentsOrInjuries,
        },
        {
            title: "Previous Hospitalization",
            data: data.previousHospitalization,
        },
        {
            title: "Surgeries",
            data: data.sugeries,
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-5">
            {sections.map((section, index) => (
                <div key={index} className="border border-gray-200 shadow-md p-3 rounded-sm flex flex-col gap-1 justify-start items-start">
                    <h6 className="font-[700] text-sm text-gray-700">{section.title}</h6>
                    <span className="text-gray-500 font-bold text-[12px]">Name and Type</span>
                    <span className="text-gray-500 font-normal text-[12px]">{section.data.NameAndType}</span>
                    <span className="text-gray-500 font-bold text-[12px]">Date/Year</span>
                    <span className="text-gray-500 font-[500] text-[12px]">{section.data.DateAndYear}</span>
                    <span className="text-gray-500 font-bold text-[12px]">Resedual Problems</span>
                    <span className="text-gray-500 font-[500] text-[12px]">{section.data.ResedualProblems}</span>
                </div>
            ))}
        </div>
    );
};

export const Immunization = () => {
    const data = [
        {
            "label": "Diphtheria",
            "date": "2021-03-15",
            "outcome": "Vaccination completed successfully without any side effects."
        },
        {
            "label": "Pertusis",
            "date": "2021-03-15",
            "outcome": "Vaccine administered as scheduled; no adverse reactions observed."
        },
        {
            "label": "Tetanus",
            "date": "2021-03-15",
            "outcome": "Dose received and tolerated well by the patient."
        },
        {
            "label": "Inactivated poliomyclitis(IPV)",
            "date": "2021-04-12",
            "outcome": "Immunization completed; patient responded normally."
        },
        {
            "label": "Haemophilus influenza type b (Hib)",
            "date": "2021-04-12",
            "outcome": "Vaccine administered without complications."
        },
        {
            "label": "Hepatitis B",
            "date": "2021-01-20",
            "outcome": "Initial and booster doses given; no side effects reported."
        },
        {
            "label": "Meningococcal conjugate vaccine (MCV)",
            "date": "2022-06-10",
            "outcome": "Immunization provided protection as expected; no issues noted."
        },
        {
            "label": "Pneumococcal",
            "date": "2021-05-05",
            "outcome": "Vaccination performed successfully with normal recovery."
        },
        {
            "label": "Measles, mumps, rubella (MMR)",
            "date": "2022-02-18",
            "outcome": "Single-dose vaccination completed; immunity confirmed."
        },
        {
            "label": "Varicella",
            "date": "2022-02-18",
            "outcome": "Patient received vaccine and showed no side effects."
        },
        {
            "label": "Influenza vaccine",
            "date": "2023-10-01",
            "outcome": "Seasonal flu shot given; no adverse events reported."
        },
        {
            "label": "Hepatitis A",
            "date": "2022-01-25",
            "outcome": "Vaccination completed with normal post-vaccination response."
        },
        {
            "label": "Human papillomavirus(HPV)",
            "date": "2023-07-12",
            "outcome": "All recommended doses administered successfully; no complications."
        }
    ]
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

