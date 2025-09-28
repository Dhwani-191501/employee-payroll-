// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import EmployeeList from './components/EmployeeList';
import AddEmployee from './components/AddEmployee';
import Payroll from './components/Payroll';
import AddPayroll from './components/AddPayroll';

function App() {
  return (
    <Router>
      <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
        <h1>Employee Payroll System</h1>

        <nav style={{ marginBottom: 16 }}>
          <Link to="/" style={{ marginRight: 12 }}>Employees</Link>
          <Link to="/add" style={{ marginRight: 12 }}>Add Employee</Link>
          <Link to="/payroll">Payroll</Link>
          <Link to="/add-payroll" style={{ marginRight: 12 }}>Add Payroll</Link>

        </nav>

        <Routes>
          <Route path="/" element={<EmployeeList />} />
          <Route path="/add" element={<AddEmployee />} />
          <Route path="/payroll" element={<Payroll />} />
          <Route path="/add-payroll" element={<AddPayroll />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
