import { useState, useEffect,useCallback, createContext, useContext  } from "react";
import { ArrowDownTrayIcon, ArrowPathIcon, PlusIcon, ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";
import { RetroModal } from "../../../../components/RetroModal";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";  // 👈 important
// Context for form state
const FormContext = createContext();
const useFormData = (initialData) => {
    const [formData, setFormData] = useState(initialData || {});

    const handleChange = useCallback((section, field, value) => {
        setFormData((prev) => {
            if (!section) return { ...prev, [field]: value };
            return {
                ...prev,
                [section]: {
                    ...(prev[section] || {}),
                    [field]: value,
                },
            };
        });
    }, []);

    return { formData, setFormData, handleChange };
};

const CategorySection = ({ title, children }) => (
    <div className="border mb-3">
        <div className="border-b p-2 table-background-color">
            <h2 className="text-[14px] font-semibold text-black">{title}</h2>
        </div>
        <div className="p-2">{children}</div>
    </div>
);

const DetailItem = ({ label, section = null, field = null, textarea = false, select=false, options=[] }) => {
    const { formData, handleChange, isEditing } = useContext(FormContext);

    const inputValue = section
        ? formData?.[section]?.[field] ?? ""
        : formData?.[field] ?? "";

    const handleInput = (e) => handleChange(section, field, e.target.value);

    return (
        <div className="flex flex-row gap-5 mb-2">
            <div className="w-1/3">
                <span className="text-black font-bold text-[12px]">{label}</span>
            </div>
            <div className="flex-1 w-3/4">
                {isEditing ? (
                    textarea ? (
                        <textarea
                            className="retro-input w-full text-[12px]"
                            value={inputValue}
                            onChange={handleInput}
                            rows={3}
                        />
                    ) :select ? (
                        <select value={inputValue} onChange={handleInput} className='retro-input w-full text-[12px]'>
                            {options.map((item, index) => (
                                <option key={index} value={item}>{item}</option>
                            ))}
                        </select>
                    ):(
                        <input
                            className="retro-input w-full text-[12px]"
                            value={inputValue}
                            onChange={handleInput}
                        />
                    )
                ) : (
                    <span className="text-black text-[12px] whitespace-pre-wrap">
                        {inputValue || "—"}
                    </span>
                )}
            </div>
        </div>
    );
};

export const ViewRefillsModal  = ({ setShowViewRefills, showViewRefills, details }) => {
    const [isEditing, setIsEditing] = useState(false);
    const { formData, setFormData, handleChange } = useFormData({});

    // initialize only when modal opens
    useEffect(() => {
        if (showViewRefills) {
            setFormData(details ? JSON.parse(JSON.stringify(details)) : {});
        }
    }, [showViewRefills, details, setFormData]);

    const handleClose = () => setShowViewRefills(false);

    const handlePrint = () => {
        const doc = new jsPDF("p", "pt", "a4");
        const now = new Date();
        const timestamp = now.toISOString().slice(0, 16).replace("T", " ");

        const drawHeader = () => {
            doc.setFillColor(5, 90, 70);
            doc.rect(0, 0, doc.internal.pageSize.width, 36, "F");

            doc.setFontSize(14);
            doc.setTextColor(255, 255, 255);
            doc.text("ClockInCare: Medication  Fax", 36, 24);

            doc.setFontSize(10);
            doc.text(timestamp, doc.internal.pageSize.width - 36, 24, {
                align: "right",
            });

            doc.setTextColor(0, 0, 0);
        };

        drawHeader();

        const disclaimer = [
            "Faxed prescriptions are accepted at pharmacist’s discretion and per federal/state regulations.",
            "For controlled substances, use EPCS or other permitted methods.",
            "• This fax contains confidential patient information (PHI). If you are not the intended recipient,",
            "  please contact the sender and destroy all copies.",
            "• For Schedule II controlled substances, electronic prescribing (EPCS) or a valid written",
            "  prescription is required per federal regulations."
        ];

        const commonOpts = {
            theme: "grid",
            styles: { fontSize: 10, cellPadding: 6 },
        };

        autoTable(doc, {
            ...commonOpts,
            startY: 70,
            head: [["To", "Fax", "From", "Phone", "Date", "Pages", "Re"]],
            body: [[
                formData?.pharmacy?.name || "",
                formData?.pharmacy?.fax || formData?.pharmacy?.phone || "",
                formData?.fromName || "ClockInCare Family Practice",
                formData?.fromPhone || "(555) 123-4567",
                now.toISOString().slice(0, 10),
                "2",
                `Medication order for ${formData?.client?.fullName || ""}`.trim()
            ]],
        });

        // ✅ Patient Info (vertical / row layout)
        const patient = formData?.client || {
            fullName: "John Doe",
            dateOfBirth: "1985-06-15",
            sex: "Male",
            weight: "78kg",
            address: "123 Main St, Springfield, USA",
            phone: "(555) 987-6543",
        };
        const allergies = formData?.allergies?.length
            ? formData.allergies.join(", ")
            : "None";

        autoTable(doc, {
            ...commonOpts,
            startY: doc.lastAutoTable.finalY + 14,
            head: [["Patient Information", ""]],
            body: [
                ["Full Name", patient.fullName],
                ["Date of Birth", patient.dateOfBirth],
                ["Sex", patient.sex],
                ["Weight", patient.weight],
                ["Address", patient.address],
                ["Phone", patient.phone],
                ["Allergies", allergies],
            ],
        });

        // Prescriber
        autoTable(doc, {
            ...commonOpts,
            startY: doc.lastAutoTable.finalY + 12,
            head: [["Prescriber"]],
            body: [[
                `Name: ${formData?.prescriber?.name || ""}\n` +
                `NPI: ${formData?.prescriber?.npi || ""}\n` +
                `DEA: ${formData?.prescriber?.dea || ""}\n` +
                `Phone: ${formData?.prescriber?.phone || ""}\n` +
                `Address: ${formData?.prescriber?.address || ""}`
            ]],
        });

        // Pharmacy
        autoTable(doc, {
            ...commonOpts,
            startY: doc.lastAutoTable.finalY + 12,
            head: [["Pharmacy"]],
            body: [[
                `Name: ${formData?.pharmacy?.name || ""}\n` +
                `NCPDP: ${formData?.pharmacy?.ncpdp || ""}\n` +
                `Phone: ${formData?.pharmacy?.phone || ""}\n` +
                `Address: ${formData?.pharmacy?.address || ""}`
            ]],
        });

        // Medication
        autoTable(doc, {
            ...commonOpts,
            startY: doc.lastAutoTable.finalY + 20,
            head: [["Product", "SIG / Notes", "Date/Times"]],
            body: [[
                `${formData?.medicationName || ""} ${
                    formData?.dosageValue
                        ? `— ${formData.dosageValue}${formData.dosageUnit || ""}`
                        : ""
                }`,
                formData?.additionalInstructions || "",
                `${formData?.dateFilled || ""} ${formData?.time || ""}`,
            ]],
        });

        autoTable(doc, {
            ...commonOpts,
            startY: doc.lastAutoTable.finalY + 10,
            head: [["Medication Details", ""]],
            body: [
                ["RxCUI", formData?.rxCUI || ""],
                ["NDC", formData?.ndc || ""],
                ["Dose", formData?.dosageValue ? `${formData.dosageValue} ${formData.dosageUnit || ""}` : ""],
                ["Route", formData?.route || ""],
                ["Frequency", formData?.frequency || ""],
                ["Times", formData?.times || ""],
                ["Instructions", formData?.additionalInstructions || ""],
                ["Side Effects", formData?.sideEffects || ""],
                ["Notes", formData?.notes || ""],
            ],
        });

        // Dispensing
        autoTable(doc, {
            ...commonOpts,
            startY: doc.lastAutoTable.finalY + 12,
            head: [["Dispensing"]],
            body: [[
                `Quantity: ${formData?.dispensing?.quantityToDispense || ""}\n` +
                `Days' supply: ${formData?.dispensing?.daysSupply || ""}\n` +
                `Refills: ${formData?.dispensing?.refills || ""}\n` +
                `DAW: ${formData?.dispensing?.daw || ""}\n` +
                `Schedule: ${formData?.dispensing?.controlledSchedule || ""}\n` +
                `Note: ${formData?.dispensing?.noteToPharmacist || ""}`
            ]],
        });

        // ✅ Footer & signature stay on SAME PAGE
        const sigY = doc.lastAutoTable.finalY + 40;
        doc.setFontSize(10);
        doc.setTextColor(0, 0, 0);
        doc.text("Prescriber signature", 80, sigY);
        doc.text("Date", 360, sigY);
        doc.text("______________________________", 60, sigY + 18);
        doc.text("____/____/______", 360, sigY + 18);

        const disclaimerY = sigY + 50;
        doc.setFontSize(8);
        doc.setTextColor(80);
        disclaimer.forEach((line, i) => {
            doc.text(line, 36, disclaimerY + i * 12);
        });

        doc.save(
            `${(formData?.medicationName || "rx").replace(/\s+/g, "")}.pdf`
        );
    };

    return (
        <RetroModal
            open={showViewRefills}
            onClose={handleClose}
            isEditing={isEditing}
            onPrint={handlePrint}
            onEdit={() => setIsEditing((prev) => !prev)}
            title="Refills">
            <FormContext.Provider value={{formData, handleChange, isEditing }}>
                {/* Content sections */}
                <div className="flex flex-col gap-3 p-2">
                    {/* Prescriber */}
                    <CategorySection title="Prescriber">
                        <DetailItem label="Name" section="prescriber" field="name" select={true} options={[
                            "Dr. Jane Smith",
                            "Dr. John Doe",
                            "Dr. Amina Patel",
                            "Dr. Samuel Johnson"
                        ]} />
                        <DetailItem label="NPI" section="prescriber" field="npi" />
                        <DetailItem label="DEA" section="prescriber" field="dea" />
                        <DetailItem label="Phone" section="prescriber" field="phone" />
                        <DetailItem label="Address" section="prescriber" field="address" textarea />
                    </CategorySection>

                    {/* Pharmacy */}
                    <CategorySection title="Pharmacy">
                        <DetailItem label="Name" section="pharmacy" field="name" select={true} options={['HealthPlus Pharmacy','CityCare Pharmacy','GoodHealth Pharmacy','Community Pharmacy']} />
                        <DetailItem label="NCPDP" section="pharmacy" field="ncpdp" />
                        <DetailItem label="Phone" section="pharmacy" field="phone" />
                        <DetailItem label="Address" section="pharmacy" field="address" textarea />
                    </CategorySection>

                    {/* Medication */}
                    <CategorySection title="Medication">
                        <DetailItem label="Medication Name" field="medicationName" />
                        <DetailItem label="Generic Name" field="genericName" />
                        <DetailItem label="Date Filled" field="dateFilled" />
                        <DetailItem label="Date Discontinued" field="dateDiscontinued" />
                        <DetailItem label="Frequency" field="frequency" />
                        <DetailItem label="Times" field="times" />
                        <DetailItem label="Route" field="route" />
                        <DetailItem label="Additional Instructions" field="additionalInstructions" textarea />
                        <DetailItem label="Side Effects" field="sideEffects" textarea />
                        <DetailItem label="Notes" field="notes" textarea />
                        <DetailItem label="RxCUI" field="rxCUI" />
                        <DetailItem label="NDC" field="ndc" />
                    </CategorySection>

                    {/* Dispensing */}
                    <CategorySection title="Dispensing">
                        <DetailItem label="Quantity" section="dispensing" field="quantityToDispense" />
                        <DetailItem label="Days' Supply" section="dispensing" field="daysSupply" />
                        <DetailItem label="Refills" section="dispensing" field="refills" />
                        <DetailItem label="DAW" section="dispensing" field="daw" select={true} options={[
                            '0 — No product selection indicated',
                            '1 — Substitution not allowed by prescriber',
                            '2 — Substitution allowed, patient requested product dispensed',
                            '3 — Substitution allowed, pharmacist selected product dispensed',
                            '4 — Substitution allowed, generic drug not in stock',
                            '5 — Substitution allowed, brand drug dispensed as generic',
                            '6 — Override',
                            '7 — Substitution not allowed, brand mandated',
                            '8 — Substitution allowed, generic not available',
                            '9 — Other'
                        ]}/>
                        <DetailItem label="Controlled Schedule" section="dispensing" field="controlledSchedule" select={true} options={[
                            'Not controlled',
                            'Schedule II',
                            'Schedule IV',
                            'Schedule V'
                        ]} />
                        <DetailItem label="Note to Pharmacist" section="dispensing" field="noteToPharmacist" textarea />
                    </CategorySection>
                </div>
            </FormContext.Provider>
        </RetroModal>
    );
};

export const RefillHistory = () => {
    const dummyMeds = [
        {
            medicationName: "Amoxicillin",
            genericName: "Amoxicillin",
            dateFilled: "2025-09-01",
            dateDiscontinued: null,
            frequency: "Take 1 tablet twice daily",
            route: "Oral",
            enterPrescription: true,
            dispensing: {
                quantityToDispense: "30 tablets",
                daysSupply: "15",
                refills: "2",
                daw: "0 — No product selection indicated",
                controlledSchedule: "Not controlled",
                noteToPharmacist: "Take with full glass of water",
            },
            prescriber: {
                name: "Dr. Jane Smith",
                npi: "1234567893",
                dea: "AB1234563",
                phone: "(555) 123-4567",
                address: "456 Clinic Rd, Springfield, NY 12345",
            },
            pharmacy: {
                name: "Good Health Pharmacy",
                ncpdp: "9876543",
                phone: "(555) 555-1234",
                address: "100 Pharmacy Blvd, Springfield, NY 12345",
            },
            status: "Paid",
        },
        {
            medicationName: "Ibuprofen",
            genericName: "Ibuprofen",
            dateFilled: "2025-08-15",
            dateDiscontinued: "2025-09-10",
            frequency: "Take as needed for pain",
            route: "Oral",
            enterPrescription: false,
            dispensing: {
                quantityToDispense: "20 tablets",
                daysSupply: "10",
                refills: "0",
                daw: "0 — No product selection indicated",
                controlledSchedule: "Not controlled",
                noteToPharmacist: null,
            },
            prescriber: {
                name: "Dr. John Doe",
                npi: "9876543210",
                dea: "CD7890123",
                phone: "(555) 987-6543",
                address: "789 Medical Plaza, Springfield, NY 12345",
            },
            pharmacy: {
                name: "Community Pharmacy",
                ncpdp: "2345678",
                phone: "(555) 444-5555",
                address: "200 Elm St, Springfield, NY 12345",
            },
            status: "Paid",
        },
    ];

    const [filteredRefills, setFilteredRefills] = useState(dummyMeds);
    const [selectedStatus, setSelectedStatus] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [expandedRow, setExpandedRow] = useState(null);
    const [showViewRefills, setShowViewRefills] = useState(false);
    const [details, setDetails] = useState(null);

    const statuses = ["All", ...new Set(dummyMeds.map((r) => r.status))];

    const resetFilters = () => {
        setSelectedStatus("All");
        setSearchQuery("");
        setStartDate("");
        setEndDate("");
    };

    const exportToCsv = (data) => {
        const header = [
            "medicationName",
            "dateFilled",
            "pharmacy",
            "prescriber",
            "quantityToDispense",
            "daysSupply",
            "refills",
            "daw",
            "status",
        ];
        const rows = data
            .map((r) =>
                header
                    .map((field) => {
                        if (field === "pharmacy") return `"${r.pharmacy.name}"`;
                        if (field === "prescriber") return `"${r.prescriber.name}"`;
                        if (field === "quantityToDispense")
                            return `"${r.dispensing.quantityToDispense}"`;
                        if (field === "daysSupply")
                            return `"${r.dispensing.daysSupply}"`;
                        if (field === "refills") return `"${r.dispensing.refills}"`;
                        if (field === "daw") return `"${r.dispensing.daw}"`;
                        if (field === "dateFilled") return `"${r.dateFilled}"`;
                        if (field === "medicationName") return `"${r.medicationName}"`;
                        if (field === "status") return `"${r.status}"`;
                        return `"${r[field] !== undefined ? r[field] : ""}"`;
                    })
                    .join(",")
            )
            .join("\n");
        const csvContent =
            "data:text/csv;charset=utf-8," + header.join(",") + "\n" + rows;
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "refill_history.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleShowDetails = (med) => {
        setDetails(med);
        setShowViewRefills(true);
    };

    useEffect(() => {
        let temp = [...dummyMeds];
        if (selectedStatus !== "All") {
            temp = temp.filter((r) => r.status === selectedStatus);
        }
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            temp = temp.filter(
                (r) =>
                    r.pharmacy.name.toLowerCase().includes(q) ||
                    r.medicationName.toLowerCase().includes(q) ||
                    r.genericName.toLowerCase().includes(q)
            );
        }
        if (startDate) {
            temp = temp.filter(
                (r) => new Date(r.dateFilled) >= new Date(startDate)
            );
        }
        if (endDate) {
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
            temp = temp.filter((r) => new Date(r.dateFilled) <= end);
        }
        setFilteredRefills(temp);
    }, [selectedStatus, searchQuery, startDate, endDate]);

    const totalFills = dummyMeds.length;
    const lastFill = dummyMeds[0]
        ? { date: dummyMeds[0].dateFilled, pharmacy: dummyMeds[0].pharmacy.name }
        : null;
    const nextDue = { date: "8/31/2025", overdue: 17, adherence: 74 };

    return (
        <div className="flex flex-col items-center p-4">
            <div className="w-full">
                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between p-2 mb-6 border background-color">
                    <div className="flex flex-wrap gap-4 items-center mb-4 md:mb-0">
                        <div>
                            <label className="text-[12px] font-medium text-gray-700 block">
                                Search
                            </label>
                            <input
                                type="text"
                                placeholder="Search pharmacy, product, generic..."
                                className="w-48 retro-input"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}/>
                        </div>
                        <div>
                            <label className="text-[12px] font-medium text-gray-700 block">
                                Status
                            </label>
                            <select
                                className="w-36 retro-input py-[6px]"
                                value={selectedStatus}
                                onChange={(e) => setSelectedStatus(e.target.value)}>
                                {statuses.map((s) => (
                                    <option key={s} value={s}>
                                        {s}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="text-[12px] font-medium text-gray-700 block">
                                From
                            </label>
                            <input
                                type="date"
                                className="w-36 retro-input"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}/>
                        </div>
                        <div>
                            <label className="text-[12px] font-medium text-gray-700 block">
                                To
                            </label>
                            <input
                                type="date"
                                className="w-36 retro-input"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}/>
                        </div>
                    </div>
                    <div className="flex flex-row gap-2 items-center mt-4 md:mt-0">
                        <button
                            className="text-[12px] flex flex-row items-center gap-1 py-2 retro-btn"
                            onClick={() => exportToCsv(filteredRefills)}>
                            <ArrowDownTrayIcon className="h-4 w-4 mr-1" />
                            Export CSV
                        </button>
                        <button
                            className="text-[12px] flex flex-row items-center gap-1 py-2 retro-btn"
                            onClick={resetFilters}>
                            <ArrowPathIcon className="h-4 w-4 mr-1" />
                            Reset
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 w-full">
                    <div className="p-4 background-color border">
                        <span className="text-xs font-medium text-gray-500">
                            Total fills
                        </span>
                        <span className="block text-[14px] font-bold text-gray-900 mt-1">
                            {totalFills}
                        </span>
                    </div>
                    <div className="p-4 background-color border">
                        <span className="text-xs font-medium text-gray-500">Last fill</span>
                        <span className="block text-[14px] font-bold text-gray-900 mt-1">
                            {lastFill?.date}
                        </span>
                        <span className="block text-xs text-gray-500 mt-1">
                            {lastFill?.pharmacy}
                        </span>
                    </div>
                    <div className="p-4 background-color border">
                        <span className="text-xs font-medium text-gray-500">
                            Next due (est.)
                        </span>
                        <span className="block text-[14px] font-bold text-gray-900 mt-1">
                            {nextDue.date} ({nextDue.overdue} overdue)
                        </span>
                        <span className="block text-xs text-gray-500 mt-1">
                            Adherence (MPR): {nextDue.adherence}%
                        </span>
                    </div>
                </div>

                <div className="overflow-x-auto border">
                    <table className="min-w-full divide-y divide-gray-black">
                        <thead className="table-background-color">
                            <tr>
                                <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                    Medication
                                </th>
                                <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                    Dispensed
                                </th>
                                <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                    Pharmacy
                                </th>
                                <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                    Qty / Days
                                </th>
                                <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                    DAW
                                </th>
                                <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                    Status
                                </th>
                                <th className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase whitespace-nowrap">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="background-color">
                            {filteredRefills.length > 0 ? (
                                filteredRefills.map((med, index) => (
                                    <tr
                                        key={index}
                                        className="border-b border-t border-gray-black">
                                        <td className="px-4 py-4 text-sm font-medium whitespace-nowrap">
                                            <p className="font-semibold">{med.medicationName}</p>
                                            <p className="text-xs text-gray-500">
                                                {med.genericName}
                                            </p>
                                        </td>
                                        <td className="px-4 py-4 text-sm whitespace-nowrap">{med.dateFilled}</td>
                                        <td className="px-4 py-4 text-sm whitespace-nowrap">
                                            <p className="font-semibold">{med.pharmacy.name}</p>
                                            <p className="text-xs text-gray-500">
                                                {med.pharmacy.phone}
                                            </p>
                                        </td>
                                        <td className="px-4 py-4 text-sm whitespace-nowrap">
                                            {med.dispensing.quantityToDispense} /{" "}
                                            {med.dispensing.daysSupply}d
                                        </td>
                                        <td className="px-4 py-4 text-sm whitespace-nowrap">{med.dispensing.daw}</td>
                                        <td className="px-4 py-4 text-sm font-semibold whitespace-nowrap">
                                            <span
                                                className={`px-2 py-1 rounded-[2px] text-xs ${
                                                    med.status === "Paid"
                                                        ? "bg-green-600 text-white"
                                                        : "bg-orange-600 text-white"
                                                }`}
                                            >
                                                {med.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 text-sm space-x-2 whitespace-nowrap">
                                            <button
                                                onClick={() => handleShowDetails(med)}
                                                className="dark-blue-text retro-btn"
                                            >
                                                Details
                                            </button>
                                            <button className="dark-blue-text retro-btn">
                                                Label
                                            </button>
                                            <button className="dark-blue-text retro-btn">
                                                Claim
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="px-6 py-4 text-center text-gray-500">
                                        No refills found matching filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <ViewRefillsModal
                setShowViewRefills={setShowViewRefills}
                showViewRefills={showViewRefills}
                details={details}
            />
        </div>
    );
};