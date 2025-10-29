// EnrollmentModal.jsx
import React, { useEffect, useRef, useState } from "react";
import { RetroModal } from "../../components/RetroModal";

/**
 * EnrollmentModal.jsx
 * - Self-contained port of your HTML wizard
 * - Fits inside the provided RetroModal implementation (passed as children)
 * - 6 steps: Profile & Dependents, Pick Plans, Coverage Tier, Documents, Review & Confirm, Processing
 * - Tailwind-only
 * - 4-space indentation
 *
 * Props:
 *  - isOpen (boolean)
 *  - setIsOpen (fn)
 */

const plans = {
    medical: [
        {
            id: "med_hmo",
            name: "BlueCare HMO",
            type: "HMO",
            deductible: 500,
            oop: 3500,
            pcp: "$20",
            er: "$300",
            monthly: { employee: 460, spouse: 820, child: 780, family: 1200 },
            employerPct: 0.7,
        },
        {
            id: "med_ppo",
            name: "United PPO",
            type: "PPO",
            deductible: 1000,
            oop: 5000,
            pcp: "$25",
            er: "$400",
            monthly: { employee: 520, spouse: 930, child: 880, family: 1360 },
            employerPct: 0.72,
        },
        {
            id: "med_hd",
            name: "Aetna HDHP + HSA",
            type: "HDHP",
            deductible: 1800,
            oop: 6000,
            pcp: "$35",
            er: "$500",
            monthly: { employee: 380, spouse: 700, child: 660, family: 1050 },
            employerPct: 0.75,
        },
    ],
    dental: [
        {
            id: "den_base",
            name: "Delta Dental",
            type: "PPO",
            deductible: 50,
            oop: 1500,
            pcp: "—",
            er: "—",
            monthly: { employee: 38, spouse: 60, child: 54, family: 82 },
            employerPct: 0.5,
        },
        {
            id: "den_premium",
            name: "Cigna Dental Plus",
            type: "PPO",
            deductible: 25,
            oop: 1200,
            pcp: "—",
            er: "—",
            monthly: { employee: 52, spouse: 82, child: 76, family: 110 },
            employerPct: 0.5,
        },
    ],
    vision: [
        {
            id: "vis_std",
            name: "VSP Standard",
            type: "Vision",
            deductible: 0,
            oop: 500,
            pcp: "$10 Exam",
            er: "—",
            monthly: { employee: 12, spouse: 20, child: 18, family: 28 },
            employerPct: 0.5,
        },
        {
            id: "vis_plus",
            name: "VSP Plus",
            type: "Vision",
            deductible: 0,
            oop: 400,
            pcp: "$5 Exam",
            er: "—",
            monthly: { employee: 18, spouse: 30, child: 28, family: 40 },
            employerPct: 0.5,
        },
    ],
};

const TIERS = [
    { id: "employee", label: "Employee Only" },
    { id: "spouse", label: "Employee + Spouse/DP" },
    { id: "child", label: "Employee + Child(ren)" },
    { id: "family", label: "Family" },
];

const money = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const EnrollmentModal = ({ isOpen, setIsOpen }) => {
    // Wizard states
    const [step, setStep] = useState(1);

    const [profile, setProfile] = useState({
        name: "",
        loc: "",
        sched: "Biweekly",
        eff: "",
        dependents: [],
    });

    const [chosen, setChosen] = useState({
        medical: null,
        dental: null,
        vision: null,
        tier: "employee",
    });

    const [costs, setCosts] = useState({
        monthly: 0,
        employer: 0,
        employee: 0,
        perPay: 0,
    });

    const [docs, setDocs] = useState([]);
    const [procItems, setProcItems] = useState([]);
    const [procBarPct, setProcBarPct] = useState(0);
    const [processingComplete, setProcessingComplete] = useState(false);

    // quick dependent inputs (controlled)
    const [depName, setDepName] = useState("");
    const [depRel, setDepRel] = useState("Spouse");
    const [depDob, setDepDob] = useState("");

    // file ref & timer refs
    const docInputRef = useRef(null);
    const procTimerRef = useRef(null);

    // optional sound (enable by uncommenting play functions)
    const audioCtxRef = useRef(null);
    const initAudio = () => {
        if (!audioCtxRef.current) {
            audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
        }
    };
    const playClickSound = (opts = { freq: 900, duration: 0.03 }) => {
        try {
            initAudio();
            const ctx = audioCtxRef.current;
            if (!ctx) return;
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = "sine";
            o.frequency.value = opts.freq;
            g.gain.value = 0.04;
            o.connect(g);
            g.connect(ctx.destination);
            o.start();
            g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + opts.duration);
            o.stop(ctx.currentTime + opts.duration);
        } catch (e) {
            // ignore audio errors
        }
    };
    const playTick = () => playClickSound({ freq: 1200, duration: 0.02 });

    // default effective date on first render
    useEffect(() => {
        if (!profile.eff) {
            setProfile((p) => ({ ...p, eff: new Date().toISOString().slice(0, 10) }));
        }
        // cleanup audio on unmount
        return () => {
            if (audioCtxRef.current) {
                try {
                    audioCtxRef.current.close();
                } catch {}
                audioCtxRef.current = null;
            }
        };
    }, []);

    // recompute costs when chosen or schedule changes
    useEffect(() => {
        updateCosts();
    }, [chosen, profile.sched]);

    // navigation
    const goToStep = (n) => {
        playClickSound();
        setStep(n);
    };

    const onNext = () => {
        playClickSound();
        if (step === 1) {
            // ensure eff date set like HTML
            if (!profile.eff) setProfile((p) => ({ ...p, eff: new Date().toISOString().slice(0, 10) }));
            setStep(2);
            return;
        }
        if (step === 2) {
            setStep(3);
            return;
        }
        if (step === 3) {
            setStep(4);
            return;
        }
        if (step === 4) {
            // prepare review (React already has state)
            renderReview();
            setStep(5);
            return;
        }
        if (step === 5) {
            processSubmit();
            return;
        }
        if (step === 6) {
            // close modal
            closeModal();
            return;
        }
    };

    const onBack = () => {
        playClickSound();
        setStep((s) => Math.max(1, s - 1));
    };

    // profile updates
    const updateProfileField = (field, value) => {
        setProfile((p) => ({ ...p, [field]: value }));
    };

    // dependents
    const addDependentQuick = () => {
        const name = depName.trim();
        const rel = depRel;
        const dob = depDob;
        if (!name || !dob) {
            alert("Enter name and DOB");
            return;
        }
        setProfile((p) => ({ ...p, dependents: [...p.dependents, { name, rel, dob }] }));
        setDepName("");
        setDepRel("Spouse");
        setDepDob("");
    };

    const removeDependentAt = (i) => {
        setProfile((p) => {
            const next = [...p.dependents];
            next.splice(i, 1);
            return { ...p, dependents: next };
        });
    };

    // plan selection
    const pickPlan = (cat, id) => {
        const plan = plans[cat].find((p) => p.id === id);
        setChosen((c) => ({ ...c, [cat]: plan }));
        playClickSound();
    };

    // tier selection
    const pickTier = (tierId) => {
        setChosen((c) => ({ ...c, tier: tierId }));
        playClickSound();
    };

    // docs
    const handleDocChange = (e) => {
        const files = [...e.target.files];
        setDocs(files.map((f) => ({ name: f.name, size: f.size })));
    };

    // costs
    const updateCosts = () => {
        const sched = profile.sched || "Biweekly";
        const tier = chosen.tier || "employee";
        const sel = ["medical", "dental", "vision"].map((cat) => chosen[cat]).filter(Boolean);
        let monthly = 0,
            employer = 0;
        sel.forEach((p) => {
            const prem = p?.monthly?.[tier] ?? 0;
            const er = prem * (p?.employerPct ?? 0);
            monthly += prem;
            employer += er;
        });
        const ee = Math.max(0, monthly - employer);
        const perPay = sched === "Monthly" ? ee : ee / 26;
        setCosts({ monthly, employer, employee: ee, perPay });
    };

    // review placeholder (parity with HTML)
    const renderReview = () => {
        updateCosts();
    };

    // processing
    const processSubmit = () => {
        setStep(6);
        setProcItems([]);
        setProcBarPct(0);
        setProcessingComplete(false);

        const items = [
            "Validating dependents",
            "Checking eligibility",
            "Calculating employer contribution",
            "Creating deductions",
            "Generating confirmation PDF",
            "Finalizing",
        ];

        let i = 0;
        procTimerRef.current = setInterval(() => {
            if (i < items.length) {
                setProcItems((list) => [...list, items[i]]);
                i++;
                setProcBarPct(((i / items.length) * 100) | 0);
                playTick();
            } else {
                clearInterval(procTimerRef.current);
                procTimerRef.current = null;
                setProcItems((list) => [...list, "Enrollment submitted successfully."]);
                setProcBarPct(100);
                setProcessingComplete(true);
                playClickSound();
            }
        }, 600);
    };

    // confirmation download
    const genPDFBlob = () => {
        const c = chosen;
        const k = costs;
        const text = `Open Enrollment Confirmation\n\nName: ${profile.name}\nEffective: ${profile.eff}\nSchedule: ${profile.sched}\nTier: ${TIERS.find(
            (t) => t.id === c.tier
        )?.label}\n\nMedical: ${c.medical ? c.medical.name : "Declined"}\nDental: ${
            c.dental ? c.dental.name : "Declined"
        }\nVision: ${c.vision ? c.vision.name : "Declined"}\n\nMonthly Premium: ${k.monthly.toFixed(
            2
        )}\nEmployer: ${k.employer.toFixed(2)}\nEmployee: ${k.employee.toFixed(2)}\nPer Paycheck: ${k.perPay.toFixed(2)}\n`;
        return new Blob([text], { type: "text/plain" });
    };

    const downloadConfirmation = () => {
        const blob = genPDFBlob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "open_enrollment_confirmation.txt";
        a.click();
        URL.revokeObjectURL(url);
    };

    const closeModal = () => {
        // cleanup processing timer
        if (procTimerRef.current) {
            clearInterval(procTimerRef.current);
            procTimerRef.current = null;
        }
        setProcItems([]);
        setProcBarPct(0);
        setProcessingComplete(false);
        // reset step to 1 (keep entered data by design)
        setStep(1);
        setIsOpen(false);
    };

    const selSummary = profile.dependents.length
        ? `${profile.dependents.length} dependent${profile.dependents.length > 1 ? "s" : ""}`
        : "No dependents";

    // ---------- JSX content (child of RetroModal) ----------
    return (
        <RetroModal
            open={isOpen}
            onClose={() => {
                playClickSound();
                closeModal();
            }}
            title="Open Enrollment"
            large={true}>
            <div className="w-full">

                <div className="flex">
                    {/* Steps Sidebar */}
                    <div className="p-2 table-background-color hidden md:block">
                        <ol className="text-[14px] w-50" id="steps">
                            <li>
                                <button
                                    className={`step w-full text-left px-3 py-2 ${step === 1 ? "step-active" : ""}`}
                                    onClick={() => goToStep(1)}>
                                    1. Profile & Dependents
                                </button>
                            </li>
                            <li>
                                <button
                                    className={`step w-full text-left px-3 py-2 ${step === 2 ? "step-active" : ""}`}
                                    onClick={() => goToStep(2)}>
                                    2. Pick Plans
                                </button>
                            </li>
                            <li>
                                <button
                                    className={`step w-full text-left px-3 py-2 ${step === 3 ? "step-active" : ""}`}
                                    onClick={() => goToStep(3)}>
                                    3. Coverage Tier
                                </button>
                            </li>
                            <li>
                                <button
                                    className={`step w-full text-left px-3 py-2 ${step === 4 ? "step-active" : ""}`}
                                    onClick={() => goToStep(4)}>
                                    4. Documents
                                </button>
                            </li>
                            <li>
                                <button
                                    className={`step w-full text-left px-3 py-2 ${step === 5 ? "step-active" : ""}`}
                                    onClick={() => goToStep(5)}>
                                    5. Review & Confirm
                                </button>
                            </li>
                            <li>
                                <button
                                    className={`step w-full text-left px-3 py-2 ${step === 6 ? "step-active" : ""}`}
                                    onClick={() => goToStep(6)}>
                                    6. Processing
                                </button>
                            </li>
                        </ol>
                    </div>

                    {/* Panels */}
                    <section className="p-6 space-y-6 overflow-y-auto max-h-[75vh]" id="panels">
                        {/* Step 1: Profile & Dependents */}
                        {step === 1 && (
                            <div data-panel="1" className="animate-fade-in">
                                <h3 className="font-semibold">Your Profile</h3>
                                <div className="mt-3 grid sm:grid-cols-2 gap-4 text-sm">
                                    <label className="block">
                                        Name
                                        <input
                                            id="p_name"
                                            className="retro-input w-full"
                                            placeholder="Jordan Mboya"
                                            value={profile.name}
                                            onChange={(e) => updateProfileField("name", e.target.value)}
                                        />
                                    </label>

                                    <label className="block">
                                        Location
                                        <input
                                            id="p_loc"
                                            className="retro-input w-full"
                                            placeholder="San Francisco, CA"
                                            value={profile.loc}
                                            onChange={(e) => updateProfileField("loc", e.target.value)}
                                        />
                                    </label>

                                    <label className="block">
                                        Pay Schedule
                                        <select
                                            id="p_sched"
                                            className="retro-input w-full"
                                            value={profile.sched}
                                            onChange={(e) => updateProfileField("sched", e.target.value)}
                                        >
                                            <option>Biweekly</option>
                                            <option>Monthly</option>
                                        </select>
                                    </label>

                                    <label className="block">
                                        Effective Date
                                        <input
                                            id="p_eff"
                                            type="date"
                                            className="retro-input w-full"
                                            value={profile.eff}
                                            onChange={(e) => updateProfileField("eff", e.target.value)}
                                        />
                                    </label>
                                </div>

                                <h3 className="font-semibold mt-6">Dependents</h3>
                                <div id="depList" className="mt-3 space-y-2">
                                    {profile.dependents.length === 0 ? (
                                        <div className="text-black text-sm">No dependents added.</div>
                                    ) : (
                                        profile.dependents.map((d, i) => (
                                            <div
                                                key={i}
                                                className="flex items-center justify-between border p-3">
                                                <div>
                                                    <div className="font-medium">{d.name}</div>
                                                    <div className="text-xs text-slate-900">
                                                        {d.rel} • {d.dob}
                                                    </div>
                                                </div>
                                                <button
                                                    className="text-rose-600 text-sm"
                                                    onClick={() => removeDependentAt(i)}>
                                                    Remove
                                                </button>
                                            </div>
                                        ))
                                    )}
                                </div>

                                <div className="mt-2 flex flex-col gap-2 items-start">
                                    <input
                                        id="dep_name"
                                        className="retro-input w-full"
                                        placeholder="Name"
                                        value={depName}
                                        onChange={(e) => setDepName(e.target.value)}/>
                                    <select
                                        id="dep_rel"
                                        className="retro-input w-full"
                                        value={depRel}
                                        onChange={(e) => setDepRel(e.target.value)}>
                                        <option>Spouse</option>
                                        <option>Child</option>
                                        <option>Domestic Partner</option>
                                    </select>
                                    <input
                                        id="dep_dob"
                                        type="date"
                                        className="retro-input w-full"
                                        value={depDob}
                                        onChange={(e) => setDepDob(e.target.value)}/>
                                    <button
                                        id="btnAddDep"
                                        className="retro-btn"
                                        onClick={() => addDependentQuick()}>
                                        Add
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 2: Pick Plans */}
                        {step === 2 && (
                            <div data-panel="2" className="animate-fade-in">
                                <h3 className="font-semibold">Select Plans</h3>
                                <p className="text-sm text-black">
                                    Choose one option per category. Use Compare to see key differences.
                                </p>

                                <div className="mt-4 grid md:grid-cols-3 gap-4" id="planGrid">
                                    {["medical", "dental", "vision"].map((cat) => (
                                        <div key={cat}>
                                            <div className="text-black text-sm mb-2 capitalize">{cat}</div>
                                            <div className="grid gap-2">
                                                {plans[cat].map((p) => (
                                                    <label
                                                        key={p.id}
                                                        className={`plan-card border flex flex-col p-2 gap-2 cursor-pointer ${chosen[cat]?.id === p.id ? " border-black table-background-color" : "border-gray-600"
                                                            }`}
                                                        onClick={() => pickPlan(cat, p.id)}>
                                                        <div className="font-medium">{p.name}</div>
                                                        <div className="text-xs text-black">
                                                            {p.type} • Deductible {money(p.deductible)} • OOP{" "}
                                                            {money(p.oop)}
                                                        </div>
                                                        <div className="text-sm">
                                                            <span className="chip">PCP {p.pcp}</span>{" "}
                                                            <span className="chip">ER {p.er}</span>
                                                        </div>
                                                        <div className="text-sm">
                                                            Monthly (Employee):{" "}
                                                            <span className="font-semibold">
                                                                {money(p.monthly.employee)}
                                                            </span>
                                                        </div>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-4">
                                    <details className="rounded-xl border p-4">
                                        <summary className="cursor-pointer font-medium">Compare Plans</summary>
                                        <div className="mt-3 overflow-x-auto">
                                            <table className="w-full text-sm">
                                                <thead className="text-black">
                                                    <tr>
                                                        <th className="text-left py-2">Plan</th>
                                                        <th>Type</th>
                                                        <th>Deductible</th>
                                                        <th>OOP Max</th>
                                                        <th>PCP Visit</th>
                                                        <th>ER</th>
                                                    </tr>
                                                </thead>
                                                <tbody id="compareBody" className="divide-y">
                                                    {[...plans.medical, ...plans.dental, ...plans.vision].map(
                                                        (p) => (
                                                            <tr key={p.id}>
                                                                <td className="py-2">{p.name}</td>
                                                                <td>{p.type}</td>
                                                                <td>{money(p.deductible)}</td>
                                                                <td>{money(p.oop)}</td>
                                                                <td>{p.pcp}</td>
                                                                <td>{p.er}</td>
                                                            </tr>
                                                        )
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </details>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Coverage Tier */}
                        {step === 3 && (
                            <div data-panel="3" className="animate-fade-in">
                                <h3 className="font-semibold">Coverage Tier & Cost</h3>
                                <p className="text-sm text-black">
                                    Pick who is covered. Costs reflect employer contribution and your deduction per paycheck.
                                </p>

                                <div className="mt-3 grid lg:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm mb-2">Tier</label>
                                        <div className="grid grid-cols-2 gap-2" id="tiers">
                                            {TIERS.map((t) => (
                                                <label
                                                    key={t.id}
                                                    className={`px-3 py-2 border cursor-pointer text-sm flex items-center justify-between ${chosen.tier === t.id ? "bg-slate-100" : ""
                                                        }`}
                                                    onClick={() => pickTier(t.id)}>
                                                    <span>{t.label}</span>
                                                    <input type="radio" name="tier" checked={chosen.tier === t.id} readOnly />
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm mb-2">Cost Breakdown</label>
                                        <div className=" border  text-sm">
                                            <div className="flex p-2 items-center justify-between">
                                                <span>Monthly Premium</span>
                                                <span id="c_prem">{money(costs.monthly)}</span>
                                            </div>
                                            <div className="flex p-2 items-center justify-between">
                                                <span>Employer Pays</span>
                                                <span id="c_er">{money(costs.employer)}</span>
                                            </div>
                                            <div className="flex p-2 items-center justify-between">
                                                <span>You Pay (Monthly)</span>
                                                <span id="c_ee">{money(costs.employee)}</span>
                                            </div>
                                            <hr className="my-2" />
                                            <div className="flex p-2 items-center justify-between font-semibold">
                                                <span>Your Deduction / Paycheck</span>
                                                <span id="c_pp">{money(costs.perPay)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 4: Documents */}
                        {step === 4 && (
                            <div data-panel="4" className="animate-fade-in">
                                <h3 className="font-semibold">Upload Documents</h3>
                                <p className="text-sm text-black">
                                    If you cover dependents, upload proof (marriage/birth certificate). Images or PDFs are fine.
                                </p>

                                <div className="mt-3">
                                    <input
                                        id="doc_input"
                                        ref={docInputRef}
                                        type="file"
                                        multiple
                                        accept="application/pdf,image/*"
                                        className="hidden"
                                        onChange={handleDocChange}
                                    />
                                    <label
                                        htmlFor="doc_input"
                                        className="retro-btn"
                                        onClick={() => docInputRef.current && docInputRef.current.click()}>
                                        Upload
                                    </label>
                                    <ul id="doc_list" className="mt-3 text-sm space-y-1">
                                        {docs.length === 0 ? (
                                            <li className="text-black">No documents uploaded.</li>
                                        ) : (
                                            docs.map((d, i) => <li key={i}>{d.name}</li>)
                                        )}
                                    </ul>
                                </div>
                            </div>
                        )}

                        {/* Step 5: Review & Confirm */}
                        {step === 5 && (
                            <div data-panel="5" className="animate-fade-in w-full">
                                <h3 className="font-semibold">Review Selection</h3>
                                <div className="mt-3 w-full grid md:grid-cols-2 gap-4 text-sm">
                                    <div className="border p-4">
                                        <div className="text-black mb-1">Medical</div>
                                        <div id="r_med" className="font-medium">
                                            {chosen.medical ? chosen.medical.name : "—"}
                                        </div>
                                    </div>

                                    <div className="border p-4">
                                        <div className="text-black mb-1">Dental</div>
                                        <div id="r_den" className="font-medium">
                                            {chosen.dental ? chosen.dental.name : "—"}
                                        </div>
                                    </div>

                                    <div className="border p-4">
                                        <div className="text-black mb-1">Vision</div>
                                        <div id="r_vis" className="font-medium">
                                            {chosen.vision ? chosen.vision.name : "—"}
                                        </div>
                                    </div>

                                    <div className="border p-4">
                                        <div className="text-black mb-1">Coverage Tier</div>
                                        <div id="r_tier" className="font-medium">
                                            {TIERS.find((t) => t.id === chosen.tier)?.label || "Employee Only"}
                                        </div>
                                    </div>

                                    <div className="border p-4 md:col-span-2">
                                        <div className="flex items-center justify-between">
                                            <span>Monthly Premium</span>
                                            <span id="r_prem">{money(costs.monthly)}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span>Employer Contribution</span>
                                            <span id="r_er">{money(costs.employer)}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span>Your Cost (Monthly)</span>
                                            <span id="r_ee">{money(costs.employee)}</span>
                                        </div>
                                        <div className="flex items-center justify-between font-semibold mt-1">
                                            <span>Per-Paycheck Deduction</span>
                                            <span id="r_pp">{money(costs.perPay)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 6: Processing */}
                        {step === 6 && (
                            <div data-panel="6" className="animate-fade-in">
                                <h3 className="font-semibold">Submitting Enrollment</h3>
                                <div className="mt-4">
                                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                                        <div
                                            id="bar"
                                            className="h-full bg-indigo-600 transition-all"
                                            style={{ width: `${procBarPct}%` }}
                                        />
                                    </div>

                                    <div id="procMsg" className="mt-3 text-sm text-slate-600">
                                        {processingComplete ? "Enrollment submitted successfully." : "Validating selection…"}
                                    </div>

                                    <div id="procList" className="mt-3 text-sm space-y-1">
                                        {procItems.map((it, i) => (
                                            <div key={i}>• {it}</div>
                                        ))}
                                    </div>

                                    <div className="mt-4 flex items-center gap-2">
                                        <button
                                            id="btnDownloadPDF"
                                            className="retro-btn"
                                            disabled={!processingComplete}
                                            onClick={downloadConfirmation}>
                                            Download Confirmation
                                        </button>
                                        <button
                                            id="btnFinish"
                                            className="retro-btn"
                                            disabled={!processingComplete}
                                            onClick={() => {
                                                playClickSound();
                                                closeModal();
                                            }}>
                                            Finish
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </section>
                </div>

                {/* Footer (internal wizard controls) */}
                <div className="p-4 flex items-center justify-between">
                    <div className="text-xs text-black">
                        <span className="chip" id="selSummary">
                            {selSummary}
                        </span>
                    </div>

                    <div className="space-x-2">
                        <button
                            id="btnBack"
                            className="retro-btn"
                            onClick={() => {
                                playClickSound();
                                onBack();
                            }}
                            disabled={step === 1 || (step === 6 && !processingComplete)}>
                            Back
                        </button>

                        <button
                            id="btnNext"
                            className="retro-btn bg-slate-900 text-white"
                            onClick={() => {
                                playClickSound();
                                onNext();
                            }}>
                            {step === 5 ? "Submit" : step === 6 ? "Close" : "Next"}
                        </button>
                    </div>
                </div>
            </div>
        </RetroModal>
    );
};

export default EnrollmentModal;
