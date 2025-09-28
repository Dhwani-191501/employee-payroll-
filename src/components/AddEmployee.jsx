// src/components/AddEmployee.jsx
import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

export default function AddEmployee() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [department, setDepartment] = useState('');
  const [salary, setSalary] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (!name || !salary) {
      alert('Please enter name and salary');
      return;
    }

    setLoading(true);

    const { error } = await supabase.from('employees').insert([
      {
        name,
        email: email || null,
        role: role || null,
        department: department || null,
        salary: parseFloat(salary),
      },
    ]);

    setLoading(false);

    if (error) {
      console.error('Insert error', error);
      alert('Error adding employee. Check console.');
    } else {
      navigate('/'); // redirect to EmployeeList
    }
  }

  return (
    <div>
      <h2>Add Employee</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: 480 }}>
        <div style={{ marginBottom: 8 }}>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Full name"
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 8 }}>
          <input
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email (optional)"
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 8 }}>
          <input
            value={role}
            onChange={e => setRole(e.target.value)}
            placeholder="Role (e.g. Developer)"
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 8 }}>
          <input
            value={department}
            onChange={e => setDepartment(e.target.value)}
            placeholder="Department (optional)"
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <input
            value={salary}
            onChange={e => setSalary(e.target.value)}
            placeholder="Salary (number)"
            type="number"
            step="0.01"
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <button type="submit" disabled={loading} style={{ padding: '8px 12px' }}>
          {loading ? 'Saving...' : 'Add Employee'}
        </button>
      </form>
    </div>
  );
}
