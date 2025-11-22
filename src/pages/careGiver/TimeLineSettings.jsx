import { useState } from "react";
import { RetroModal } from "../../components/RetroModal";
export default function OvertimeSettingsModal({ open, onClose, onSave }) {
    const [form, setForm] = useState({
        ot_basis: "mixed",
        weekly_threshold: 40,
        daily_threshold: 8,
        shift_variance_min: 15,
        double_ot_threshold: 60,
        rounding_increment: "15",
        rounding_method: "nearest",
        include_travel: true,
        include_training: false,
        include_night_weekend: true,
        exclude_unapproved: false,
        code_regular: "REG",
        code_ot: "OT",
        code_double_ot: "DOT",
    });

    const update = (key, value) => {
        setForm((p) => ({ ...p, [key]: value }));
    };

    return (
        <RetroModal
            open={open}
            onClose={onClose}
            onSave={() => onSave(form)}
            title="Overtime Calculation Settings"
            large>
            <div className="space-y-6 text-sm">
                {/* 1. Overtime Basis */}
                <section className="table-background-color border rounded p-4 space-y-4">
                    <div>
                        <h2 className="text-sm font-semibold">1. Overtime Basis</h2>
                        <p className="mt-1 text-xs text-gray-800">
                            Choose the primary method used to determine when hours become overtime.
                        </p>
                    </div>

                    <div className="space-y-3">
                        {[
                            {
                                value: "weekly_total",
                                label: "Weekly hours above threshold",
                                desc: "All hours beyond a weekly threshold (e.g. 40 hours).",
                            },
                            {
                                value: "daily_total",
                                label: "Daily hours above threshold",
                                desc: "Overtime triggers when hours in a day exceed the threshold.",
                            },
                            {
                                value: "per_shift_variance",
                                label: "Per-shift variance above scheduled",
                                desc: "Only extra time beyond scheduled duration counts.",
                            },
                            {
                                value: "mixed",
                                label: "Mixed (weekly cap + per-shift variance)",
                                desc: "Use variance first, then weekly reclassification.",
                            },
                        ].map((opt) => (
                            <label key={opt.value} className="flex items-start gap-2">
                                <input
                                    type="radio"
                                    className="mt-1"
                                    checked={form.ot_basis === opt.value}
                                    onChange={() => update("ot_basis", opt.value)}
                                />
                                <div>
                                    <span className="font-medium">{opt.label}</span>
                                    <p className="text-xs text-gray-800">{opt.desc}</p>
                                </div>
                            </label>
                        ))}
                    </div>
                </section>

                {/* 2. Thresholds */}
                <section className="table-background-color border  rounded p-4 space-y-4">
                    <h2 className="text-sm font-semibold">2. Thresholds & Limits</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div>
                            <label className="block text-xs font-medium">Weekly OT threshold</label>
                            <input
                                type="number"
                                className="w-full retro-input"
                                value={form.weekly_threshold}
                                onChange={(e) => update("weekly_threshold", parseFloat(e.target.value))}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium">Daily OT threshold</label>
                            <input
                                type="number"
                                className="w-full retro-input"
                                value={form.daily_threshold}
                                onChange={(e) => update("daily_threshold", parseFloat(e.target.value))}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium">Minimum variance (min)</label>
                            <input
                                type="number"
                                className="w-full retro-input"
                                value={form.shift_variance_min}
                                onChange={(e) => update("shift_variance_min", parseInt(e.target.value))}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium">Double OT threshold (hours)</label>
                            <input
                                type="number"
                                className="w-full retro-input"
                                value={form.double_ot_threshold}
                                onChange={(e) => update("double_ot_threshold", parseFloat(e.target.value))}
                            />
                        </div>
                    </div>
                </section>

                {/* 3. Rounding Rules */}
                <section className="table-background-color border rounded p-4 space-y-4">
                    <h2 className="text-sm font-semibold">3. Rounding Rules</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div>
                            <label className="block text-xs font-medium">Rounding increment</label>
                            <select
                                className="w-full retro-input"
                                value={form.rounding_increment}
                                onChange={(e) => update("rounding_increment", e.target.value)}>
                                <option value="none">None</option>
                                <option value="5">5 minutes</option>
                                <option value="10">10 minutes</option>
                                <option value="15">15 minutes</option>
                                <option value="30">30 minutes</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-medium">Rounding method</label>
                            <select
                                className="w-full retro-input"
                                value={form.rounding_method}
                                onChange={(e) => update("rounding_method", e.target.value)}>
                                <option value="nearest">Nearest</option>
                                <option value="up">Up</option>
                                <option value="down">Down</option>
                            </select>
                        </div>
                    </div>
                </section>

                {/* 4. What counts */}
                <section className="table-background-color border rounded p-4 space-y-4">
                    <h2 className="text-sm font-semibold">4. What Counts Toward Overtime</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div className="space-y-2">
                            <label className="flex items-start gap-2">
                                <input
                                    type="checkbox"
                                    checked={form.include_travel}
                                    onChange={(e) => update("include_travel", e.target.checked)}
                                />
                                <span className="text-sm font-medium">Include paid travel time</span>
                            </label>

                            <label className="flex items-start gap-2">
                                <input
                                    type="checkbox"
                                    checked={form.include_training}
                                    onChange={(e) => update("include_training", e.target.checked)}
                                />
                                <span className="text-sm font-medium">Include paid training</span>
                            </label>
                        </div>

                        <div className="space-y-2">
                            <label className="flex items-start gap-2">
                                <input
                                    type="checkbox"
                                    checked={form.include_night_weekend}
                                    onChange={(e) => update("include_night_weekend", e.target.checked)}
                                />
                                <span className="text-sm font-medium">Include night/weekend premium</span>
                            </label>

                            <label className="flex items-start gap-2">
                                <input
                                    type="checkbox"
                                    checked={form.exclude_unapproved}
                                    onChange={(e) => update("exclude_unapproved", e.target.checked)}
                                />
                                <span className="text-sm font-medium">Exclude unapproved overtime</span>
                            </label>
                        </div>
                    </div>
                </section>

                {/* 5. Export Mapping */}
                <section className="table-background-color border rounded p-4 space-y-4">
                    <h2 className="text-sm font-semibold">5. Payroll Export Mapping</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                        <div>
                            <label className="block text-xs font-medium">Regular code</label>
                            <input
                                type="text"
                                className="w-full retro-input"
                                value={form.code_regular}
                                onChange={(e) => update("code_regular", e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium">OT code</label>
                            <input
                                type="text"
                                className="w-full retro-input"
                                value={form.code_ot}
                                onChange={(e) => update("code_ot", e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium">Double OT code</label>
                            <input
                                type="text"
                                className="w-full retro-input"
                                value={form.code_double_ot}
                                onChange={(e) => update("code_double_ot", e.target.value)}
                            />
                        </div>
                    </div>
                </section>
            </div>
        </RetroModal>
    );
}
