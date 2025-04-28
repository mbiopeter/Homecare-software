import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import DataTable from '../../components/Table';
import { ChevronDown, ChevronUp } from 'react-feather';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const MyAxis = () => {
  // State for form visibility toggle
  const [isFormVisible, setIsFormVisible] = useState(true);
  
  // State for form inputs
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'admin', // Default role
    accessLevel: 'standard', // Standard, elevated, or full
  });
  
  // State to track if we're editing an existing admin
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // State for admins list
  const [admins, setAdmins] = useState([]);
  
  // State for error/success messages
  const [message, setMessage] = useState({ text: '', type: '' });
  
  // Mock function to fetch existing admins - replace with actual API call
  useEffect(() => {
    // This would be your actual API call
    const fetchAdmins = async () => {
      try {
        // Simulating API response with mock data
        const response = [
          { id: 1, firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com', phone: '555-123-4567', accessLevel: 'full' },
          { id: 2, firstName: 'Jane', lastName: 'Smith', email: 'jane.smith@example.com', phone: '555-987-6543', accessLevel: 'standard' }
        ];
        setAdmins(response);
      } catch (error) {
        setMessage({ text: 'Failed to load admins', type: 'error' });
      }
    };
    
    fetchAdmins();
  }, []);
  
  // Toggle form visibility
  const toggleFormVisibility = () => {
    setIsFormVisible(!isFormVisible);
  };
  
  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  // Handle form submission (both add and edit)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      setMessage({ text: 'Passwords do not match', type: 'error' });
      toast.error("Passwords do not match");
      return;
    }
    
    try {
      if (isEditing) {
        // Update existing admin
        const updatedAdmins = admins.map(admin => {
          if (admin.id === editingId) {
            return {
              ...admin,
              firstName: formData.firstName,
              lastName: formData.lastName,
              email: formData.email,
              phone: formData.phone,
              accessLevel: formData.accessLevel
            };
          }
          return admin;
        });
        
        setAdmins(updatedAdmins);
        setMessage({ text: 'Admin updated successfully', type: 'success' });
        toast.success("Admin updated successfully!");
        
        // Reset editing state
        setIsEditing(false);
        setEditingId(null);
      } else {
        // Add new admin
        const newAdmin = {
          id: admins.length + 1,
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          accessLevel: formData.accessLevel
        };
        
        setAdmins([...admins, newAdmin]);
        setMessage({ text: 'Admin added successfully', type: 'success' });
        toast.success("Admin added successfully!");
      }
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        role: 'admin',
        accessLevel: 'standard',
      });
    } catch (error) {
      const actionType = isEditing ? 'update' : 'add';
      setMessage({ text: `Failed to ${actionType} admin`, type: 'error' });
      toast.error(`Failed to ${actionType} admin`);
    }
  };
  
  // Handle edit admin action
  const handleEditAdmin = (id) => {
    const adminToEdit = admins.find(admin => admin.id === id);
    if (adminToEdit) {
      setFormData({
        firstName: adminToEdit.firstName,
        lastName: adminToEdit.lastName,
        email: adminToEdit.email,
        phone: adminToEdit.phone,
        password: '',
        confirmPassword: '',
        role: 'admin',
        accessLevel: adminToEdit.accessLevel
      });
      
      setIsEditing(true);
      setEditingId(id);
      setIsFormVisible(true); // Ensure form is visible
      
      // Scroll to form
      window.scrollTo({ top: 0, behavior: 'smooth' });
      toast.info("Editing admin information");
    }
  };
  
  // Handle delete admin action
  const handleDeleteAdmin = (id) => {
    // Ask for confirmation before deleting
    if (window.confirm("Are you sure you want to delete this admin?")) {
      setAdmins(admins.filter(admin => admin.id !== id));
      setMessage({ text: 'Admin removed successfully', type: 'success' });
      toast.success("Admin deleted successfully!");
      
      // If we were editing this admin, reset the form
      if (isEditing && editingId === id) {
        setIsEditing(false);
        setEditingId(null);
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          password: '',
          confirmPassword: '',
          role: 'admin',
          accessLevel: 'standard',
        });
      }
    }
  };
  
  // Define columns for DataTable
  const columns = [
    { Header: 'Name', accessor: 'name' },
    { Header: 'Email', accessor: 'email' },
    { Header: 'Access Level', accessor: 'accessLevel' },
    { 
      Header: 'Actions', 
      accessor: 'actions' // Added accessor for consistency
    }
  ];

  // Transform admins data for the DataTable format
  const tableData = admins.map(admin => ({
    id: admin.id,
    name: `${admin.firstName} ${admin.lastName}`,
    email: admin.email,
    accessLevel: (
      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
        ${admin.accessLevel === 'full' ? 'bg-purple-100 text-purple-800' : 
          admin.accessLevel === 'elevated' ? 'bg-blue-100 text-blue-800' : 
          'bg-green-100 text-green-800'}`}>
        {admin.accessLevel.charAt(0).toUpperCase() + admin.accessLevel.slice(1)}
      </span>
    ),
    actions: (
      <div className="flex justify-center items-center gap-3">
        <EditIcon 
          fontSize="small" 
          color="primary" 
          onClick={() => handleEditAdmin(admin.id)}
          className="cursor-pointer"
        />
        <DeleteIcon 
          fontSize="small" 
          color="error" 
          onClick={() => handleDeleteAdmin(admin.id)}
          className="cursor-pointer"
        />
      </div>
    )
  }));
  
  return (
    <div className="p-6 max-w-7xl mx-auto" style={{ fontSize: '13px' }}>
      {/* Message display */}
      {message.text && (
        <div className={`p-4 mb-6 rounded ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message.text}
        </div>
      )}
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Add Admin Form with Toggle */}
        <div className="bg-white rounded-lg shadow-md">
          <div 
            className="flex justify-between items-center p-4 cursor-pointer bg-gray-50 rounded-t-lg"
            onClick={toggleFormVisibility}
          >
            <h2 className="text-xl font-semibold">
              {isEditing ? 'Edit Admin' : 'Add New Admin'}
            </h2>
            <div className="p-1 rounded-full hover:bg-gray-200 transition-colors">
              {isFormVisible ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </div>
          </div>
          
          {isFormVisible && (
            <div className="p-6 overflow-y-auto max-h-[70vh]">
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>
                
                <div className="mb-4">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                      {isEditing ? 'New Password (leave blank to keep current)' : 'Password'}
                    </label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required={!isEditing}
                    />
                  </div>
                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required={!isEditing}
                    />
                  </div>
                </div>
                
                <div className="mb-6">
                  <label htmlFor="accessLevel" className="block text-sm font-medium text-gray-700 mb-1">Access Level</label>
                  <select
                    id="accessLevel"
                    name="accessLevel"
                    value={formData.accessLevel}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="standard">Standard - Basic administrative functions</option>
                    <option value="elevated">Elevated - Add/remove caregivers, clients</option>
                    <option value="full">Full Access - Complete system control</option>
                  </select>
                </div>
                
                <div className="flex space-x-2">
                  <button 
                    type="submit" 
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-300"
                  >
                    {isEditing ? 'Update Admin' : 'Add Admin'}
                  </button>
                  
                  {isEditing && (
                    <button 
                      type="button"
                      onClick={() => {
                        setIsEditing(false);
                        setEditingId(null);
                        setFormData({
                          firstName: '',
                          lastName: '',
                          email: '',
                          phone: '',
                          password: '',
                          confirmPassword: '',
                          role: 'admin',
                          accessLevel: 'standard',
                        });
                      }}
                      className="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-md transition duration-300"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
        
        {/* Existing Admins List with DataTable component */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Existing Admins</h2>
          <div className="overflow-auto shadow-xl border-[1px] border-[#ddd] rounded-[10px]">
            <ToastContainer />
            {admins.length === 0 ? (
              <p className="text-gray-500 p-4">No admins found.</p>
            ) : (
              <DataTable 
                columns={columns} 
                data={tableData} 
                pageName={'ADMIN LIST'} 
              />
            )}
          </div>
          
          {/* Mobile toggle bar with icon-only buttons */}
          <div className="lg:hidden mt-4 bg-gray-50 p-3 rounded-md shadow-sm">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Actions</span>
              <div className="flex space-x-3">
                <button 
                  className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                  onClick={() => admins.length > 0 && handleEditAdmin(admins[0].id)}
                  title="Edit Admin"
                  disabled={admins.length === 0}
                >
                  <EditIcon fontSize="small" sx={{ color: "#1976d2" }} />
                </button>
                <button 
                  className="p-2 rounded-full bg-red-100 hover:bg-red-200 transition-colors"
                  onClick={() => admins.length > 0 && handleDeleteAdmin(admins[0].id)}
                  title="Delete Admin"
                  disabled={admins.length === 0}
                >
                  <DeleteIcon fontSize="small" sx={{ color: "#d32f2f" }} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyAxis;