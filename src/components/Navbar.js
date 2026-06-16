import React, { useContext } from "react";
import PatientContext from "../context/PatientContext";

function Navbar() {
  const patient = useContext(PatientContext);

  return (
    <div className="navbar">
      <h1>🏥 Patient Data & Symptom Tracker</h1>
      <p>Welcome, {patient.name}</p>
    </div>
  );
}

export default Navbar;