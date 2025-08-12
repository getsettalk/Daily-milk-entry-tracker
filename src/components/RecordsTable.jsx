
import React from 'react';

function formatDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}-${m}-${y}`;
}

function groupByMonth(records) {
  const groups = {};
  records.forEach((r, i) => {
    const [y, m] = r.date.split('-');
    const key = `${y}-${m}`;
    if (!groups[key]) groups[key] = [];
    groups[key].push({ ...r, _idx: i });
  });
  return groups;
}

export default function RecordsTable({ records, onDelete }) {
  if (!records.length) {
    return <div className="alert alert-info">No records yet</div>;
  }
  const grouped = groupByMonth(records);
  return (
    <div className="table-responsive">
      {Object.keys(grouped).sort((a, b) => b.localeCompare(a)).map(monthKey => (
        <div key={monthKey} className="mb-4">
          <div className="fw-bold fs-5 mb-2 text-primary">
            {(() => {
              const [y, m] = monthKey.split('-');
              return `${m}-${y}`;
            })()}
          </div>
          <table className="table table-striped table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Date</th>
                <th>Vendor</th>
                <th>Animal</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Session</th>
                <th>Total Cost</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {grouped[monthKey].map(r => (
                <tr key={r._idx}>
                  <td>{formatDate(r.date)}</td>
                  <td>{r.vendor}</td>
                  <td>{r.animal}</td>
                  <td>₹ {r.price.toFixed(2)}</td>
                  <td>{r.quantity}</td>
                  <td>{r.session.charAt(0).toUpperCase() + r.session.slice(1)}</td>
                  <td>₹ {r.totalCost.toFixed(2)}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => onDelete(r._idx)}>
                      Delete Entry
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
