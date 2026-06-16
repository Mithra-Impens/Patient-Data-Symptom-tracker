import React, {useState, useEffect, useRef} from "react";
import Navbar from "./components/Navbar";
import PatientContext from "./context/PatientContext";
import Dashboard from "./components/Dashboard";
import usePatients from "./hooks/usePatients";
import "./App.css";

function App() {
  console.log("Component Rendered");

  // Context Data
  const patientData = {
    name: "John Doe",
    email: "patient@test.com"
  };

  // API Data
  const { users } = usePatients();

  // Symptoms List
  const [symptoms, setSymptoms] = useState([]);

  // useRef Input
  const symptomRef = useRef();

  useEffect(() => {
    symptomRef.current.focus();
  }, []);

  const addSymptom = () => {
    const symptom = symptomRef.current.value;

    if (symptom.trim() === "") {
      return;
    }

    setSymptoms([...symptoms, symptom]);

    symptomRef.current.value = "";
    symptomRef.current.focus();
  };

  // useState vs useRef
  const [stateInput, setStateInput] = useState("");

  const refInput = useRef();

  return (
  <PatientContext.Provider value={patientData}>
    <div className="app-container">
      <div className="dashboard">

        <Navbar />

        <div className="section">
          <Dashboard />
        </div>

        <hr />

        <div className="section">
          <h2>Patient List (API Data)</h2>

          <ul>
            {users.map((user) => (<li key={user.id}>{user.name}</li>))}
          </ul>
        </div>

        <hr />

        <div className="section">
          <h2>Symptom Tracker</h2>

          <input
            type="text"
            placeholder="Enter Symptom"
            ref={symptomRef}
          />

          <button onClick={addSymptom}>
            Add Symptom
          </button>

          <h3>Symptoms List</h3>
          

          <ul>
            {symptoms.map((symptom, index) => (<li key={index}>{symptom}</li>))}
          </ul>
        </div>

        <hr />

        <div className="section">
          <h2>useState vs useRef</h2>

          <h4>Input-useState</h4>

          <input
            type="text"
            value={stateInput}
            onChange={(e) => setStateInput(e.target.value)}
          />

          <h4>Input-useRef</h4>

          <input
            type="text"
            ref={refInput}
          />
        </div>

      </div>
    </div>
  </PatientContext.Provider>
);
}

export default App;
