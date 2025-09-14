import React, { useState, useEffect } from 'react';
import DownloadIcon from '@mui/icons-material/Download';
import DeleteIcon from '@mui/icons-material/Delete';
import UploadIcon from '@mui/icons-material/Upload';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';

const CaregiverCertifications = () => {
    const[activeTab, setActiveTab] = useState('Certifications');
    const [certifications, setCertifications] = useState([]);
    const renderCOmponents = () => {
        return(
            activeTab === 'Certifications'? <Certifications certifications={certifications} setCertifications={setCertifications}/>:
            <EvaluateCertifications Mapcertifications={certifications} />
        )
    }
    
    return(
        <div className='flex flex-col'>
            <div className='w-full sticky top-0 z-3 flex overflow-x-auto whitespace-nowrap retro-tab-container flex-row'>
                <div className={`px-3 py-1 font-medium dark-blue-text whitespace-nowrap text-sm ${activeTab === 'Certifications' ? 'retro-tab-active' : 'retro-tab-inactive'}` }onClick={() => setActiveTab('Certifications')}>
                    Certifications
                </div>
                <div className={`px-3 py-1 font-medium dark-blue-text whitespace-nowrap text-sm ${ activeTab ==='Evaluation' ? 'retro-tab-active' : 'retro-tab-inactive'}`} onClick={() => setActiveTab('Evaluation')}>
                    Evaluation
                </div>
            </div>
            <div className='p-4 max-h-[67vh]  overflow-auto'>
                {renderCOmponents()}
            </div>
        </div>
    )
};


export default CaregiverCertifications;


const EvaluateCertifications = ({Mapcertifications}) => {
    const [showCompleted, setShowCompleted] = useState(false);

    const [certifications, setCertifications] = useState([
        { type: '', date: '', frequency: '7 Days', note: '' },
    ]);

    const [evaluations, setEvaluations] = useState([
        { type: '', date: '', frequency: '7 Days', note: '' },
    ]);

    const [careAcademy, setCareAcademy] = useState({
        status: '', location: '', enrolledDate: '', lastActivity: ''
    });

    const toggleCompleted = () => setShowCompleted(!showCompleted);

    const handleChange = (setFunc, list, index, field, value) => {
        const updated = [...list];
        updated[index][field] = value;
        setFunc(updated);
    };

    const addField = (setFunc, list) => {
        setFunc([...list, { type: '', date: '', frequency: '7 Days', note: '' }]);
    };

    const removeField = (setFunc, list, index) => {
        const updated = list.filter((_, i) => i !== index);
        setFunc(updated);
    };

    const collectData = () => {
        const payload = {
            certifications,
            evaluations,
            careAcademy: {
                status: 'In Progress',
                location: 'Online',
                enrolledDate: '2024-12-01',
                lastActivity: '2025-06-10',
            },
        };

    };

    return (
        <div className="w-full mx-auto space-y-6">
            <div className='flex flex-row justify-end items-center'>
                <div >
                    <button
                        onClick={collectData}
                        className="retro-btn">
                        Submit
                    </button>
                </div>
            </div>


            {/* Certifications Section */}
            <section className='border background-color p-4'>
                <div className='border-b mb-2'>
                    <h2 className="text-[16px] font-semibold mb-2 text-black">Caregiver Certifications</h2>
                </div>
                
                {certifications.map((item, index) => (
                    <div key={index} className="flex flex-wrap items-center gap-5 mb-2 relative  py-2">
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-black'>NAME</label>
                            <select
                                value={item.type}
                                onChange={(e) => handleChange(setCertifications, certifications, index, 'type', e.target.value)}
                                className="retro-input">
                                <option value="">Select a Certification...</option>
                                {Mapcertifications.map((item, index) => (
                                    <option key={index} value={item.name}>{item.name}</option>
                                ))}

                            </select>
                        </div>
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-black'>EXP. DATE</label>
                            <input
                                className='retro-input'
                                type="date"
                                value={item.date}
                                onChange={(e) => handleChange(setCertifications, certifications, index, 'date', e.target.value)}/>
                        </div>
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-black'>REMINDER</label>
                            <select
                                className='retro-input'
                                value={item.frequency}
                                onChange={(e) => handleChange(setCertifications, certifications, index, 'frequency', e.target.value)}>
                                <option>7 Days</option>
                                <option>14 Days</option>
                                <option>30 Days</option>
                            </select>
                        </div>
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-black'>NOTE</label>
                            <input
                                type="text"
                                value={item.note}
                                placeholder="Note"
                                onChange={(e) => handleChange(setCertifications, certifications, index, 'note', e.target.value)}
                                className="retro-input"/>
                        </div>
                        {index > 0 && (
                            <DeleteIcon
                                onClick={() => removeField(setCertifications, certifications, index)}
                                className="text-red-500 cursor-pointer hover:text-red-700"/>
                        )}
                    </div>
                ))}
                <button
                    onClick={() => addField(setCertifications, certifications)}
                    className="bg-[#2d21ce]  text-white retro-btn">
                    + Add another certification
                </button>
            </section>

            {/* Evaluations Section */}
            <section className='border background-color p-4'>
                <div className='border-b mb-2'>
                    <h2 className="text-[16px] font-semibold mb-2 text-black">Caregiver Evaluations</h2>
                </div>
                {evaluations.map((item, index) => (
                    <div key={index} className="flex flex-wrap items-center gap-5 mb-2 relative py-2">
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-black'>NAME</label>
                            <select
                                value={item.type}
                                onChange={(e) => handleChange(setEvaluations, evaluations, index, 'type', e.target.value)}
                                className="retro-input ">
                                <option value="">Select an Evaluation...</option>
                                <option value="Quarterly Review">Quarterly Review</option>
                                <option value="Annual Evaluation">Annual Evaluation</option>
                            </select>
                        </div>
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-black'>EXP. DATE</label>
                            <input
                                type="date"
                                value={item.date}
                                onChange={(e) => handleChange(setEvaluations, evaluations, index, 'date', e.target.value)}
                                className="retro-input"/>
                        </div>
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-black'>REMINDER</label>
                            <select
                                value={item.frequency}
                                onChange={(e) => handleChange(setEvaluations, evaluations, index, 'frequency', e.target.value)}
                                className="retro-input">
                                <option>7 Days</option>
                                <option>14 Days</option>
                                <option>30 Days</option>
                            </select>
                        </div>
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-black'>NOTE</label>
                            <input
                                type="text"
                                value={item.note}
                                placeholder="Note"
                                onChange={(e) => handleChange(setEvaluations, evaluations, index, 'note', e.target.value)}
                                className="retro-input"/>
                        </div>
                        {index > 0 && (
                            <DeleteIcon
                                onClick={() => removeField(setEvaluations, evaluations, index)}
                                className="text-red-500 cursor-pointer hover:text-red-700"/>
                        )}
                    </div>
                ))}
                <button
                    onClick={() => addField(setEvaluations, evaluations)}
                    className="bg-[#2d21ce]  text-white retro-btn">
                    + Add another evaluation
                </button>
            </section>

            {/* Care Plan Signatures */}
            <section className='border background-color p-4'>
                <div className='border-b mb-2'>
                    <h2 className="text-[16px] font-semibold mb-2 text-black">Care Plan Signatures</h2>
                </div>
                <div className="border border-gray-300 p-3 text-center rounded-md text-black text-[14px] italic">
                    No signatures stored (or no care plans found)
                </div>
            </section>

            {/* CareAcademy Section */}
            <section className='border background-color p-4'>
                <div className='border-b mb-2'>
                    <h2 className="text-[16px] font-semibold mb-2 text-black">CareAcademy</h2>
                </div>

                <div className="flex flex-wrap gap-x-12 gap-y-4 py-4 px-2">
                    <div className='flex flex-row gap-2 items-center w-[45%]'>
                        <label className='text-[14px] text-black w-28'>STATUS</label>
                        <select
                            value={careAcademy.status}
                            onChange={(e) => setCareAcademy({ ...careAcademy, status: e.target.value })}
                            className="retro-input">
                            <option value="">Select status</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                            <option value="Not Started">Not Started</option>
                        </select>
                    </div>

                    <div className='flex flex-row gap-2 items-center w-[45%]'>
                        <label className='text-[14px] text-black w-28'>LOCATION</label>
                        <input
                            type="text"
                            value={careAcademy.location}
                            onChange={(e) => setCareAcademy({ ...careAcademy, location: e.target.value })}
                            placeholder="e.g. Online"
                            className="retro-input"/>
                    </div>

                    <div className='flex flex-row gap-2 items-center w-[45%]'>
                        <label className='text-[14px] text-black w-28'>ENROLLED</label>
                        <input
                            type="date"
                            value={careAcademy.enrolledDate}
                            onChange={(e) => setCareAcademy({ ...careAcademy, enrolledDate: e.target.value })}
                            className="retro-input"/>
                    </div>

                    <div className='flex flex-row gap-2 items-center w-[45%]'>
                        <label className='text-[14px] text-black w-28'>LAST ACTIVITY</label>
                        <input
                            type="date"
                            value={careAcademy.lastActivity}
                            onChange={(e) => setCareAcademy({ ...careAcademy, lastActivity: e.target.value })}
                            className="retro-input"/>
                    </div>
                </div>
            </section>
        </div>
    );
}


const Certifications = ({certifications, setCertifications}) => {

    useEffect(() => {
        const dummyData = [
            {
                id: '1',
                name: 'Nursing_Certificate.pdf',
                icon: <PictureAsPdfIcon fontSize="large" className="text-red-500" />,
                fileUrl: '/path/to/Nursing_Certificate.pdf'
            },
            {
                id: '2',
                name: 'CPR_Training.docx',
                icon: <DescriptionIcon fontSize="large" className="text-blue-500" />,
                fileUrl: '/path/to/CPR_Training.docx'
            }
        ];
        setCertifications(dummyData);
    }, []);

    const getFileIcon = (fileName) => {
        const ext = fileName.split('.').pop().toLowerCase();

        if (ext === 'pdf') {
            return <PictureAsPdfIcon fontSize="large" className="text-red-500" />;
        } else if (['doc', 'docx'].includes(ext)) {
            return <DescriptionIcon fontSize="large" className="text-blue-500" />;
        } else if (['csv', 'xls', 'xlsx'].includes(ext)) {
            return <DescriptionIcon fontSize="large" className="text-lime-500" />;
        } else {
            return <DescriptionIcon fontSize="large" className="text-yellow-500" />;
        }
    };

    const handleUpload = (event) => {
        const files = Array.from(event.target.files);
        const documentFiles = files.filter(file => file.type.includes('application'));

        const newCerts = documentFiles.map(file => ({
            id: URL.createObjectURL(file),
            file,
            name: file.name,
            icon: getFileIcon(file.name)
        }));

        setCertifications(prev => [...prev, ...newCerts]);
    };

    const handleDelete = (id) => {
        setCertifications(prev => prev.filter(cert => cert.id !== id));
    };

    const handleDownload = (cert) => {
        if (cert.file) {
            const url = URL.createObjectURL(cert.file);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', cert.name);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        } else if (cert.fileUrl) {
            const link = document.createElement('a');
            link.href = cert.fileUrl;
            link.setAttribute('download', cert.name);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    return (
        <div className="w-full flex flex-col gap-5 p-2 ">

            <div className="flex w-full justify-center">
                <label className="w-full border-2 border-dashed p-4 flex items-center gap-4 cursor-pointer hover:border-blue-600 transition-all">
                    <UploadIcon className="text-black" fontSize="large" />
                    <div>
                        <p className="font-semibold text-gray-800">Upload Certification</p>
                        <p className="text-sm text-black">Select Here To Upload</p>
                    </div>
                    <input
                        type="file"
                        accept="application/*"
                        multiple
                        className="hidden"
                        onChange={handleUpload}/>
                </label>
            </div>

            <div className="flex flex-row flex-wrap gap-6 text-center">
                {certifications.map(cert => (
                    <div key={cert.id} className="flex flex-col items-center background-color p-4 border">
                        <div className="mb-2">{cert.icon}</div>
                        <p className="text-sm font-medium truncate w-full">{cert.name}</p>
                        <div className="flex gap-2 mt-3">
                            <button
                                onClick={() => handleDownload(cert)}
                                className="text-blue-600 hover:text-blue-800">
                                <DownloadIcon fontSize="small" />
                            </button>
                            <button
                                onClick={() => handleDelete(cert.id)}
                                className="text-red-600 hover:text-red-800">
                                <DeleteIcon fontSize="small" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}