import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  User, 
  MessageCircle, 
  Send, 
  HelpCircle, 
  FileText, 
  AlertCircle 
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
    <div className="flex items-center justify-center min-h-screen bg-slate-50 p-6 font-sans">
      <div className="w-full max-w-5xl border-2 border-black background-color shadow-xl grid md:grid-cols-3">
        
        {/* Support Information Section - Retro Style Banner */}
        <div className="back-color text-white p-6 md:p-8 border-b-2 md:border-b-0 md:border-r-2 border-black col-span-1">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center border-b-2 border-white/50 pb-3">
              <HelpCircle className="mr-3" size={28} />
              SUPPORT CONSOLE
            </h2>
            <p className="text-sm opacity-90">
              Submit your inquiry using the form. Our dedicated support team will triage your request based on the priority you select.
            </p>
            
            <div className="space-y-3 pt-4">
              <div className="flex items-center text-sm font-semibold">
                <Mail className="mr-3" size={18} />
                <span>support@company.com</span>
              </div>
              <div className="flex items-center text-sm font-semibold">
                <Phone className="mr-3" size={18} />
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
            
            <div className="border-2 border-white/50 p-4 mt-6">
              <h3 className="font-bold mb-2 text-base">OPERATING HOURS</h3>
              <p className="text-sm">Mon - Fri: 9 AM - 6 PM EST</p>
              <p className="text-sm">Sat: 10 AM - 4 PM EST</p>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="p-6 md:p-8 col-span-2">
          
          <h2 className="text-xl font-bold dark-blue-text mb-6 border-b border-gray-300 pb-2">
            Submit New Ticket
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Status Messages */}
            {submissionStatus === 'success' && (
              <div className="mb-4 p-3 border-2 border-green-700 bg-green-300 dark-blue-text font-semibold text-sm">
                SUCCESS: Your support request has been submitted successfully!
              </div>
            )}
            {submissionStatus === 'error' && (
              <div className="mb-4 p-3 border-2 border-red-700 bg-red-300 dark-blue-text font-semibold text-sm">
                ERROR: There was an error submitting your request. Please try again.
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="relative">
                <label className="block text-xs font-medium dark-blue-text mb-1">Full Name</label>
                <User size={18} className="absolute left-2 top-7 text-gray-500" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="retro-input pl-8 w-full h-9 text-sm"
                  placeholder="Your full name"
                />
              </div>
              {/* Email Address */}
              <div className="relative">
                <label className="block text-xs font-medium dark-blue-text mb-1">Email Address</label>
                <Mail size={18} className="absolute left-2 top-7 text-gray-500" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="retro-input pl-8 w-full h-9 text-sm"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {/* Phone Number */}
              <div className="relative">
                <label className="block text-xs font-medium dark-blue-text mb-1">Phone Number</label>
                <Phone size={18} className="absolute left-2 top-7 text-gray-500" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="retro-input pl-8 w-full h-9 text-sm"
                  placeholder="Optional"
                />
              </div>
              {/* Priority */}
              <div className="relative">
                <label className="block text-xs font-medium dark-blue-text mb-1">Priority</label>
                <AlertCircle size={18} className="absolute left-2 top-7 text-gray-500 pointer-events-none" />
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  required
                  className="retro-input pl-8 w-full h-9 text-sm appearance-none"
                >
                  <option value="">Select Priority</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>

            {/* Support Category */}
            <div className="relative">
              <label className="block text-xs font-medium dark-blue-text mb-1">Support Category</label>
              <MessageCircle size={18} className="absolute left-2 top-7 text-gray-500 pointer-events-none" />
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="retro-input pl-8 w-full h-9 text-sm appearance-none"
              >
                <option value="">Select Category</option>
                {supportCategories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Your Message */}
            <div>
              <label className="block text-xs font-medium dark-blue-text mb-1">Your Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="retro-input w-full p-2 text-sm resize-none"
                placeholder="Describe your issue or inquiry in detail..."
              />
            </div>

            {/* Attachments */}
            <div>
              <label className="block text-xs font-medium dark-blue-text mb-1 flex items-center">
                <FileText size={16} className="mr-1" /> Attachments (Max 3)
              </label>
              <input
                type="file"
                name="attachments"
                multiple
                onChange={handleChange}
                accept=".pdf,.doc,.docx,.jpg,.png"
                className="retro-input w-full p-1 text-sm file:mr-4 file:py-1 file:px-2 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-gray-200 file:text-gray-700 hover:file:bg-gray-300"
              />
              {formData.attachments.length > 0 && (
                <div className="mt-2 text-xs text-gray-600 space-y-1 dark-blue-text">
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
              className="w-full retro-btn bg-[#2d21ce] text-white p-3 text-sm font-bold flex items-center justify-center mt-6"
            >
              <Send className="mr-2" size={18} />
              {isSubmitting ? 'TRANSMITTING...' : 'SUBMIT SUPPORT REQUEST'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Help;