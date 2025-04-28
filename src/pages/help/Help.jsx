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
      // Handle file attachments
      const fileList = Array.from(files).slice(0, 3); // Limit to 3 files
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

    // Here you would typically send the form data to your backend
    try {
      // Simulating form submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmissionStatus('success');
      // Reset form after successful submission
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
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-4xl grid md:grid-cols-2">
        {/* Support Information Section */}
        <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white p-8 rounded-l-2xl hidden md:block">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center">
              <HelpCircle className="mr-3" size={36} />
              Help & Support
            </h2>
            <p className="text-base opacity-80">
              We're here to help you! Submit your inquiry and our support team will get back to you as soon as possible.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center text-sm">
                <Mail className="mr-3" />
                <span>support@company.com</span>
              </div>
              <div className="flex items-center text-sm">
                <Phone className="mr-3" />
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
            
            <div className="bg-white/10 p-4 rounded-xl">
              <h3 className="font-semibold mb-2 text-base">Support Hours</h3>
              <p className="text-sm">Monday - Friday: 9 AM - 6 PM EST</p>
              <p className="text-sm">Saturday: 10 AM - 4 PM EST</p>
              <p className="text-sm">Sunday: Closed</p>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 flex items-center text-sm">
                  <User className="mr-2" size={18} />
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 transition text-sm"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block mb-2 flex items-center text-sm">
                  <Mail className="mr-2" size={18} />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 transition text-sm"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 flex items-center text-sm">
                  <Phone className="mr-2" size={18} />
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 transition text-sm"
                  placeholder="Optional"
                />
              </div>
              <div>
                <label className="block mb-2 flex items-center text-sm">
                  <AlertCircle className="mr-2" size={18} />
                  Priority
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 transition text-sm"
                >
                  <option value="">Select Priority</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block mb-2 flex items-center text-sm">
                <MessageCircle className="mr-2" size={18} />
                Support Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 transition text-sm"
              >
                <option value="">Select Category</option>
                {supportCategories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-2 flex items-center text-sm">
                <FileText className="mr-2" size={18} />
                Attachments (Optional)
              </label>
              <input
                type="file"
                name="attachments"
                multiple
                onChange={handleChange}
                accept=".pdf,.doc,.docx,.jpg,.png"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 transition text-sm"
              />
              {formData.attachments.length > 0 && (
                <div className="mt-2 text-xs text-gray-600">
                  {formData.attachments.map((file, index) => (
                    <div key={index}>{file.name}</div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block mb-2 flex items-center text-sm">
                <MessageCircle className="mr-2" size={18} />
                Your Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 transition text-sm"
                placeholder="Describe your issue or inquiry in detail..."
              />
            </div>

            {submissionStatus === 'success' && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative text-sm" role="alert">
                Your support request has been submitted successfully!
              </div>
            )}

            {submissionStatus === 'error' && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm" role="alert">
                There was an error submitting your request. Please try again.
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-700 text-white p-3 rounded-lg hover:opacity-90 transition flex items-center justify-center text-sm"
            >
              <Send className="mr-2" size={18} />
              {isSubmitting ? 'Submitting...' : 'Submit Support Request'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Help;

