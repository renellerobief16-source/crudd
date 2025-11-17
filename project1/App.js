import React from 'react';
import PatientManagement from './App';
import './App.css';

function CRUDApp() {
  return (
    <div className="crud-app">
      <h2>Patient Record Management</h2>
      <PatientManagement />
    </div>
  );
}

export default CRUDApp;
