
import React, { useState, useMemo, useEffect } from 'react';

const defaultSession = 'morning';
const sessionOptions = [
  { value: 'morning', label: 'Morning' },
  { value: 'midday', label: 'Midday' },
  { value: 'evening', label: 'Evening' },
];

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export default function MilkEntryForm({ onAdd, lastEntry, vendors }) {
  const [date, setDate] = useState(lastEntry?.date || todayStr());
  const [vendor, setVendor] = useState(lastEntry?.vendor || '');
  const [animal, setAnimal] = useState(lastEntry?.animal || '');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [session, setSession] = useState(lastEntry?.session || defaultSession);
  const [success, setSuccess] = useState(false);

  // Get animals for selected vendor
  const animalOptions = useMemo(() => {
    const v = vendors.find(v => v.name === vendor);
    return v ? v.animals : [];
  }, [vendor, vendors]);

  // Auto-fill price when animal changes
  React.useEffect(() => {
    const a = animalOptions.find(a => a.type === animal);
    if (a) setPrice(a.price.toString());
    else setPrice('');
  }, [animal, animalOptions]);

  const totalCost = (parseFloat(price) || 0) * (parseFloat(quantity) || 0);

  function handleSubmit(e) {
    e.preventDefault();
    if (!vendor || !animal || !price || !quantity) return;
    onAdd({
      date,
      vendor,
      animal,
      price: parseFloat(price),
      quantity: parseFloat(quantity),
      session,
      totalCost,
    });
    setQuantity('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 1200);
  }

  return (
    <div className="card shadow-lg border-0 mb-4" style={{background: 'rgba(245,248,255,0.97)', borderRadius: '1.2rem'}}>
      <div className="card-body p-4">
        {success && <div className="alert alert-success py-2 mb-3">Entry added!</div>}
        <form onSubmit={handleSubmit} className="row g-4 align-items-end">
          <div className="col-12 col-sm-6 col-md-3">
            <label className="form-label">Date</label>
            <input type="date" className="form-control" value={date} onChange={e => setDate(e.target.value)} required />
          </div>
          <div className="col-12 col-sm-6 col-md-3">
            <label className="form-label">Vendor</label>
            <select className="form-control" value={vendor} onChange={e => { setVendor(e.target.value); setAnimal(''); }} required>
              <option value="">Select Vendor</option>
              {vendors.map(v => <option key={v.name} value={v.name}>{v.name}</option>)}
            </select>
          </div>
          <div className="col-12 col-sm-6 col-md-3">
            <label className="form-label">Animal Type</label>
            <select className="form-control" value={animal} onChange={e => setAnimal(e.target.value)} required disabled={!vendor}>
              <option value="">Select Animal</option>
              {animalOptions.map(a => <option key={a.type} value={a.type}>{a.type}</option>)}
            </select>
          </div>
          <div className="col-12 col-sm-6 col-md-3">
            <label className="form-label">Session</label>
            <select className="form-control" value={session} onChange={e => setSession(e.target.value)}>
              {sessionOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          <div className="col-12 col-sm-6 col-md-3">
            <label className="form-label">Price per Litre</label>
            <input type="number" className="form-control" value={price} onChange={e => setPrice(e.target.value)} min="0" step="0.01" required readOnly={!!animal} />
          </div>
          <div className="col-12 col-sm-6 col-md-3">
            <label className="form-label">Quantity (Litres)</label>
            <input type="number" className="form-control" value={quantity} onChange={e => setQuantity(e.target.value)} min="0" step="0.01" required />
          </div>
          <div className="col-12 col-md-3 align-self-end">
            <div className="form-label mb-1">Total Cost</div>
            <div className="fw-bold fs-5 text-primary">₹ {totalCost.toFixed(2)}</div>
          </div>
          <div className="col-12 col-md-3 align-self-end">
            <button type="submit" className="btn btn-lg btn-primary w-100 shadow-sm rounded-pill">Add Entry</button>
          </div>
        </form>
      </div>
    </div>
  );
}
