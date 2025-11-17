import React, { useState, useEffect } from 'react';

function PatientForm({ addPatient, editingPatient, updatePatient }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [contact, setContact] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    if (editingPatient) {
      setFullName(editingPatient.fullName || '');
      setEmail(editingPatient.email || '');
      setDob(editingPatient.dob || '');
      setGender(editingPatient.gender || '');
      setContact(editingPatient.contact || '');
      setAddress(editingPatient.address || '');
    } else {
      setFullName('');
      setEmail('');
      setDob('');
      setGender('');
      setContact('');
      setAddress('');
    }
  }, [editingPatient]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!fullName || !email) {
      alert('Full Name and Email are required.');
      return;
    }

    const patientData = { fullName, email, dob, gender, contact, address };

    if (editingPatient) {
      updatePatient(editingPatient.id, patientData);
    } else {
      addPatient(patientData);
    }

    setFullName('');
    setEmail('');
    setDob('');
    setGender('');
    setContact('');
    setAddress('');
  };

  return (
    <form className="patient-form" onSubmit={handleSubmit}>
      <h2>{editingPatient ? 'Update Patient' : 'Add New Patient'}</h2>
      <input
        type="text"
        placeholder="Full Name"
        value={fullName}
        onChange={e => setFullName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type="date"
        value={dob}
        onChange={e => setDob(e.target.value)}
      />
      <select value={gender} onChange={e => setGender(e.target.value)}>
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
      <input
        type="text"
        placeholder="Contact Number"
        value={contact}
        onChange={e => setContact(e.target.value)}
      />
      <textarea
        placeholder="Address"
        value={address}
        onChange={e => setAddress(e.target.value)}
      ></textarea>
      <button type="submit">
        {editingPatient ? 'Update Patient' : 'Add Patient'}
      </button>
    </form>
  );
}

export default PatientForm;
