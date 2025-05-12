import React from 'react';

const ResponsiblePartiesForm = () => {
    return (
        <form className="w-full mx-auto bg-white rounded-lg shadow-md p-4 space-y-8">
            {/* Family Members & Guardians */}
            <section>
                <h3 className="text-lg font-semibold text-gray-700">Family Members & Guardians</h3>
                <div className="flex justify-end">
                    <button type="button" className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm flex items-center">
                        <span className="mr-1">+</span> Add Family Member
                    </button>
                </div>
                <div className="border rounded-lg p-3 bg-gray-50 mt-3">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-lg mr-3">
                                JD
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-800 text-sm">Jane Doe</h4>
                                <p className="text-xs text-gray-600">Daughter</p>
                            </div>
                        </div>
                        <div className="flex space-x-1">
                            <button type="button" className="p-1 text-gray-500 hover:bg-gray-50 rounded" aria-label="Edit family member">
                                ✏
                            </button>
                            <button type="button" className="p-1 text-red-600 hover:bg-red-50 rounded" aria-label="Remove family member">
                                🗑
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Power of Attorney */}
            <section>
                <h3 className="text-lg font-semibold text-gray-700">Power of Attorney Details</h3>
                <div className="flex items-center mb-3">
                    <input type="checkbox" id="same-as-client-poa" className="w-3 h-3 text-blue-600" />
                    <label htmlFor="same-as-client-poa" className="ml-2 text-xs font-medium text-gray-700">Same as Client</label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                        <InputField label="POA Name" placeholder="Full Name" />
                        <InputField label="Relationship" placeholder="Relationship to client" />
                        <InputField label="Phone Number" placeholder="(555) 123-4567" type="tel" />
                    </div>
                    <div className="space-y-3">
                        <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">POA Document</label>
                            <input type="file" className="text-xs" />
                        </div>
                        <InputField label="Document Expiry Date" type="date" />
                        <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">POA Type</label>
                            <select className="form-select">
                                <option>Medical POA</option>
                                <option>Financial POA</option>
                                <option>General POA</option>
                                <option>Limited POA</option>
                            </select>
                        </div>
                    </div>
                </div>
            </section>

            {/* Billing Contact */}
            <section>
                <h3 className="text-lg font-semibold text-gray-700">Billing Contact</h3>
                <div className="rounded-lg border border-gray-200 p-3 space-y-3">
                    <div className="flex items-center mb-3">
                        <input type="checkbox" id="same-as-client-billing" className="w-3 h-3 text-blue-600" />
                        <label htmlFor="same-as-client-billing" className="ml-2 text-xs font-medium text-gray-700">Same as Client</label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <InputField label="Full Name" placeholder="Full Name" />
                        <InputField label="Relationship" placeholder="Relationship to client" />
                        <InputField label="Email" placeholder="email@example.com" type="email" />
                        <InputField label="Phone Number" placeholder="(555) 123-4567" type="tel" />
                        <div className="col-span-2">
                            <label className="block text-xs font-medium text-gray-700 mb-1">Billing Address</label>
                            <textarea className="form-input w-full text-xs" rows="2" placeholder="Street Address, City, State, ZIP" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Emergency Contact */}
            <section>
                <h3 className="text-lg font-semibold text-gray-700">Emergency Contact Information</h3>
                <div className="bg-red-50 border-l-4 border-red-500 p-3 mb-3 text-xs text-red-700">
                    Please provide at least one emergency contact. This information is crucial for emergency situations.
                </div>
                <div className="space-y-4">
                    <div className="border rounded-lg p-3">
                        <h4 className="font-medium text-gray-800 mb-2 text-sm">Primary Emergency Contact</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <InputField label="Full Name" />
                            <InputField label="Relationship" />
                            <InputField label="Phone Number" type="tel" />
                            <InputField label="Alternate Phone" type="tel" />
                        </div>
                    </div>
                    <div className="border rounded-lg p-3 bg-gray-50">
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="font-medium text-gray-800 text-sm">Secondary Emergency Contact</h4>
                            <button type="button" className="text-blue-600 hover:text-blue-800 text-xs">+ Add Secondary Contact</button>
                        </div>
                        <p className="text-xs text-gray-500 italic">No secondary contact added yet.</p>
                    </div>
                </div>
            </section>

            {/* Communication Preferences */}
            <section>
                <h3 className="text-lg font-semibold text-gray-700">Preferred Communication Mode</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                        <label className="block text-xs font-medium text-gray-700 mb-1">Preferred Contact Method</label>
                        <div className="space-y-1">
                            {['Phone Call', 'Text Message', 'Email', 'Client Portal'].map((method, idx) => (
                                <div className="flex items-center" key={idx}>
                                    <input type="radio" name="communication" id={`comm-${idx}`} className="w-3 h-3" />
                                    <label htmlFor={`comm-${idx}`} className="ml-2 text-xs text-gray-700">{method}</label>
                                </div>
                            ))}
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Best Time to Contact</label>
                            <select className="form-select">
                                <option>Morning (8am - 12pm)</option>
                                <option>Afternoon (12pm - 5pm)</option>
                                <option>Evening (5pm - 8pm)</option>
                                <option>Anytime</option>
                            </select>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <label className="block text-xs font-medium text-gray-700 mb-1">Communication Frequency</label>
                        <select className="form-select">
                            <option>Daily</option>
                            <option>Weekly</option>
                            <option>Bi-weekly</option>
                            <option>Monthly</option>
                            <option>As needed</option>
                        </select>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Special Instructions</label>
                        <textarea className="form-input w-full text-xs" rows="3" placeholder="Any special instructions for communication..." />
                    </div>
                </div>
            </section>
        </form>
    );
};

// Reusable Input Field
const InputField = ({ label, type = 'text', placeholder = '' }) => (
    <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">{label}</label>
        <input
            type={type}
            placeholder={placeholder || label}
            className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
        />
    </div>
);

export default ResponsiblePartiesForm;
