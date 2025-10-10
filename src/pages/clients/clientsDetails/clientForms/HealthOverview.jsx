import React, { useState, useEffect, useCallback } from "react";
import { Delete, AddCircleOutline } from "@mui/icons-material"; // Using AddCircleOutline for consistency

// --- Tailwind Styling Constants (Kept from original for consistency) ---
const baseInputClasses =
    "w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out shadow-sm text-sm";
const labelClasses = "block text-sm font-medium text-gray-700 mb-1";
const deleteButtonClasses =
    "absolute top-1 right-1 p-1 text-red-500 hover:text-red-700 transition duration-150 ease-in-out rounded-full";
const addButtonClasses =
    "mt-3 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition duration-150 ease-in-out text-sm";
const errorClasses = "text-red-500 text-xs mt-1";
// -------------------------------------------------------------------

// --- Reusable Form Field Components ---

const StandardInput = ({
    label,
    name,
    value,
    onChange,
    type = "text",
    error,
    disabled = false,
    placeholder = "",
    rows = 3,
}) => (
    <div>
        <label htmlFor={name} className={labelClasses}>
            {label}
        </label>
        {type === "textarea" ? (
            <textarea
                id={name}
                name={name}
                value={value || ""}
                onChange={onChange}
                className={baseInputClasses}
                rows={rows}
                disabled={disabled}
                placeholder={placeholder}
            />
        ) : (
            <input
                id={name}
                name={name}
                type={type}
                value={value || ""}
                onChange={onChange}
                className={baseInputClasses}
                disabled={disabled}
                placeholder={placeholder}
            />
        )}
        {error && <p className={errorClasses}>{error}</p>}
    </div>
);

const StandardSelect = ({
    label,
    name,
    value,
    onChange,
    options = [], // Array of { value: "", label: "" }
    error,
    disabled = false,
    placeholder = "Select an option",
}) => (
    <div>
        <label htmlFor={name} className={labelClasses}>
            {label}
        </label>
        <select
            id={name}
            name={name}
            value={value || ""}
            onChange={onChange}
            className={baseInputClasses}
            disabled={disabled}
        >
            {placeholder && (
                <option value="" disabled>
                    {placeholder}
                </option>
            )}
            {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                    {opt.label}
                </option>
            ))}
        </select>
        {error && <p className={errorClasses}>{error}</p>}
    </div>
);


const StandardCheckbox = ({ label, name, checked, onChange, disabled = false }) => (
    <div className="flex items-center">
        <input
            id={name}
            name={name}
            type="checkbox"
            checked={checked}
            onChange={onChange}
            className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
            disabled={disabled}
        />
        <label htmlFor={name} className="ml-2 text-sm text-gray-700 font-medium">
            {label}
        </label>
    </div>
);

const CheckboxGroup = ({
    title,
    options,
    selectedValues,
    onChange,
    commentValue,
    onCommentChange,
}) => (
    <div className="border border-gray-200 p-4 rounded-lg bg-white mt-4">
        <h4 className="text-md font-semibold text-gray-800 mb-3">{title}</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2">
            {options.map((option) => (
                <StandardCheckbox
                    key={option.value}
                    label={option.label}
                    name={option.value}
                    checked={selectedValues.includes(option.value)}
                    onChange={(e) => {
                        const newValues = e.target.checked
                            ? [...selectedValues, option.value]
                            : selectedValues.filter((v) => v !== option.value);
                        onChange(newValues);
                    }}
                />
            ))}
        </div>
        {(commentValue !== undefined || onCommentChange) && (
            <div className="mt-4">
                <StandardInput
                    label="Comment"
                    name={`${title}-comment`}
                    type="textarea"
                    rows={2}
                    value={commentValue}
                    onChange={onCommentChange}
                    placeholder={`Details for checked items in ${title}...`}
                />
            </div>
        )}
    </div>
);

const RadioGroup = ({ title, name, options, selectedValue, onChange }) => (
    <div className="mt-4">
        <p className={labelClasses}>{title}</p>
        <div className="flex flex-wrap gap-4 mt-1">
            {options.map((option) => (
                <div key={option.value} className="flex items-center">
                    <input
                        id={`${name}-${option.value}`}
                        name={name}
                        type="radio"
                        value={option.value}
                        checked={selectedValue === option.value}
                        onChange={() => onChange(option.value)}
                        className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                    />
                    <label
                        htmlFor={`${name}-${option.value}`}
                        className="ml-2 text-sm text-gray-700"
                    >
                        {option.label}
                    </label>
                </div>
            ))}
        </div>
    </div>
);

// --- Component Definition ---

const HealthOverview = ({ data = {}, onUpdate, errors = {} }) => {
    // Define all list constants outside the component or memoize them if they were props
    const CHRONIC_ILLNESSES = [
        "Hypertension", "Diabetes", "Asthma", "COPD", "Heart Disease", "Arthritis",
        "Cancer", "Kidney Disease", "Thyroid Disorder", "Other"
    ];

    const CHILDHOOD_ILLNESSES = [
        "Measles", "Mumps", "Rubella", "Chicken Pox", "Pertussis",
        "Influenza", "Ear infection", "Throat infection"
    ];

    const FUNCTIONAL_ABILITIES = [
        "Dressing", "Toiletting", "Bathing", "Eating", "Ambulating",
        "Shopping", "Cooking", "HouseKeeping"
    ];

    const FAMILY_PERSONAS = [
        { key: "mother", label: "Mother" },
        { key: "father", label: "Father" },
        { key: "maternalGrandmother", label: "Maternal Grandmother" },
        { key: "maternalGrandfather", label: "Maternal Grandfather" },
        { key: "paternalGrandmother", label: "Paternal Grandmother" },
        { key: "paternalGrandfather", label: "Paternal Grandfather" },
    ];

    const DEFAULT_ROS_STATE = {
        pain: false, fatigue: false, weakness: false, fever: false, problemsSleeping: false,
        unexplainedWeightChange: false, drynessSkinHair: false, intoleranceHeatCold: false,
        excessiveThirst: false, deniesAll: false, comment: ""
    };

    const ROS_FIELDS = [
        { key: 'generalSystems', title: 'General Systems', fields: [
            { id: 'pain', label: 'Pain' }, { id: 'fatigue', label: 'Fatigue' },
            { id: 'weakness', label: 'Weakness' }, { id: 'fever', label: 'Fever' },
            { id: 'problemsSleeping', label: 'Problems Sleeping' },
            { id: 'unexplainedWeightChange', label: 'Unexplained changes in weight' },
            { id: 'drynessSkinHair', label: 'Dryness of skin or Hair' },
            { id: 'intoleranceHeatCold', label: 'Intolerance of Heat/Cold' },
            { id: 'excessiveThirst', label: 'Excessive Thirst' },
            { id: 'deniesAll', label: 'Denies all the above' },
        ]},
        // ... (Define all other ROS sections similarly)
        { key: 'integumentarySystem', title: 'Integumentary System', fields: [
            { id: 'changesSkinColorTexture', label: 'Changes in skin Color/texture' },
            { id: 'excessiveBruising', label: 'Excessive bruising' },
            { id: 'itching', label: 'Itching' },
            { id: 'skinLesions', label: 'Skin lesions' },
            { id: 'soresNotHealing', label: 'Sores that do not heal' },
            { id: 'changesInMole', label: 'changes in mole' },
            { id: 'recentHairLoss', label: 'Recent hair loss' },
            { id: 'changesNailsHairTexture', label: 'changes in nails or hair texture' },
            { id: 'excessiveDiaphoresis', label: 'Excessive diaphoresis' },
            { id: 'areasOfBreakdown', label: 'Areas of breakdown' },
            { id: 'deniesAll', label: 'denies all of the above' },
        ]},
        { key: 'eyes', title: 'Eyes', fields: [
            { id: 'changesInVision', label: 'Changes in vision' },
            { id: 'discharge', label: 'Discharge' },
            { id: 'excessiveTearing', label: 'Excessive tearing' },
            { id: 'eyePain', label: 'Eye pain' },
            { id: 'sensitivityToLight', label: 'Sensitivity to light' },
            { id: 'flashingLights', label: 'Flashing lights' },
            { id: 'halosAroundLights', label: 'Halos around lights' },
            { id: 'difficultyReading', label: 'Difficulty reading' },
            { id: 'deniesAll', label: 'Denies all above' },
        ]},
        { key: 'ears', title: 'Ears', fields: [
            { id: 'earPain', label: 'Ear pain' },
            { id: 'drainage', label: 'Drainage' },
            { id: 'recurrentInfections', label: 'Recurrent infections' },
            { id: 'excessiveEarWax', label: 'Excessive ear wax' },
            { id: 'changesInHearing', label: 'Changes in hearing' },
            { id: 'ringingInEars', label: 'Ringing in ears' },
            { id: 'sensitivityToNoises', label: 'Sensitivity to noises' },
            { id: 'deniesAll', label: 'Denies all of the above' },
        ]},
        { key: 'nose', title: 'Nose, Nasopharynx, Sinuses', fields: [
            { id: 'nasalDischarge', label: 'Nasal discharge' },
            { id: 'frequentNosebleeds', label: 'Frequent nosebleeds' },
            { id: 'sneezing', label: 'Sneezing' },
            { id: 'nasalObstruction', label: 'Nasal obstruction' },
            { id: 'sinusPain', label: 'Sinus pain' },
            { id: 'postnasalDrip', label: 'Postnasal drip' },
            { id: 'changeInSmell', label: 'Change in smell' },
            { id: 'snoring', label: 'Snoring' },
            { id: 'deniesAll', label: 'Denies all of the above' },
        ]},
        { key: 'mouth', title: 'Mouth/Oropharynx', fields: [
            { id: 'soreThroat', label: 'Sore throat' },
            { id: 'soreInMouth', label: 'Sore in mouth' },
            { id: 'bleedingGums', label: 'Bleeding gums' },
            { id: 'changeInTaste', label: 'Change in taste' },
            { id: 'troubleChewing', label: 'Trouble chewing' },
            { id: 'troubleSwallowing', label: 'Trouble swallowing' },
            { id: 'changeInVoice', label: 'Change in voice' },
            { id: 'deniesAll', label: 'Denies all of the above' },
        ]},
        { key: 'neck', title: 'Neck', fields: [
            { id: 'lymphNodeEnlargement', label: 'Lymph node enlargement' },
            { id: 'swellingOrMass', label: 'Swelling or mass in neck' },
            { id: 'neckPain', label: 'Neck pain' },
            { id: 'neckStiffness', label: 'Neck stiffness' },
            { id: 'deniesAll', label: 'Denies all of the above' },
        ]},
        { key: 'breasts', title: 'Breasts', fields: [
            { id: 'pain', label: 'Pain' },
            { id: 'swelling', label: 'Swelling' },
            { id: 'lumpsOrMasses', label: 'Lumps or masses' },
            { id: 'changeInAppearance', label: 'Change in appearance' },
            { id: 'nippleDischarge', label: 'Nipple discharge' },
            { id: 'deniesAll', label: 'Denies all of the above' },
        ]},
        { key: 'respiratorySystem', title: 'Respiratory System', fields: [
            { id: 'frequentColds', label: 'Frequent colds' },
            { id: 'shortnessOfBreath', label: 'Shortness of breath' },
            { id: 'wheezing', label: 'Wheezing' },
            { id: 'painWithBreathing', label: 'Pain with breathing' },
            { id: 'cough', label: 'Cough' },
            { id: 'coughingUpBlood', label: 'Coughing up blood' },
            { id: 'nightSweats', label: 'Night sweats' },
            { id: 'homeOxygen', label: 'Home Oxygen' },
            { id: 'exposureToFumes', label: 'Exposure to noxious fumes' },
            { id: 'deniesAll', label: 'Denies all of the above' },
        ]},
        { key: 'cardiovascularSystem', title: 'Cardiovascular System', fields: [
            { id: 'chestPain', label: 'Chest pain' },
            { id: 'palpitations', label: 'Palpitations' },
            { id: 'dyspnea', label: 'Dyspnea' },
            { id: 'dyspneaDuringSleep', label: 'Dyspnea during sleep' },
            { id: 'edema', label: 'Edema' },
            { id: 'coldnessToExtremities', label: 'Coldness to extremities' },
            { id: 'discoloration', label: 'Discoloration' },
            { id: 'varicoseVeins', label: 'Varicose veins' },
            { id: 'legPainWithActivity', label: 'Leg pain with activity' },
            { id: 'paresthesia', label: 'Paresthesia' },
            { id: 'hypertension', label: 'Hypertension' },
            { id: 'heartConditions', label: 'Heart Conditions' },
            { id: 'phlebitis', label: 'Phlebitis' },
            { id: 'rheumaticFever', label: 'Rheumatic fever' },
            { id: 'deniesAll', label: 'Denies all of the above' },
        ]},
        { key: 'gastrointestinalSystem', title: 'Gastrointestinal System', fields: [
            { id: 'pain', label: 'Pain' }, { id: 'heartburn', label: 'Heartburn' },
            { id: 'nauseaVomiting', label: 'Nausea/vomiting' },
            { id: 'vomitingBlood', label: 'Vomiting blood' },
            { id: 'jaundice', label: 'Jaundice' },
            { id: 'changeInAppetite', label: 'Change in appetite' },
            { id: 'diarrhea', label: 'Diarrhea' }, { id: 'constipation', label: 'Constipation' },
            { id: 'flatus', label: 'Flatus' },
            { id: 'changeInBowelHabits', label: 'Change in bowel habits' },
            { id: 'hemorrhoids', label: 'Hemorrhoids' },
            { id: 'deniesAll', label: 'Denies all of the above' },
        ]},
        { key: 'urinarySystem', title: 'Urinary System', fields: [
            { id: 'hesitancy', label: 'Hesitancy' }, { id: 'frequency', label: 'Frequency' },
            { id: 'changeInStream', label: 'Change in stream' },
            { id: 'nocturia', label: 'Nocturia' },
            { id: 'painBurningUrination', label: 'Pain/burning with urination' },
            { id: 'flankPain', label: 'Flank pain' },
            { id: 'bloodInUrine', label: 'Blood in urine' },
            { id: 'excessiveUrinaryVolume', label: 'Excessive urinary volume' },
            { id: 'decreasedUrinaryVolume', label: 'Decreased urinary volume' },
            { id: 'deniesAll', label: 'Denies all of the above' },
        ]},
        { key: 'musculoskeletalSystem', title: 'Musculoskeletal System', fields: [
            { id: 'musclePain', label: 'Muscle pain' }, { id: 'weakness', label: 'Weakness' },
            { id: 'jointSwelling', label: 'Joint swelling' },
            { id: 'jointPain', label: 'Joint pain' }, { id: 'stiffness', label: 'Stiffness' },
            { id: 'limitationRangeMotion', label: 'Limitations in range of motion' },
            { id: 'limitationMobility', label: 'Limitations in mobility' },
            { id: 'backPain', label: 'Back pain' },
            { id: 'tendonLigamentStrain', label: 'Tendon, ligament, muscle pain or strain' },
            { id: 'deniesAll', label: 'Denies all of the above' },
        ]},
        { key: 'neurologicSystem', title: 'Neurologic System', fields: [
            { id: 'pain', label: 'Pain' }, { id: 'seizures', label: 'Seizures' },
            { id: 'fainting', label: 'Fainting' },
            { id: 'changesInCognition', label: 'Changes in cognition' },
            { id: 'changesInMemory', label: 'Changes in memory' },
            { id: 'problemsCoordinationMovement', label: 'Problems with coordination/movement' },
            { id: 'tremor', label: 'Tremor' }, { id: 'spasms', label: 'Spasms' },
            { id: 'changesInSensation', label: 'Changes in sensation' },
            { id: 'dizzinessBlackouts', label: 'Dizziness or blackouts' },
            { id: 'tinglingNumbnessWeakness', label: 'Tingling/numbness/weakness' },
            { id: 'headaches', label: 'Headaches' },
            { id: 'historyOfStroke', label: 'History of stroke, residual effects, paralysis' },
            { id: 'changesInVision', label: 'Changes in vision' },
            { id: 'headInjury', label: 'Head injury' },
            { id: 'deniesAll', label: 'Denies all of the above' },
        ]},
        { key: 'reproductiveSystem', title: 'Reproductive System', fields: [
            { id: 'lesions', label: 'Lesions' }, { id: 'discharge', label: 'Discharge' },
            { id: 'painOrMasses', label: 'Pain or masses' },
            { id: 'deniesAll', label: 'Denies all of the above' },
        ]},
    ];

    // Initialize state with all new fields
    const [overview, setOverview] = useState(() => ({
        // General
        reasonForSeekingHomeCare: data.reasonForSeekingHomeCare || "",
        presentingHealthStatus: data.presentingHealthStatus || "",
        chronicIllnesses: data.chronicIllnesses || [], // array of selected strings
        
        // Allergies
        allergies: data.allergies || [],
        
        // Past Medical History (Replaced clientMedicalHistorys)
        medicalHistory: data.medicalHistory || [],
        
        // Childhood Illnesses (Selected from a list)
        childhoodIllnesses: data.childhoodIllnesses || [], // array of selected strings

        // Major Health History (Separate from the repeatable medicalHistory)
        majorHealthHistory: {
            nameAndType: data.majorHealthHistory?.nameAndType || "",
            dateOrYear: data.majorHealthHistory?.dateOrYear || "",
            residualProblems: data.majorHealthHistory?.residualProblems || "",
            previousMedicalCondition: data.majorHealthHistory?.previousMedicalCondition || "",
        },
        accidentsOrInjuries: data.accidentsOrInjuries || [],
        hospitalizations: data.hospitalizations || [],
        surgeries: data.surgeries || [],

        // Immunizations
        immunisations: data.immunisations || [],

        // Last Examinations
        lastExaminations: {
            lastPhysicalDate: data.lastExaminations?.lastPhysicalDate || "",
            lastVisionDate: data.lastExaminations?.lastVisionDate || "",
            lastDentalDate: data.lastExaminations?.lastDentalDate || "",
            lastPhysicalOutcome: data.lastExaminations?.lastPhysicalOutcome || "",
            lastVisionOutcome: data.lastExaminations?.lastVisionOutcome || "",
            lastDentalOutcome: data.lastExaminations?.lastDentalOutcome || "",
            otherDescription: data.lastExaminations?.otherDescription || "",
        },

        // Women Only
        womenOnly: {
            lastMenstrualPeriod: data.womenOnly?.lastMenstrualPeriod || "",
            lastPregnancyDate: data.womenOnly?.lastPregnancyDate || "",
            lastPapSmearDate: data.womenOnly?.lastPapSmearDate || "",
        },

        // Family History
        familyHistory: {
            ...FAMILY_PERSONAS.reduce((acc, p) => {
                acc[p.key] = data.familyHistory?.[p.key] || {
                    age: "",
                    currentHealth: "", // A&W, Deceased, UmK
                    chronicProblem: "",
                    causeOfDeath: "", // only if deceased
                };
                return acc;
            }, {}),
            maternalAuntsUncles: data.familyHistory?.maternalAuntsUncles || [],
            paternalAuntsUncles: data.familyHistory?.paternalAuntsUncles || [],
            siblings: data.familyHistory?.siblings || [
                { type: "Sister 1", age: "", currentHealth: "", chronicProblem: "" },
                { type: "Sister 2", age: "", currentHealth: "", chronicProblem: "" },
                { type: "Sister 3", age: "", currentHealth: "", chronicProblem: "" },
                { type: "Brother 1", age: "", currentHealth: "", chronicProblem: "" },
                { type: "Brother 2", age: "", currentHealth: "", chronicProblem: "" },
                { type: "Brother 3", age: "", currentHealth: "", chronicProblem: "" },
            ],
        },

        // Personal and Psychological History
        personalPsychological: {
            familySocialRelationships: data.personalPsychological?.familySocialRelationships || "",
            functionalAbility: data.personalPsychological?.functionalAbility || FUNCTIONAL_ABILITIES.reduce((acc, key) => ({ ...acc, [key]: "I" }), {}), // I: Independent, A: Assisted, D: Dependent
        },

        // Personal Habits (Renamed from lifestyleHabits and expanded)
        personalHabits: {
            tobaccoMarijuanaUse: data.personalHabits?.tobaccoMarijuanaUse || "No", // Yes/No
            packsPerDay: data.personalHabits?.packsPerDay || "",
            yearsSmoked: data.personalHabits?.yearsSmoked || "",
            alcoholIntake: data.personalHabits?.alcoholIntake || "No", // Yes/No
            drinksPerDay: data.personalHabits?.drinksPerDay || "",
            recreationalDrugUse: data.personalHabits?.recreationalDrugUse || "No", // Yes/No
            recreationalDrugDescription: data.personalHabits?.recreationalDrugDescription || "",
            deniesAll: data.personalHabits?.deniesAll || false,
        },

        // Health Promotion
        healthPromotion: {
            exercise: data.healthPromotion?.exercise || "", // type/frequency
            selfExamination: data.healthPromotion?.selfExamination || "", // type/frequency
            oralHygienepractice: data.healthPromotion?.oralHygienepractice || "", // frequency
            lastScreeningDate: data.healthPromotion?.lastScreeningDate || "", // blood pressure, prostrate, breast, glucose
        },

        // Environment
        environment: data.environment || "", // include living and work environment

        // Review of Systems (ROS) - Map all systems to their state
        reviewOfSystems: ROS_FIELDS.reduce((acc, ros) => {
            acc[ros.key] = data.reviewOfSystems?.[ros.key] || {
                ...ros.fields.reduce((fAcc, f) => ({ ...fAcc, [f.id]: false }), {}),
                comment: ""
            };
            return acc;
        }, {}),

        // Sexual Activity (Separate structure)
        sexualActivity: {
            inRelationship: data.sexualActivity?.inRelationship || "No", // Yes/No
            natureOfRelationship: data.sexualActivity?.natureOfRelationship || "",
            partnersLast3Months: data.sexualActivity?.partnersLast3Months || "",
            protectFromSTD: data.sexualActivity?.protectFromSTD || "No", // Yes/No
            stdMethodUsed: data.sexualActivity?.stdMethodUsed || "",
            useBirthControl: data.sexualActivity?.useBirthControl || "No", // Yes/No
            bcMethodUsed: data.sexualActivity?.bcMethodUsed || "",
            problems: {
                painfulIntercourse: false,
                changeInSexDrive: false,
                infertility: false,
                impotence: false,
                deniesAll: false,
                comment: "",
                ...data.sexualActivity?.problems
            },
        },

        // Female ROS specific
        femaleROS: {
            painDuringMenses: data.femaleROS?.painDuringMenses || false,
            heavyBleeding: data.femaleROS?.heavyBleeding || false,
            noMenses: data.femaleROS?.noMenses || false,
            comment: data.femaleROS?.comment || "",
        }
    }));

    // Re-run onUpdate only when overview changes (if onUpdate is provided)
    /* useEffect(() => {
        if (onUpdate) {
            onUpdate(overview);
        }
    }, [overview, onUpdate]); */


    // --- Generic Utility Handlers ---

    // Helper to update top-level fields
    const updateField = useCallback((field, value) => {
        setOverview((prev) => ({ ...prev, [field]: value }));
    }, []);

    // Helper to update nested fields (e.g., lastExaminations)
    const updateNestedField = useCallback((parent, field, value) => {
        setOverview((prev) => ({
            ...prev,
            [parent]: { ...prev[parent], [field]: value },
        }));
    }, []);

    // Helper for updating nested fields that are arrays of objects (e.g., allergies, immunizations)
    const handleArrayChange = useCallback((key, index, field, value) => {
        setOverview((prev) => {
            const updatedArray = [...prev[key]];
            updatedArray[index] = { ...updatedArray[index], [field]: value };
            return { ...prev, [key]: updatedArray };
        });
    }, []);

    const handleAddItem = useCallback((key, defaultItem) => {
        setOverview((prev) => ({
            ...prev,
            [key]: [...prev[key], defaultItem],
        }));
    }, []);

    const handleRemoveItem = useCallback((key, index) => {
        setOverview((prev) => ({
            ...prev,
            [key]: prev[key].filter((_, i) => i !== index),
        }));
    }, []);

    // Helper for updating Checkbox groups (like Chronic Illnesses, Childhood Illnesses)
    const handleCheckboxGroupChange = useCallback((key, value) => {
        setOverview((prev) => ({ ...prev, [key]: value }));
    }, []);

    // Helper for updating Functional Ability
    const handleFunctionalAbilityChange = useCallback((key, value) => {
        setOverview((prev) => ({
            ...prev,
            personalPsychological: {
                ...prev.personalPsychological,
                functionalAbility: {
                    ...prev.personalPsychological.functionalAbility,
                    [key]: value,
                },
            },
        }));
    }, []);
    
    // Helper for updating Family History for fixed members (Mother, Father, etc.)
    const handleFixedFamilyHistoryChange = useCallback((personKey, field, value) => {
        setOverview((prev) => ({
            ...prev,
            familyHistory: {
                ...prev.familyHistory,
                [personKey]: { ...prev.familyHistory[personKey], [field]: value },
            },
        }));
    }, []);

    // Helper for updating ROS sections
    const handleROSChange = useCallback((systemKey, field, value) => {
        setOverview((prev) => ({
            ...prev,
            reviewOfSystems: {
                ...prev.reviewOfSystems,
                [systemKey]: {
                    ...prev.reviewOfSystems[systemKey],
                    [field]: value,
                },
            },
        }));
    }, []);


    // --- Default Structures for Repeatable Fields ---
    const defaultAllergy = { allergicTo: "", typeOfReaction: "" };
    const defaultMedicalHistory = { date: "", title: "", treatmentName: "", treatedBy: "", description: "" };
    const defaultAccident = { nameAndType: "", dateOrYear: "", residualProblems: "" };
    const defaultHospitalization = { nameAndType: "", dateOrYear: "", residualProblems: "" };
    const defaultSurgery = { nameAndType: "", dateOrYear: "", residualProblems: "" };
    const defaultImmunisation = { immunization: "", dates: "", outcome: "" };


    // --- JSX Rendering Functions for Sections ---

    const renderRepeatableSection = (
        key,
        title,
        defaultItem,
        fieldsConfig
    ) => (
        <div className="mt-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 border-t pt-4">
                {title}
            </h3>
            <div className="space-y-4">
                {overview[key].map((item, i) => (
                    <fieldset
                        key={i}
                        className="border p-4 rounded-xl relative bg-gray-50/50"
                    >
                        <legend className="text-sm font-semibold px-2">
                            Record {i + 1}
                        </legend>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {fieldsConfig.map((field, idx) => (
                                <StandardInput
                                    key={idx}
                                    label={field.label}
                                    name={`${field.name}-${i}`}
                                    type={field.type}
                                    value={item[field.name]}
                                    onChange={(e) =>
                                        handleArrayChange(key, i, field.name, e.target.value)
                                    }
                                />
                            ))}
                        </div>
                        <button
                            type="button"
                            onClick={() => handleRemoveItem(key, i)}
                            className={deleteButtonClasses}
                            title={`Remove ${title.slice(0, -1)} Record`}
                        >
                            <Delete fontSize="small" />
                        </button>
                    </fieldset>
                ))}
            </div>

            <button
                type="button"
                className={addButtonClasses}
                onClick={() => handleAddItem(key, defaultItem)}
            >
                <AddCircleOutline className="mr-1 h-5 w-5" /> + Add {title.slice(0, -1)}
            </button>
        </div>
    );

    const renderFamilyHistoryRow = (personKey, label) => {
        const persona = overview.familyHistory[personKey];
        const isDeceased = persona.currentHealth === "Deceased";
        const isUmk = persona.currentHealth === "UmK";

        return (
            <div className="grid grid-cols-6 gap-4 border-b border-gray-100 py-3 items-center">
                <span className="text-sm font-medium text-gray-700">{label}</span>
                <StandardInput
                    label="Age"
                    name={`${personKey}-age`}
                    type="number"
                    rows={1}
                    value={persona.age}
                    onChange={(e) =>
                        handleFixedFamilyHistoryChange(personKey, "age", e.target.value)
                    }
                    disabled={isUmk}
                    placeholder="Age"
                />
                <StandardSelect
                    label="Health Status"
                    name={`${personKey}-status`}
                    value={persona.currentHealth}
                    onChange={(e) => {
                        const newStatus = e.target.value;
                        handleFixedFamilyHistoryChange(personKey, "currentHealth", newStatus);
                        if (newStatus !== "Deceased") {
                            handleFixedFamilyHistoryChange(personKey, "causeOfDeath", "");
                        }
                        if (newStatus === "UmK" || newStatus === "A&W") {
                             handleFixedFamilyHistoryChange(personKey, "chronicProblem", "");
                        }
                    }}
                    options={[
                        { value: "", label: "Select" },
                        { value: "A&W", label: "A&W (Alive & Well)" },
                        { value: "Deceased", label: "Deceased" },
                        { value: "UmK", label: "Unknown (UmK)" },
                        { value: "Chronic Problem", label: "Chronic Problem" },
                    ]}
                />
                <StandardInput
                    label="Cause of Death"
                    name={`${personKey}-cod`}
                    rows={1}
                    value={persona.causeOfDeath}
                    onChange={(e) =>
                        handleFixedFamilyHistoryChange(
                            personKey,
                            "causeOfDeath",
                            e.target.value
                        )
                    }
                    disabled={!isDeceased}
                    placeholder="Cause of Death"
                />
                 <div className="col-span-2">
                    <StandardInput
                        label="Chronic Problem (Describe)"
                        name={`${personKey}-chronic`}
                        rows={1}
                        value={persona.chronicProblem}
                        onChange={(e) =>
                            handleFixedFamilyHistoryChange(
                                personKey,
                                "chronicProblem",
                                e.target.value
                            )
                        }
                        disabled={isUmk || persona.currentHealth === "A&W"}
                        placeholder="e.g., Hypertension, Diabetes"
                    />
                </div>
            </div>
        );
    };

    const renderFunctionalAbilitySection = () => (
        <div className="mt-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 border-t pt-4">
                Functional Ability
            </h3>
            <p className="text-sm text-gray-600 mb-4">
                Indicate ability to independently perform following self-care activities: I=Independent, A=Assisted, D=Dependent
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {FUNCTIONAL_ABILITIES.map(ability => (
                    <RadioGroup
                        key={ability}
                        title={ability}
                        name={ability}
                        options={[
                            { value: "I", label: "Independent (I)" },
                            { value: "A", label: "Assisted (A)" },
                            { value: "D", label: "Dependent (D)" }
                        ]}
                        selectedValue={overview.personalPsychological.functionalAbility[ability]}
                        onChange={(value) => handleFunctionalAbilityChange(ability, value)}
                    />
                ))}
            </div>
        </div>
    );

    const renderReviewOfSystems = () => (
        <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4 text-indigo-700 border-t pt-4">
                Review of Systems (ROS)
            </h2>
            <p className="text-sm text-gray-600 mb-4">
                Check all that apply and provide a brief comment for any checked items.
            </p>
            {ROS_FIELDS.map(ros => (
                <div key={ros.key} className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">{ros.title}</h4>
                    <div className="border border-gray-200 p-4 rounded-lg bg-white/70">
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {ros.fields.map(field => (
                                <StandardCheckbox
                                    key={field.id}
                                    label={field.label}
                                    name={`${ros.key}-${field.id}`}
                                    checked={overview.reviewOfSystems[ros.key][field.id]}
                                    onChange={(e) =>
                                        handleROSChange(ros.key, field.id, e.target.checked)
                                    }
                                />
                            ))}
                        </div>
                        <div className="mt-4">
                            <StandardInput
                                label="Comment"
                                name={`${ros.key}-comment`}
                                type="textarea"
                                rows={2}
                                value={overview.reviewOfSystems[ros.key].comment}
                                onChange={(e) =>
                                    handleROSChange(ros.key, "comment", e.target.value)
                                }
                                placeholder={`Details for checked items in ${ros.title}...`}
                            />
                        </div>
                        {/* Special Checkboxes (Integumentary and Respiratory Sytem specific questions) */}
                        {ros.key === 'integumentarySystem' && (
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <StandardInput
                                    label="Do you use sunscreen?"
                                    name="sunscreen"
                                    value={overview.reviewOfSystems.integumentarySystem.sunscreen || ""}
                                    onChange={(e) => handleROSChange('integumentarySystem', 'sunscreen', e.target.value)}
                                    rows={1}
                                />
                                <StandardInput
                                    label="How much sun exposure do you experience?"
                                    name="sunExposure"
                                    value={overview.reviewOfSystems.integumentarySystem.sunExposure || ""}
                                    onChange={(e) => handleROSChange('integumentarySystem', 'sunExposure', e.target.value)}
                                    rows={1}
                                />
                            </div>
                        )}
                        {ros.key === 'respiratorySystem' && (
                             <StandardInput
                                label="Sputum Production (Color, Consistency, Amount)"
                                name="sputumProduction"
                                type="textarea"
                                rows={2}
                                value={overview.reviewOfSystems.respiratorySystem.sputumProduction || ""}
                                onChange={(e) => handleROSChange('respiratorySystem', 'sputumProduction', e.target.value)}
                            />
                        )}
                        {ros.key === 'eyes' && (
                            <div className="mt-4">
                                <RadioGroup
                                    title="Do you wear corrective lenses?"
                                    name="correctiveLenses"
                                    options={[{ value: 'No', label: 'No' }, { value: 'Eye glasses', label: 'Eye glasses' }, { value: 'Contact lenses', label: 'Contact lenses' }]}
                                    selectedValue={overview.reviewOfSystems.eyes.correctiveLenses || 'No'}
                                    onChange={(value) => handleROSChange('eyes', 'correctiveLenses', value)}
                                />
                            </div>
                        )}
                        {ros.key === 'ears' && (
                            <div className="mt-4">
                                <RadioGroup
                                    title="Use of hearing device?"
                                    name="hearingDevice"
                                    options={[{ value: 'No', label: 'No' }, { value: 'Yes', label: 'Yes' }]}
                                    selectedValue={overview.reviewOfSystems.ears.hearingDevice || 'No'}
                                    onChange={(value) => handleROSChange('ears', 'hearingDevice', value)}
                                />
                            </div>
                        )}
                        {ros.key === 'mouth' && (
                            <div className="mt-4">
                                <RadioGroup
                                    title="Dental prosthesis?"
                                    name="dentalProsthesis"
                                    options={[{ value: 'No', label: 'No' }, { value: 'Yes', label: 'Yes' }]}
                                    selectedValue={overview.reviewOfSystems.mouth.dentalProsthesis || 'No'}
                                    onChange={(value) => handleROSChange('mouth', 'dentalProsthesis', value)}
                                />
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );


    return (
        <section className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 space-y-8">
            <h1 className="text-3xl font-extrabold mb-6 text-indigo-800 border-b pb-4">
                Client Comprehensive Health History Assessment
            </h1>

            {/* General Health Info */}
            <div>
                <h2 className="text-2xl font-bold mb-4 text-indigo-700">General Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <StandardInput
                        label="Reason for Seeking Home Care"
                        name="reasonForSeekingHomeCare"
                        type="textarea"
                        value={overview.reasonForSeekingHomeCare}
                        onChange={(e) => updateField("reasonForSeekingHomeCare", e.target.value)}
                        error={errors?.reasonForSeekingHomeCare}
                    />
                    <StandardInput
                        label="Presenting Health Status"
                        name="presentingHealthStatus"
                        type="textarea"
                        value={overview.presentingHealthStatus}
                        onChange={(e) => updateField("presentingHealthStatus", e.target.value)}
                        error={errors?.presentingHealthStatus}
                    />
                </div>
            </div>

            {/* Chronic Illnesses */}
            <CheckboxGroup
                title="Chronic Illnesses (Check all that apply)"
                options={CHRONIC_ILLNESSES.map(i => ({ label: i, value: i }))}
                selectedValues={overview.chronicIllnesses}
                onChange={(v) => handleCheckboxGroupChange("chronicIllnesses", v)}
            />

            {/* Allergies */}
            {renderRepeatableSection(
                "allergies",
                "Allergies to medicine/Food/medical products/others",
                defaultAllergy,
                [
                    { label: "Allergic To", name: "allergicTo", type: "text" },
                    { label: "Type of reaction", name: "typeOfReaction", type: "text" },
                ]
            )}

            {/* Past Medical History (Detailed Records) */}
            {renderRepeatableSection(
                "medicalHistory",
                "Past Medical History Records",
                defaultMedicalHistory,
                [
                    { label: "Date", name: "date", type: "date" },
                    { label: "Title", name: "title", type: "text" },
                    { label: "Treatment Name", name: "treatmentName", type: "text" },
                    { label: "Treated By", name: "treatedBy", type: "text" },
                    { label: "Description", name: "description", type: "textarea", span: 2 },
                ]
            )}

            {/* Childhood Illnesses */}
            <CheckboxGroup
                title="Childhood Illnesses (Check all that apply)"
                options={CHILDHOOD_ILLNESSES.map(i => ({ label: i, value: i }))}
                selectedValues={overview.childhoodIllnesses}
                onChange={(v) => handleCheckboxGroupChange("childhoodIllnesses", v)}
            />

            {/* Major Health History */}
            <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 border-t pt-4">
                    Major Health History / Previous Medical Condition
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <StandardInput
                        label="Name and Type (Condition/Problem)"
                        name="majorNameType"
                        value={overview.majorHealthHistory.nameAndType}
                        onChange={(e) => updateNestedField('majorHealthHistory', 'nameAndType', e.target.value)}
                    />
                    <StandardInput
                        label="Date/year"
                        name="majorDateYear"
                        type="text"
                        value={overview.majorHealthHistory.dateOrYear}
                        onChange={(e) => updateNestedField('majorHealthHistory', 'dateOrYear', e.target.value)}
                    />
                    <div className="col-span-1 sm:col-span-2">
                        <StandardInput
                            label="Residual Problems"
                            name="majorResidual"
                            type="textarea"
                            value={overview.majorHealthHistory.residualProblems}
                            onChange={(e) => updateNestedField('majorHealthHistory', 'residualProblems', e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Accidents / Injuries */}
            {renderRepeatableSection(
                "accidentsOrInjuries",
                "Accidents / Injuries",
                defaultAccident,
                [
                    { label: "Name and Type", name: "nameAndType", type: "text" },
                    { label: "Date/year", name: "dateOrYear", type: "text" },
                    { label: "Residual Problems", name: "residualProblems", type: "textarea" },
                ]
            )}

            {/* Previous Hospitalization */}
            {renderRepeatableSection(
                "hospitalizations",
                "Previous Hospitalizations",
                defaultHospitalization,
                [
                    { label: "Name and Type", name: "nameAndType", type: "text" },
                    { label: "Date/year", name: "dateOrYear", type: "text" },
                    { label: "Residual Problems", name: "residualProblems", type: "textarea" },
                ]
            )}

            {/* Surgeries */}
            {renderRepeatableSection(
                "surgeries",
                "Surgeries",
                defaultSurgery,
                [
                    { label: "Name and Type", name: "nameAndType", type: "text" },
                    { label: "Date/year", name: "dateOrYear", type: "text" },
                    { label: "Residual Problems", name: "residualProblems", type: "textarea" },
                ]
            )}

            {/* Immunisations Records */}
            {renderRepeatableSection(
                "immunisations",
                "Immunisations Records",
                defaultImmunisation,
                [
                    { label: "Immunization", name: "immunization", type: "text" },
                    { label: "Date/s", name: "dates", type: "date" },
                    { label: "Outcome", name: "outcome", type: "text" },
                ]
            )}

            {/* Last Examination Dates */}
            <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 border-t pt-4">
                    Last Examinations
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StandardInput
                        label="Last Physical Date"
                        name="lastPhysicalDate"
                        type="date"
                        value={overview.lastExaminations.lastPhysicalDate}
                        onChange={(e) => updateNestedField('lastExaminations', 'lastPhysicalDate', e.target.value)}
                    />
                    <StandardInput
                        label="Last Physical Outcome"
                        name="lastPhysicalOutcome"
                        value={overview.lastExaminations.lastPhysicalOutcome}
                        onChange={(e) => updateNestedField('lastExaminations', 'lastPhysicalOutcome', e.target.value)}
                    />
                    <StandardInput
                        label="Last Vision Date"
                        name="lastVisionDate"
                        type="date"
                        value={overview.lastExaminations.lastVisionDate}
                        onChange={(e) => updateNestedField('lastExaminations', 'lastVisionDate', e.target.value)}
                    />
                    <StandardInput
                        label="Last Vision Outcome"
                        name="lastVisionOutcome"
                        value={overview.lastExaminations.lastVisionOutcome}
                        onChange={(e) => updateNestedField('lastExaminations', 'lastVisionOutcome', e.target.value)}
                    />
                    <StandardInput
                        label="Last Dental Date"
                        name="lastDentalDate"
                        type="date"
                        value={overview.lastExaminations.lastDentalDate}
                        onChange={(e) => updateNestedField('lastExaminations', 'lastDentalDate', e.target.value)}
                    />
                    <StandardInput
                        label="Last Dental Outcome"
                        name="lastDentalOutcome"
                        value={overview.lastExaminations.lastDentalOutcome}
                        onChange={(e) => updateNestedField('lastExaminations', 'lastDentalOutcome', e.target.value)}
                    />
                    <div className="col-span-2">
                        <StandardInput
                            label="Other Examination (describe)"
                            name="otherDescription"
                            type="textarea"
                            rows={2}
                            value={overview.lastExaminations.otherDescription}
                            onChange={(e) => updateNestedField('lastExaminations', 'otherDescription', e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Women Only */}
            <div className="mt-8 p-4 border border-pink-300 rounded-lg bg-pink-50/50">
                <h3 className="text-xl font-semibold mb-4 text-pink-700">Women Only</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <StandardInput
                        label="Last Menstrual Period (LMP)"
                        name="lmp"
                        type="date"
                        value={overview.womenOnly.lastMenstrualPeriod}
                        onChange={(e) => updateNestedField('womenOnly', 'lastMenstrualPeriod', e.target.value)}
                    />
                    <StandardInput
                        label="Last Pregnancy (Date/Year)"
                        name="lastPregnancy"
                        type="text"
                        value={overview.womenOnly.lastPregnancyDate}
                        onChange={(e) => updateNestedField('womenOnly', 'lastPregnancyDate', e.target.value)}
                    />
                    <StandardInput
                        label="Last Pap Smear (Date/Year)"
                        name="lastPapSmear"
                        type="text"
                        value={overview.womenOnly.lastPapSmearDate}
                        onChange={(e) => updateNestedField('womenOnly', 'lastPapSmearDate', e.target.value)}
                    />
                </div>
            </div>

            {/* Family History */}
            <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4 text-indigo-700 border-t pt-4">
                    Family History
                </h2>
                <p className="text-sm text-gray-600 mb-4">
                    Indicate age and current health. If deceased, indicate age and cause of death. (A&W = alive and well, UmK = Unknown)
                </p>
                <div className="border border-gray-200 p-4 rounded-lg bg-gray-50/50">
                    <div className="grid grid-cols-6 gap-4 font-bold text-sm text-indigo-600 border-b pb-2 mb-2">
                        <span>Person</span>
                        <span>Age</span>
                        <span>Current Health</span>
                        <span>Cause of Death</span>
                        <span className="col-span-2">Chronic Problem (describe)</span>
                    </div>
                    {FAMILY_PERSONAS.map(p => renderFamilyHistoryRow(p.key, p.label))}
                </div>
            </div>

            {/* Personal and Psychological History */}
            <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4 text-indigo-700 border-t pt-4">
                    Personal and Psychological History
                </h2>
                <StandardInput
                    label="Family/ Social Relationships (significant others)"
                    name="familySocialRelationships"
                    type="textarea"
                    rows={3}
                    value={overview.personalPsychological.familySocialRelationships}
                    onChange={(e) => updateNestedField('personalPsychological', 'familySocialRelationships', e.target.value)}
                />
            </div>
            {renderFunctionalAbilitySection()}

            {/* Personal Habits */}
            <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4 text-indigo-700 border-t pt-4">
                    Personal Habits
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Tobacco/Marijuana Use */}
                    <RadioGroup
                        title="Tobacco/Marijuana use"
                        name="tobaccoUse"
                        options={[{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }]}
                        selectedValue={overview.personalHabits.tobaccoMarijuanaUse}
                        onChange={(v) => updateNestedField('personalHabits', 'tobaccoMarijuanaUse', v)}
                    />
                    <StandardInput
                        label="Packs Per Day"
                        name="packsPerDay"
                        type="number"
                        rows={1}
                        value={overview.personalHabits.packsPerDay}
                        onChange={(e) => updateNestedField('personalHabits', 'packsPerDay', e.target.value)}
                        disabled={overview.personalHabits.tobaccoMarijuanaUse !== 'Yes'}
                    />
                    <StandardInput
                        label="Years Smoked"
                        name="yearsSmoked"
                        type="number"
                        rows={1}
                        value={overview.personalHabits.yearsSmoked}
                        onChange={(e) => updateNestedField('personalHabits', 'yearsSmoked', e.target.value)}
                        disabled={overview.personalHabits.tobaccoMarijuanaUse !== 'Yes'}
                    />

                    {/* Alcohol Intake */}
                    <RadioGroup
                        title="Alcohol intake"
                        name="alcoholIntake"
                        options={[{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }]}
                        selectedValue={overview.personalHabits.alcoholIntake}
                        onChange={(v) => updateNestedField('personalHabits', 'alcoholIntake', v)}
                    />
                    <StandardInput
                        label="Drinks per day"
                        name="drinksPerDay"
                        type="number"
                        rows={1}
                        value={overview.personalHabits.drinksPerDay}
                        onChange={(e) => updateNestedField('personalHabits', 'drinksPerDay', e.target.value)}
                        disabled={overview.personalHabits.alcoholIntake !== 'Yes'}
                    />

                    {/* Recreational Drug Use */}
                    <RadioGroup
                        title="Recreational drug use:"
                        name="recreationalDrugUse"
                        options={[{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }]}
                        selectedValue={overview.personalHabits.recreationalDrugUse}
                        onChange={(v) => updateNestedField('personalHabits', 'recreationalDrugUse', v)}
                    />
                    <div className="md:col-span-2">
                        <StandardInput
                            label="Describe Recreational Drug Use"
                            name="recreationalDrugDescription"
                            type="text"
                            rows={1}
                            value={overview.personalHabits.recreationalDrugDescription}
                            onChange={(e) => updateNestedField('personalHabits', 'recreationalDrugDescription', e.target.value)}
                            disabled={overview.personalHabits.recreationalDrugUse !== 'Yes'}
                        />
                    </div>
                </div>
                <div className="mt-4">
                    <StandardCheckbox
                        label="Deny use of any above"
                        name="denyAllHabits"
                        checked={overview.personalHabits.deniesAll}
                        onChange={(e) => updateNestedField('personalHabits', 'deniesAll', e.target.checked)}
                    />
                </div>
            </div>

            {/* Health Promotion */}
            <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 border-t pt-4">
                    Health Promotion
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StandardInput
                        label="Exercise (type/frequency):"
                        name="exercise"
                        rows={1}
                        value={overview.healthPromotion.exercise}
                        onChange={(e) => updateNestedField('healthPromotion', 'exercise', e.target.value)}
                    />
                    <StandardInput
                        label="Self-examination (type/frequency):"
                        name="selfExamination"
                        rows={1}
                        value={overview.healthPromotion.selfExamination}
                        onChange={(e) => updateNestedField('healthPromotion', 'selfExamination', e.target.value)}
                    />
                    <StandardInput
                        label="Oral hygine practice (frequency of brushing/flossing)"
                        name="oralHygienepractice"
                        rows={1}
                        value={overview.healthPromotion.oralHygienepractice}
                        onChange={(e) => updateNestedField('healthPromotion', 'oralHygienepractice', e.target.value)}
                    />
                    <StandardInput
                        label="Date of last screening examination (blood pressure, prostrate, breast, glucose)"
                        name="lastScreeningDate"
                        type="date"
                        rows={1}
                        value={overview.healthPromotion.lastScreeningDate}
                        onChange={(e) => updateNestedField('healthPromotion', 'lastScreeningDate', e.target.value)}
                    />
                </div>
            </div>

            {/* Environment */}
            <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 border-t pt-4">
                    Environment
                </h3>
                <StandardInput
                    label="Environment (include living and work environment)"
                    name="environment"
                    type="textarea"
                    rows={3}
                    value={overview.environment}
                    onChange={(e) => updateField('environment', e.target.value)}
                />
            </div>

            {/* Review of Systems (ROS) */}
            {renderReviewOfSystems()}

            {/* Females ROS specific (following Reproductive System) */}
            <div className="mt-8 p-4 border border-pink-300 rounded-lg bg-pink-50/50">
                <h3 className="text-xl font-semibold mb-4 text-pink-700">Females (ROS Specific)</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <StandardCheckbox
                        label="Pain during menses"
                        name="painDuringMenses"
                        checked={overview.femaleROS.painDuringMenses}
                        onChange={(e) => updateNestedField('femaleROS', 'painDuringMenses', e.target.checked)}
                    />
                    <StandardCheckbox
                        label="Heavy bleeding or prolonged menses"
                        name="heavyBleeding"
                        checked={overview.femaleROS.heavyBleeding}
                        onChange={(e) => updateNestedField('femaleROS', 'heavyBleeding', e.target.checked)}
                    />
                    <StandardCheckbox
                        label="No menses"
                        name="noMenses"
                        checked={overview.femaleROS.noMenses}
                        onChange={(e) => updateNestedField('femaleROS', 'noMenses', e.target.checked)}
                    />
                </div>
                <div className="mt-4">
                    <StandardInput
                        label="Comment"
                        name="femaleROSComment"
                        type="textarea"
                        rows={2}
                        value={overview.femaleROS.comment}
                        onChange={(e) => updateNestedField('femaleROS', 'comment', e.target.value)}
                        placeholder="Comment on female ROS issues..."
                    />
                </div>
            </div>

            {/* Sexual Activity */}
            <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4 text-indigo-700 border-t pt-4">
                    Sexual Activity
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <RadioGroup
                        title="Are you currently involved in sexual relationship(s)?"
                        name="inRelationship"
                        options={[{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }]}
                        selectedValue={overview.sexualActivity.inRelationship}
                        onChange={(v) => updateNestedField('sexualActivity', 'inRelationship', v)}
                    />
                    <StandardInput
                        label="If yes, what is the nature of relationship(s)?"
                        name="natureOfRelationship"
                        rows={1}
                        value={overview.sexualActivity.natureOfRelationship}
                        onChange={(e) => updateNestedField('sexualActivity', 'natureOfRelationship', e.target.value)}
                        disabled={overview.sexualActivity.inRelationship !== 'Yes'}
                    />
                    <StandardInput
                        label="Number of sexual partners in the last 3 months?"
                        name="partnersLast3Months"
                        type="number"
                        rows={1}
                        value={overview.sexualActivity.partnersLast3Months}
                        onChange={(e) => updateNestedField('sexualActivity', 'partnersLast3Months', e.target.value)}
                        disabled={overview.sexualActivity.inRelationship !== 'Yes'}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <RadioGroup
                        title="Do you protect yourself from sexually transmitted diseases (STD)?"
                        name="protectFromSTD"
                        options={[{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }]}
                        selectedValue={overview.sexualActivity.protectFromSTD}
                        onChange={(v) => updateNestedField('sexualActivity', 'protectFromSTD', v)}
                    />
                    <StandardInput
                        label="If yes, method(s) used?"
                        name="stdMethodUsed"
                        rows={1}
                        value={overview.sexualActivity.stdMethodUsed}
                        onChange={(e) => updateNestedField('sexualActivity', 'stdMethodUsed', e.target.value)}
                        disabled={overview.sexualActivity.protectFromSTD !== 'Yes'}
                    />
                    <RadioGroup
                        title="Do you use birth control?"
                        name="useBirthControl"
                        options={[{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }]}
                        selectedValue={overview.sexualActivity.useBirthControl}
                        onChange={(v) => updateNestedField('sexualActivity', 'useBirthControl', v)}
                    />
                    <StandardInput
                        label="If yes, method(s) used?"
                        name="bcMethodUsed"
                        rows={1}
                        value={overview.sexualActivity.bcMethodUsed}
                        onChange={(e) => updateNestedField('sexualActivity', 'bcMethodUsed', e.target.value)}
                        disabled={overview.sexualActivity.useBirthControl !== 'Yes'}
                    />
                </div>

                <div className="mt-4">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Problems with Sexual Activity (Check all that apply)</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <StandardCheckbox
                            label="Painful intercourse"
                            name="painfulIntercourse"
                            checked={overview.sexualActivity.problems.painfulIntercourse}
                            onChange={(e) => updateNestedField('sexualActivity', 'problems', { ...overview.sexualActivity.problems, painfulIntercourse: e.target.checked })}
                        />
                        <StandardCheckbox
                            label="Change in sex drive"
                            name="changeInSexDrive"
                            checked={overview.sexualActivity.problems.changeInSexDrive}
                            onChange={(e) => updateNestedField('sexualActivity', 'problems', { ...overview.sexualActivity.problems, changeInSexDrive: e.target.checked })}
                        />
                        <StandardCheckbox
                            label="Infertility"
                            name="infertility"
                            checked={overview.sexualActivity.problems.infertility}
                            onChange={(e) => updateNestedField('sexualActivity', 'problems', { ...overview.sexualActivity.problems, infertility: e.target.checked })}
                        />
                        <StandardCheckbox
                            label="Impotence"
                            name="impotence"
                            checked={overview.sexualActivity.problems.impotence}
                            onChange={(e) => updateNestedField('sexualActivity', 'problems', { ...overview.sexualActivity.problems, impotence: e.target.checked })}
                        />
                        <StandardCheckbox
                            label="Denies all of the above"
                            name="deniesAllSexualProblems"
                            checked={overview.sexualActivity.problems.deniesAll}
                            onChange={(e) => updateNestedField('sexualActivity', 'problems', { ...overview.sexualActivity.problems, deniesAll: e.target.checked })}
                        />
                    </div>
                    <div className="mt-4">
                        <StandardInput
                            label="Comment"
                            name="sexualActivityComment"
                            type="textarea"
                            rows={2}
                            value={overview.sexualActivity.problems.comment}
                            onChange={(e) => updateNestedField('sexualActivity', 'problems', { ...overview.sexualActivity.problems, comment: e.target.value })}
                            placeholder="Comment on sexual activity problems..."
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HealthOverview;