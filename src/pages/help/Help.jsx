import React, { useState } from 'react';
import {
    Mail,
    Phone,
    User,
    MessageCircle,
    Send,
    FileText,
    AlertCircle,
    HelpCircle
} from 'lucide-react';

const Help = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        category: '',
        priority: '',
        message: '',
        attachments: []
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionStatus, setSubmissionStatus] = useState(null);

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        if (name === 'attachments') {
            const fileList = Array.from(files).slice(0, 3);
            setFormData(prev => ({
                ...prev,
                [name]: fileList
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmissionStatus(null);

        try {
            await new Promise(resolve => setTimeout(resolve, 2000));

            setSubmissionStatus('success');
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                category: '',
                priority: '',
                message: '',
                attachments: []
            });
        } catch (error) {
            setSubmissionStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const supportCategories = [
        'Technical Support',
        'Billing Inquiry',
        'Feature Request',
        'Account Issues',
        'Other'
    ];

    return (
        <div className="flex justify-center items-start bg-gray-100 p-6">
            <div className="w-full">

                {/* Contact Form Card */}
                <div className="shadow-lg border w-full">
                    <h2 className="text-xl p-4 font-bold text-gray-800 mb-6 border-b background-color pb-2 flex items-center">
                        <HelpCircle className="mr-2" size={24} />
                        Submit a Ticket
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4 p-4">

                        {/* Status Messages */}
                        {submissionStatus === 'success' && (
                            <div className="p-3 bg-green-100 border border-green-500 text-green-800 text-sm font-semibold">
                                Success! Your support request has been submitted.
                            </div>
                        )}
                        {submissionStatus === 'error' && (
                            <div className="p-3 bg-red-100 border border-red-500 text-red-800 text-sm font-semibold">
                                Error! There was a problem submitting your request.
                            </div>
                        )}

                        <div className="grid md:grid-cols-2 gap-4">
                            {/* Full Name */}
                            <div className="relative">
                                <label className="block text-xs font-medium text-gray-700 mb-1">Full Name</label>
                                <User size={18} className="absolute left-3 top-8 text-gray-400" />
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="pl-10 w-full h-10 border  outline-none text-sm"
                                    placeholder="Your full name"
                                />
                            </div>

                            {/* Email */}
                            <div className="relative">
                                <label className="block text-xs font-medium text-gray-700 mb-1">Email</label>
                                <Mail size={18} className="absolute left-3 top-8 text-gray-400" />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="pl-10 w-full h-10 border  outline-none text-sm"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            {/* Phone */}
                            <div className="relative">
                                <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number</label>
                                <Phone size={18} className="absolute left-3 top-8 text-gray-400" />
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="pl-10 w-full h-10 border  outline-none text-sm"
                                    placeholder="Optional"
                                />
                            </div>

                            {/* Priority */}
                            <div className="relative">
                                <label className="block text-xs font-medium text-gray-700 mb-1">Priority</label>
                                <AlertCircle size={18} className="absolute left-3 top-8 text-gray-400 pointer-events-none" />
                                <select
                                    name="priority"
                                    value={formData.priority}
                                    onChange={handleChange}
                                    required
                                    className="pl-10 w-full h-10 border  outline-none text-sm appearance-none"
                                >
                                    <option value="">Select Priority</option>
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                    <option value="urgent">Urgent</option>
                                </select>
                            </div>
                        </div>

                        {/* Category */}
                        <div className="relative">
                            <label className="block text-xs font-medium text-gray-700 mb-1">Support Category</label>
                            <MessageCircle size={18} className="absolute left-3 top-8 text-gray-400 pointer-events-none" />
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                                className="pl-10 w-full h-10 border  outline-none text-sm appearance-none"
                            >
                                <option value="">Select Category</option>
                                {supportCategories.map(category => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Message */}
                        <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Your Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows={4}
                                className="w-full p-3 border  outline-none text-sm resize-none"
                                placeholder="Describe your issue in detail..."
                            />
                        </div>

                        {/* Attachments */}
                        <div>
                            <label className="text-xs font-medium text-gray-700 mb-1 flex items-center">
                                <FileText size={16} className="mr-1" /> Attachments (Max 3)
                            </label>
                            <input
                                type="file"
                                name="attachments"
                                multiple
                                onChange={handleChange}
                                accept=".pdf,.doc,.docx,.jpg,.png"
                                className="w-full text-sm file:mr-4 file:py-1 file:px-2 file file:border-0 file:text-sm file:font-semibold file:bg-gray-200 file:text-gray-700 hover:file:bg-gray-300"
                            />
                            {formData.attachments.length > 0 && (
                                <div className="mt-2 text-xs text-gray-600 space-y-1">
                                    {formData.attachments.map((file, index) => (
                                        <div key={index} className="flex items-center">
                                            <FileText size={12} className="mr-1 inline" />
                                            {file.name}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold p-3 flex items-center justify-center mt-4 transition-colors"
                        >
                            <Send className="mr-2" size={18} />
                            {isSubmitting ? 'Submitting...' : 'Submit Ticket'}
                        </button>
                    </form>

                    {/* Support Info Row */}
                    <div className="mt-6 border-t p-4 background-color  pt-4 flex flex-col md:flex-row md:justify-between md:items-center space-y-2 md:space-y-0 text-gray-700 text-sm">
                        <div className="flex items-center">
                            <Mail className="mr-2" size={16} />
                            support@company.com
                        </div>
                        <div className="flex items-center">
                            <Phone className="mr-2" size={16} />
                            +1 (555) 123-4567
                        </div>
                        <div>
                            <span className="font-semibold">Operating Hours:</span> Mon-Fri 9 AM - 6 PM, Sat 10 AM - 4 PM EST
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Help;
