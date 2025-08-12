import React, { useState } from 'react';
import { getDailyTotal, getMonthlyTotalsPerVendor, getMonthlyGrandTotal } from '../utils/calculations';

function getMonthOptions(records) {
  const months = new Set(records.map(r => r.date.slice(0, 7)));
  return Array.from(months).sort().map(m => {
    const [y, mo] = m.split('-');
    return { value: m, label: `${y}-${mo}` };
  });
}

export default function Reports({ records }) {
  const monthOpts = getMonthOptions(records);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedMonth, setSelectedMonth] = useState(monthOpts.at(-1)?.value || '');

  const dailyTotal = selectedDate ? getDailyTotal(records, selectedDate) : 0;
  const [year, month] = selectedMonth ? selectedMonth.split('-') : [null, null];
  const vendorTotals = selectedMonth ? getMonthlyTotalsPerVendor(records, year, month) : {};
  const grandTotal = selectedMonth ? getMonthlyGrandTotal(records, year, month) : 0;

  return (
    <div className="row g-4">
      <div className="col-12 col-md-6">
        <div className="card shadow-sm mb-3">
          <div className="card-body">
            <h5 className="card-title">Daily Total Cost</h5>
            <input type="date" className="form-control mb-2" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} />
            {selectedDate && (
              <div className="fw-bold">₹ {dailyTotal.toFixed(2)}</div>
            )}
          </div>
        </div>
      </div>
      <div className="col-12 col-md-6">
        <div className="card shadow-sm mb-3">
          <div className="card-body">
            <h5 className="card-title">Monthly Totals</h5>
            <select className="form-control mb-2" value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)}>
              <option value="">Select Month</option>
              {monthOpts.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            {selectedMonth && (
              <>
                <div className="mb-2">
                  <strong>Per Vendor:</strong>
                  <ul className="mb-0">
                    {Object.entries(vendorTotals).map(([vendor, total]) => (
                      <li key={vendor}>{vendor}: ₹ {total.toFixed(2)}</li>
                    ))}
                  </ul>
                </div>
                <div className="fw-bold">Grand Total: ₹ {grandTotal.toFixed(2)}</div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
