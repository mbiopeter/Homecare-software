import React, { useState } from 'react';

// A simple reusable component for a section title
const SectionTitle = ({ title }) => (
  <h3 style={{ borderBottom: '1px solid #ccc', paddingBottom: '5px', marginTop: '20px' }}>
    {title}
  </h3>
);

const ResponsiblePartiesForm = () => {
  // 1. STATE MANAGEMENT (Simplified for a single POA and Billing Contact)
  const [familyContact, setFamilyContact] = useState({
    firstName: '',
    lastName: '',
    relationship: '',
    phone: '',
    email: '',
  });

  const [poaDetails, setPoaDetails] = useState({
    sameAsClient: false,
    name: '',
    relationship: '',
    phone: '',
    email: '',
    expiryDate: '',
    type: '',
  });

  const [billingContact, setBillingContact] = useState({
    fullName: '',
    relationship: '',
    email: '',
    phone: '',
    address: '',
  });
  
  const [emergencyContact, setEmergencyContact] = useState({
    fullName: '',
    relationship: '',
    phoneNumber: '',
    alternatePhone: '',
  });

  const handleChange = (setState) => (e) => {
    const { name, value, type, checked } = e.target;
    setState(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handlePoaChange = handleChange(setPoaDetails);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data Submitted:', { familyContact, poaDetails, billingContact, emergencyContact });
    // In a real app, you'd send this data to an API
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', border: '1px solid #eee' }}>
      <h2>Responsible Parties & Contacts</h2>

      {/* ---------------------------------------------------------------------- */}
      <SectionTitle title="Family Members & Guardians" />
      {/* Note: This section should ideally be an array of objects to handle + Add */}
      
      <div className="form-group" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
        <label>First Name* <input type="text" name="firstName" value={familyContact.firstName} onChange={handleChange(setFamilyContact)} required /></label>
        <label>Last Name* <input type="text" name="lastName" value={familyContact.lastName} onChange={handleChange(setFamilyContact)} required /></label>
        <label>Relationship* <input type="text" name="relationship" value={familyContact.relationship} onChange={handleChange(setFamilyContact)} required /></label>
        <label>Phone* <input type="tel" name="phone" value={familyContact.phone} onChange={handleChange(setFamilyContact)} required /></label>
        <label>Email* <input type="email" name="email" value={familyContact.email} onChange={handleChange(setFamilyContact)} required /></label>
      </div>
      {/* ---------------------------------------------------------------------- */}
      
      <SectionTitle title="Power of Attorney (POA) Details" />
      <div style={{ marginBottom: '15px' }}>
        <label>
          <input 
            type="checkbox" 
            name="sameAsClient" 
            checked={poaDetails.sameAsClient} 
            onChange={handlePoaChange} 
          />
          Same as client
        </label>
      </div>

      {!poaDetails.sameAsClient && (
        <div className="form-group" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
          <label>POA Name* <input type="text" name="name" value={poaDetails.name} onChange={handlePoaChange} required={!poaDetails.sameAsClient} /></label>
          <label>Relationship* <input type="text" name="relationship" value={poaDetails.relationship} onChange={handlePoaChange} required={!poaDetails.sameAsClient} /></label>
          <label>Phone* <input type="tel" name="phone" value={poaDetails.phone} onChange={handlePoaChange} required={!poaDetails.sameAsClient} /></label>
          <label>Email* <input type="email" name="email" value={poaDetails.email} onChange={handlePoaChange} required={!poaDetails.sameAsClient} /></label>
          <label>Document Expiry Date <input type="date" name="expiryDate" value={poaDetails.expiryDate} onChange={handlePoaChange} /></label>
          <label>POA Type* <input type="text" name="type" value={poaDetails.type} onChange={handlePoaChange} required /></label>
        </div>
      )}
      
      {/* ---------------------------------------------------------------------- */}

      <SectionTitle title="Billing Contact" />
      <div className="form-group" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
        <label>Full Name* <input type="text" name="fullName" value={billingContact.fullName} onChange={handleChange(setBillingContact)} required /></label>
        <label>Relationship* <input type="text" name="relationship" value={billingContact.relationship} onChange={handleChange(setBillingContact)} required /></label>
        <label>Email* <input type="email" name="email" value={billingContact.email} onChange={handleChange(setBillingContact)} required /></label>
        <label>Phone* <input type="tel" name="phone" value={billingContact.phone} onChange={handleChange(setBillingContact)} required /></label>
      </div>
      <div style={{ marginTop: '10px' }}>
        <label>Billing Address* <textarea name="address" value={billingContact.address} onChange={handleChange(setBillingContact)} required style={{ width: '100%', minHeight: '80px' }} />
        </label>
      </div>
      
      {/* ---------------------------------------------------------------------- */}

      <SectionTitle title="Communication Preferences" />
      <div style={{ marginBottom: '10px' }}>
        <label>Preferred Communication Mode*</label>
        <div>
          <label><input type="radio" name="commMode" value="Email" required /> Email</label>
          <label style={{ marginLeft: '15px' }}><input type="radio" name="commMode" value="Phone" /> Phone</label>
          <label style={{ marginLeft: '15px' }}><input type="radio" name="commMode" value="Text" /> Text</label>
        </div>
        <label style={{ display: 'block', marginTop: '10px' }}>Best Time to Contact</label>
        <select name="bestTime">
          <option value="">Select Time</option>
          <option value="morning">Morning (9am-12pm)</option>
          <option value="afternoon">Afternoon (12pm-5pm)</option>
        </select>
        <label style={{ display: 'block', marginTop: '10px' }}>Special Instructions
          <textarea name="instructions" style={{ width: '100%', minHeight: '50px' }} />
        </label>
      </div>

      {/* ---------------------------------------------------------------------- */}

      <SectionTitle title="Emergency Contact Information" />
      <p style={{ color: 'red' }}>Please provide at least one emergency contact.</p>
      
      <h4>Primary Emergency Contact</h4>
      <div className="form-group" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
        <label>Full Name* <input type="text" name="fullName" value={emergencyContact.fullName} onChange={handleChange(setEmergencyContact)} required /></label>
        <label>Relationship* <input type="text" name="relationship" value={emergencyContact.relationship} onChange={handleChange(setEmergencyContact)} required /></label>
        <label>Phone Number* <input type="tel" name="phoneNumber" value={emergencyContact.phoneNumber} onChange={handleChange(setEmergencyContact)} required /></label>
        <label>Alternate Phone <input type="tel" name="alternatePhone" value={emergencyContact.alternatePhone} onChange={handleChange(setEmergencyContact)} /></label>
      </div>
      <button type="button" style={{ marginTop: '10px' }}>+ Add Secondary Contact</button>

      {/* ---------------------------------------------------------------------- */}

      <button type="submit" style={{ display: 'block', width: '100%', padding: '10px', marginTop: '30px', backgroundColor: 'teal', color: 'white', border: 'none', cursor: 'pointer' }}>
        Save Responsible Parties
      </button>
    </form>
  );
};

export default ResponsiblePartiesForm;