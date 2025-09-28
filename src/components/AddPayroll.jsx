// src/components/AddPayroll.jsx
import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

export default function AddPayroll() {
  const [employees, setEmployees] = useState([]);
  const [employeeId, setEmployeeId] = useState('');
  const [payDate, setPayDate] = useState('');
  const [basic, setBasic] = useState('');
  const [hra, setHra] = useState('');
  const [bonus, setBonus] = useState('');
  const [deductions, setDeductions] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEmployees();
  }, []);

  async function fetchEmployees() {
    const { data, error } = await supabase
      .from('employees')
      .select('id, name')
      .order('name');
    if (error) console.error('Error fetching employees:', error);
    else setEmployees(data || []);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!employeeId || !payDate || !basic) {
      alert('Please select employee, date, and basic salary.');
      return;
    }

    const netSalary =
      parseFloat(basic || 0) +
      parseFloat(hra || 0) +
      parseFloat(bonus || 0) -
      parseFloat(deductions || 0);

    setLoading(true);

    const { error } = await supabase.from('payrolls').insert([
      {
        employee_id: employeeId,
        pay_date: payDate,
        basic_salary: parseFloat(basic),
        hra: parseFloat(hra || 0),
        bonus: parseFloat(bonus || 0),
        deductions: parseFloat(deductions || 0),
        net_salary: netSalary,
      },
    ]);

    setLoading(false);

    if (error) {
      console.error('Error adding payroll:', error);
      alert('Error adding payroll. Check console.');
    } else {
      navigate('/payroll'); // redirect to payroll page
    }
  }

  return (
    <div>
      <h2>Add Payroll</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: 480 }}>
        <div style={{ marginBottom: 8 }}>
          <select
            value={employeeId}
            onChange={e => setEmployeeId(e.target.value)}
            style={{ width: '100%', padding: 8 }}
          >
            <option value="">Select Employee</option>
            {employees.map(emp => (
              <option key={emp.id} value={emp.id}>{emp.name}</option>
            ))}
          </select>
        </div>
        <div style={{ marginBottom: 8 }}>
          <input
            type="date"
            value={payDate}
            onChange={e => setPayDate(e.target.value)}
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 8 }}>
          <input
            type="number"
            placeholder="Basic Salary"
            value={basic}
            onChange={e => setBasic(e.target.value)}
            style={{ width: '100%', padding: 8 }}
            required
          />
        </div>
        <div style={{ marginBottom: 8 }}>
          <input
            type="number"
            placeholder="HRA"
            value={hra}
            onChange={e => setHra(e.target.value)}
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 8 }}>
          <input
            type="number"
            placeholder="Bonus"
            value={bonus}
            onChange={e => setBonus(e.target.value)}
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <input
            type="number"
            placeholder="Deductions"
            value={deductions}
            onChange={e => setDeductions(e.target.value)}
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <button type="submit" disabled={loading} style={{ padding: '8px 12px' }}>
          {loading ? 'Saving...' : 'Add Payroll'}
        </button>
      </form>
    </div>
  );
}
