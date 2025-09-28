// src/components/Payroll.jsx
import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

export default function Payroll() {
  const [payrolls, setPayrolls] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayrolls();
  }, []);

  async function fetchPayrolls() {
    setLoading(true);

    // Fetch payrolls and join with employee name
    const { data, error } = await supabase
      .from('payrolls')
      .select(`
        id,
        pay_date,
        basic_salary,
        hra,
        bonus,
        deductions,
        net_salary,
        employees!inner(name)
      `)
      .order('pay_date', { ascending: false });

    if (error) {
      console.error('Error fetching payrolls:', error);
    } else {
      setPayrolls(data || []);
    }

    setLoading(false);
  }

  return (
    <div>
      <h2>Payroll</h2>
      {loading ? (
        <p>Loading payrolls...</p>
      ) : payrolls.length === 0 ? (
        <p>No payroll records found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ padding: 8 }}>Employee</th>
              <th style={{ padding: 8 }}>Pay Date</th>
              <th style={{ padding: 8 }}>Basic</th>
              <th style={{ padding: 8 }}>HRA</th>
              <th style={{ padding: 8 }}>Bonus</th>
              <th style={{ padding: 8 }}>Deductions</th>
              <th style={{ padding: 8 }}>Net Salary</th>
            </tr>
          </thead>
          <tbody>
            {payrolls.map((p) => (
              <tr key={p.id}>
                <td style={{ padding: 8 }}>{p.employees.name}</td>
                <td style={{ padding: 8 }}>{p.pay_date}</td>
                <td style={{ padding: 8 }}>{p.basic_salary || 0}</td>
                <td style={{ padding: 8 }}>{p.hra || 0}</td>
                <td style={{ padding: 8 }}>{p.bonus || 0}</td>
                <td style={{ padding: 8 }}>{p.deductions || 0}</td>
                <td style={{ padding: 8 }}>{p.net_salary || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
