import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import axios from 'axios';
import { clientRequestBody } from './components/ClientRequestBody';

// Biographical fields
const bioFields = [
    { name: 'firstName', label: 'First Name', type: 'text', required: true },
    { name: 'middleName', label: 'Middle Name', type: 'text' },
    { name: 'lastName', label: 'Last Name', type: 'text', required: true },
    { name: 'nickName', label: 'Nick Name', type: 'text' },
    { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'], required: true },
    { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
    { name: 'age', label: 'Age', type: 'number', required: true },
    { name: 'race', label: 'Race', type: 'select', options: ['American', 'Asian', 'African', 'Latin'] },
    { name: 'country', label: 'Country', type: 'select', options: [] },
    { name: 'occupation', label: 'Occupation', type: 'text' },
    { name: 'maritalStatus', label: 'Marital Status', type: 'select', options: ['Married', 'Single', 'Others'] },
    { name: 'phone', label: 'Phone', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true }
];

const initialState = bioFields.reduce((acc, f) => ({ ...acc, [f.name]: '' }), {});

// CSV parser
const parseCSV = (text) => {
    const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
    if (!lines.length) return [];
    const headers = lines[0].split(',').map(h => h.trim());
    return lines.slice(1).map(line => {
        const values = [];
        let cur = '';
        let inQuotes = false;
        for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            if (ch === '"') { inQuotes = !inQuotes; continue; }
            if (ch === ',' && !inQuotes) { values.push(cur.trim()); cur = ''; continue; }
            cur += ch;
        }
        values.push(cur.trim());
        const obj = {};
        headers.forEach((h, idx) => { obj[h] = values[idx] ?? ''; });
        return obj;
    });
};

// Map file row to form fields
const mapToForm = (row) => {
    const mapping = {};
    Object.keys(row || {}).forEach(k => {
        const lower = String(k).toLowerCase().replace(/[^a-z]/g, '');
        mapping[lower] = row[k] ?? '';
    });

    const out = {};
    bioFields.forEach(f => {
        const key = f.name.toLowerCase().replace(/[^a-z]/g, '');
        out[f.name] = mapping[key] ?? '';
    });

    out.firstName = mapping['firstname'] ?? out.firstName ?? '';
    out.lastName = mapping['lastname'] ?? out.lastName ?? '';
    out.email = mapping['email'] ?? out.email ?? '';
    out.phone = mapping['phone'] ?? out.phone ?? '';
    return out;
};

// Progress bar component
const ThinProgress = ({ percent, phase, status }) => {
    const displayed = Math.min(Math.max(Math.round(percent), 0), 100);
    const showText = `${phase} • ${displayed}%`;
    const textColor = status === 'error' ? '#492323FF' : displayed > 50 ? '#0f172a' : '#0f172a';
    const gradientStyle = status === 'error'
        ? { background: 'linear-gradient(90deg,#ef4444,#f97316)' }
        : { background: 'linear-gradient(90deg,#3b82f6,#10b981,#14b8a6)' };

    return (
        <div className="w-full">
            <div className="relative w-full h-3 rounded-full overflow-hidden shadow-inner" style={{ background: '#eef2f7' }}>
                <motion.div
                    className="absolute left-0 top-0 h-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${displayed}%` }}
                    transition={{ ease: 'linear', duration: 0.25 }}
                    style={{
                        ...gradientStyle,
                        boxShadow: status === 'success' ? '0 6px 18px rgba(16,185,129,0.14)' : '0 6px 18px rgba(6,182,212,0.08)'
                    }}
                />
                {status !== 'error' && (
                    <motion.div
                        className="absolute left-0 top-0 h-full w-full pointer-events-none"
                        animate={{ backgroundPosition: ['0px 0px', '200px 0px'] }}
                        transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                        style={{
                            backgroundImage: 'linear-gradient(90deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.03) 100%)',
                            backgroundSize: '200px 100%',
                            mixBlendMode: 'overlay'
                        }}
                    />
                )}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                    <div className="text-[10px]  font-medium" style={{ color: textColor }}>
                        {status === 'error'
                            ? `Upload failed: unsupported file (${displayed}%)`
                            : status === 'success'
                                ? `Success • 100%`
                                : showText
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function NewClientCardPop({ onClose, setAllClients }) {
    const [form, setForm] = useState(initialState);
    const [errors, setErrors] = useState({});
    const [percent, setPercent] = useState(0);
    const [phase, setPhase] = useState('Idle');
    const [status, setStatus] = useState('normal');
    const [parsingPreview, setParsingPreview] = useState(null);
    const [previewErrors, setPreviewErrors] = useState(null);
    const [applyEnabled, setApplyEnabled] = useState(false);

    const fileInputRef = useRef(null);
    const timerRef = useRef(null);
    const startRef = useRef(null);

    useEffect(() => {
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    const validate = () => {
        const newErr = {};
        bioFields.forEach(f => {
            if (f.required) {
                const val = form[f.name];
                if (val === undefined || val === null || (typeof val === 'string' && val.trim() === '')) {
                    newErr[f.name] = `${f.label} is required`;
                }
            }
        });
        setErrors(newErr);
        return Object.keys(newErr).length === 0;
    };

    const handleChange = (name, value) => {
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleManualSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;
        setStatus('success');
        setPercent(100);
        setPhase('Success');
        setTimeout(() => {}, 2000);
    };

    const resetProgress = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        setPercent(0);
        setPhase('Idle');
        setStatus('normal');
        setParsingPreview(null);
        setPreviewErrors(null);
        setApplyEnabled(false);
    };

    const startSimulated = ({ totalMs = 30000, failAtPercent = null, parsedRows = [] }) => {
        const phases = [
            { name: 'Uploading', ms: 5000 },
            { name: 'Scanning', ms: 10000 },
            { name: 'Updating records', ms: 15000 }
        ];
        const start = Date.now();
        startRef.current = start;
        if (timerRef.current) clearInterval(timerRef.current);

        timerRef.current = setInterval(() => {
            const elapsed = Date.now() - start;
            const p = Math.min((elapsed / totalMs) * 100, 100);

            if (elapsed < phases[0].ms) setPhase('Uploading');
            else if (elapsed < phases[0].ms + phases[1].ms) setPhase('Scanning');
            else setPhase('Updating records');

            if (failAtPercent !== null && p >= failAtPercent) {
                clearInterval(timerRef.current);
                timerRef.current = null;
                setPercent(failAtPercent);
                setStatus('error');
                setPhase('Upload failed');
                setApplyEnabled(false);
                return;
            }

            setPercent(p);

            if (elapsed >= totalMs) {
                clearInterval(timerRef.current);
                timerRef.current = null;
                setPercent(100);
                setPhase('Success');
                setStatus('success');
                setParsingPreview(parsedRows);
                setApplyEnabled(true);
            }
        }, 160);
    };

    const handleFile = (file) => {
        if (!file) return;
        resetProgress();

        const lowerName = (file.name || '').toLowerCase();
        const isCsv = lowerName.endsWith('.csv') || file.type.includes('csv');
        const isJson = lowerName.endsWith('.json') || file.type.includes('json');

        const reader = new FileReader();
        reader.onload = (ev) => {
            const text = ev.target.result;
            setPhase('Uploading');
            setPercent(3);

            setTimeout(() => {
                let parsedRows = [];
                try {
                    if (isJson) {
                        parsedRows = JSON.parse(text);
                        parsedRows = Array.isArray(parsedRows) ? parsedRows : [parsedRows];
                    } else if (isCsv) {
                        parsedRows = parseCSV(text);
                    }
                } catch {
                    startSimulated({ totalMs: 12000, failAtPercent: 40, parsedRows: [] });
                    return;
                }

                const mapped = parsedRows.map(r => mapToForm(r));
                const first = mapped[0] ?? {};
                const missing = bioFields.filter(f => f.required && (!first[f.name] || String(first[f.name]).trim() === '')).map(f => f.label);

                if (missing.length > 0) {
                    setParsingPreview(mapped);
                    startSimulated({ totalMs: 14000, failAtPercent: 40, parsedRows: mapped });
                    return;
                }

                startSimulated({ totalMs: 30000, failAtPercent: null, parsedRows: mapped });
            }, 700);
        };
        reader.readAsText(file);
    };

    const handleIconClick = () => {
        if (fileInputRef.current) fileInputRef.current.click();
    };

    const applyPreviewToForm = (index = 0) => {
        const row = parsingPreview?.[index];
        if (!row) return;
        setForm(prev => ({ ...prev, ...row }));
    };

    const clearPreviewAndReset = () => {
        resetProgress();
    };

    const handlePreviewEdit = (index, newValue) => {
        try {
            const parsed = JSON.parse(newValue);
            setPreviewErrors(null);
            setParsingPreview(prev => {
                const copy = [...prev];
                copy[index] = parsed;
                return copy;
            });
            setApplyEnabled(true);
        } catch (err) {
            setPreviewErrors(err.message);
            setApplyEnabled(false);
        }
    };

    const shake = { x: [0, -6, 6, -4, 4, 0], transition: { duration: 0.6 } };


    const [Countries, setCountries] = useState([]);
    const handleFetchCountry = async () => {
        try {
            const response = await axios.get(
                'https://api.clockincare.com/Country/Size1/list',
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );

            if (response) {
                const formatted = response.data.map(item => ({
                    countryId: item.countryId,
                    countryName: item.commonName
                }));
                setCountries(formatted);
            }
        } catch (error) {
            console.log('error fetching countries', error);
        }
    };

    useEffect(() => {
        handleFetchCountry();
    },[])

    const handleSubmit = async () => {
        try {
            const requestBody = await clientRequestBody(form);
            console.log('Request Body:', JSON.stringify(requestBody, null, 4));

            const response = await axios.post(
                'https://api.clockincare.com/Custom/User/Client/add',
                requestBody,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                    },
                }
            );

            if (response && response.data) {
                const clientData = response.data.client;

                // ✅ Update form state with client data
                setForm({
                    name: clientData?.name || '',
                    gender: clientData?.gender || '',
                    dateOfBirth: clientData?.dateOfBirth || '',
                    phone: clientData?.phone || '',
                    occupation: clientData?.occupation || '',
                    email: clientData?.email || '',
                    race: clientData?.race || '',
                    maritalStatus: clientData?.maritalStatus || '',
                });

                // ✅ Add the client to the "allClients" list
                setAllClients((prevClients) => [
                    ...prevClients,
                    {
                        id: clientData?.clientId || response.data.userId,
                        name: clientData?.name || '',
                        gender: clientData?.gender || '',
                        dateOfBirth: clientData?.dateOfBirth || '',
                        phone: clientData?.phone || '',
                        occupation: clientData?.occupation || '',
                        email: clientData?.email || '',
                        race: clientData?.race || '',
                        maritalStatus: clientData?.maritalStatus || '',
                    },
                ]);

                console.log('Client added successfully', JSON.stringify(response.data, null, 4));
            }
        } catch (error) {
            console.error('Error adding client:', error);
        }
    };


    return (
        <div className="p-4 w-full mx-auto ">
            <div className="grid w-full grid-cols-2 gap-6">
                <form className="col-span-2" onSubmit={(e) => { e.preventDefault(); handleManualSubmit(e); }}>
                    <div className="grid grid-cols-2 gap-4">
                        {bioFields.map(field => (
                            <div key={field.name} className="flex flex-col">
                                <label className="text-sm font-medium mb-1">
                                    {field.label}
                                    {field.required && <span className="text-red-500"> *</span>}
                                </label>
                                {field.type === 'select' ? (
                                    <select
                                        value={form[field.name]}
                                        onChange={e => handleChange(field.name, e.target.value)}
                                        className={`retro-input py-2 ${errors[field.name] ? 'border-red-500' : ''}`}>
                                        <option value="">Select</option>
                                        {field.name === 'country' && Countries.length > 0?
                                        Countries.map(opt => <option key={opt.countryId} value={opt.countryId}>{opt.countryName}</option>)
                                        :field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                    </select>
                                ) : (
                                    <input
                                        value={form[field.name]}
                                        onChange={e => handleChange(field.name, e.target.value)}
                                        type={field.type}
                                        className={`retro-input ${errors[field.name] ? 'border-red-500' : ''}`}
                                    />
                                )}
                                {errors[field.name] && <div className="text-xs text-red-600 mt-1">{errors[field.name]}</div>}
                            </div>
                        ))}
                    </div>

                    <div className="mt-4 flex gap-3 items-center">
                        <button type="submit" onClick={handleSubmit} className="retro-btn bg-green-600 text-white px-4 py-2">Save</button>
                        <button type="button" onClick={onClose} className="retro-btn bg-[#cc2b2b] text-white px-4 py-2">Cancel</button>
                    </div>
                </form>

                {/* Upload column */}
                <div  className="col-span-2 flex flex-col gap-4">
                    <div className="w-[100%] p-6 transition-shadow duration-200 border-[3px] border-dashed border-blue-700  -50 flex flex-col items-center">
                        <div
                            onClick={handleIconClick}
                            className="cursor-pointer p-6 rounded-full bg-gradient-to-r from-blue-50 to-teal-50 hover:from-blue-100 hover:to-teal-100 shadow-md flex items-center justify-center"
                            title="Click to upload file"s>
                            <CloudUploadIcon style={{ fontSize: 56, color: '#0ea5e9' }} />
                        </div>

                        <div className="mt-3 text-sm font-medium">Click icon to upload a file</div>
                        <div className="text-xs text-gray-500 mt-1">Supported: .json, .csv. unsupported files will upload</div>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".json,.csv,application/json,text/csv"
                            onChange={e => {
                                const f = e.target.files?.[0];
                                if (f) handleFile(f);
                                e.target.value = '';
                            }}
                            className="hidden"
                        />
                    </div>

                    <div className="p-4 border">
                        <h4 className="font-medium mb-3">Upload Status</h4>

                        <motion.div
                            className="mb-3"
                            animate={status === 'error' ? shake : undefined}>
                            <ThinProgress percent={percent} phase={phase} status={status} />
                        </motion.div>

                        <div className="mt-2 flex items-center justify-between">
                            <div className="text-sm text-gray-700">Preview Actions</div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => applyPreviewToForm(0)}
                                    disabled={!applyEnabled}
                                    className={`retro-btn bg-blue-600 text-white px-3 py-1 text-sm ${!applyEnabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                    Apply first
                                </button>
                                <button
                                    onClick={() => clearPreviewAndReset()}
                                    className="retro-btn bg-gray-300 text-black px-3 py-1 text-sm">
                                    Clear
                                </button>
                            </div>
                        </div>

                        {parsingPreview && (
                            <div className="mt-4">
                                <div className="font-medium text-sm mb-2">Preview rows: {parsingPreview.length}</div>

                                <div className="border rounded bg-white shadow-sm text-sm">
                                    <div className="flex items-center justify-between px-3 py-2 border-b bg-gray-50">
                                        <div className="text-xs text-gray-600">Preview</div>
                                        <div className="text-xs text-gray-500">Rows: {parsingPreview.length}</div>
                                    </div>

                                    <div style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, monospace' }} className="max-h-56 overflow-auto p-3">
                                        {parsingPreview.map((r, i) => (
                                            <div key={i} className="mb-3">
                                                <div className="flex items-start gap-3">
                                                    <div className="text-xs text-gray-400 select-none w-6 text-right pr-2">{i + 1}</div>
                                                    <div className="flex-1">
                                                        <textarea
                                                            className="w-full resize-none text-xs font-mono p-1 outline-none"
                                                            rows={Math.min(Object.keys(r).length + 2,)}
                                                            readOnly
                                                            value={JSON.stringify(r, null, 4)}
                                                            onChange={e => handlePreviewEdit(i, e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    {previewErrors && <div className="text-xs text-red-600 mt-2 px-2">{previewErrors}</div>}
                                </div>
                            </div>
                        )}

                    </div>

                    <div className="text-xs text-gray-500 mt-2">
                        Supported columns: firstName, middleName, lastName, email, phone, gender, dateOfBirth, age, race, occupation, maritalStatus
                    </div>
                </div>
            </div>
        </div>
    );
}
