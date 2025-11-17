import React from 'react';

function PatientTable({ patients = [], deletePatient, editPatient }) {
  if (patients.length === 0) return <p className="no-users">No patients registered yet.</p>;

  return (
    <div className="patient-table-container">
      <table className="patient-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>DOB</th>
            <th>Gender</th>
            <th>Contact</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p, index) => (
            <tr key={p.id}>
              <td>{index + 1}</td>
              <td>{p.fullName}</td>
              <td>{p.email}</td>
              <td>{p.dob}</td>
              <td>{p.gender}</td>
              <td>{p.contact}</td>
              <td>{p.address}</td>
              <td>
                <button className="edit-btn" onClick={() => editPatient(p)}>Edit</button>
                <button className="delete-btn" onClick={() => deletePatient(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PatientTable;
