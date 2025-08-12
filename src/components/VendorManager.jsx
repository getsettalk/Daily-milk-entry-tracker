
import React, { useState } from 'react';

export default function VendorManager({ vendors, setVendors }) {
  const [vendorName, setVendorName] = useState('');
  const [animalRows, setAnimalRows] = useState([{ type: '', price: '' }]);
  const [selectedVendor, setSelectedVendor] = useState('');
  const [feedback, setFeedback] = useState('');

  function addVendor(e) {
    e.preventDefault();
    if (!vendorName.trim()) {
      setFeedback('Vendor name required');
      return;
    }
    if (vendors.some(v => v.name === vendorName.trim())) {
      setFeedback('Vendor already exists');
      return;
    }
    setVendors([...vendors, { name: vendorName.trim(), animals: [] }]);
    setVendorName('');
    setFeedback('Vendor added');
    setTimeout(() => setFeedback(''), 1500);
  }

  function addAnimals(e) {
    e.preventDefault();
    if (!selectedVendor) {
      setFeedback('Select a vendor');
      return;
    }
    const validRows = animalRows.filter(r => r.type && r.price);
    if (!validRows.length) {
      setFeedback('Add at least one animal type and price');
      return;
    }
    setVendors(vendors.map(v =>
      v.name === selectedVendor
        ? { ...v, animals: [...v.animals, ...validRows.map(r => ({ type: r.type.trim(), price: parseFloat(r.price) }))] }
        : v
    ));
    setAnimalRows([{ type: '', price: '' }]);
    setFeedback('Animal(s) added');
    setTimeout(() => setFeedback(''), 1500);
  }

  function removeVendor(name) {
    if (window.confirm('Remove this vendor and all its animals?')) {
      setVendors(vendors.filter(v => v.name !== name));
      if (selectedVendor === name) setSelectedVendor('');
    }
  }

  function removeAnimalRow(idx) {
    setAnimalRows(animalRows.length === 1 ? [{ type: '', price: '' }] : animalRows.filter((_, i) => i !== idx));
  }

  function handleAnimalChange(idx, field, value) {
    setAnimalRows(animalRows.map((row, i) => i === idx ? { ...row, [field]: value } : row));
  }

  function addAnimalRow() {
    setAnimalRows([...animalRows, { type: '', price: '' }]);
  }

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title">Manage Vendors & Animal Types</h5>
        {feedback && <div className="alert alert-info py-2">{feedback}</div>}
        <form className="row g-2 mb-3" onSubmit={addVendor}>
          <div className="col-8 col-md-6">
            <input className="form-control" placeholder="Vendor Name" value={vendorName} onChange={e => setVendorName(e.target.value)} required />
          </div>
          <div className="col-4 col-md-2">
            <button className="btn btn-success w-100" type="submit">Add Vendor</button>
          </div>
        </form>
        <form className="row g-2 mb-3" onSubmit={addAnimals}>
          <div className="col-12 col-md-4 mb-2 mb-md-0">
            <select className="form-control" value={selectedVendor} onChange={e => setSelectedVendor(e.target.value)} required>
              <option value="">Select Vendor</option>
              {vendors.map(v => <option key={v.name} value={v.name}>{v.name}</option>)}
            </select>
          </div>
          <div className="col-12 col-md-8">
            {animalRows.map((row, idx) => (
              <div className="row g-2 mb-2" key={idx}>
                <div className="col-5">
                  <input className="form-control" placeholder="Animal Type" value={row.type} onChange={e => handleAnimalChange(idx, 'type', e.target.value)} required />
                </div>
                <div className="col-5">
                  <input className="form-control" type="number" placeholder="Price/Litre" value={row.price} onChange={e => handleAnimalChange(idx, 'price', e.target.value)} min="0" step="0.01" required />
                </div>
                <div className="col-2 d-flex align-items-center">
                  <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => removeAnimalRow(idx)} title="Remove Row">&times;</button>
                </div>
              </div>
            ))}
            <button type="button" className="btn btn-outline-primary btn-sm mt-1" onClick={addAnimalRow}>+ Add Animal</button>
          </div>
          <div className="col-12 col-md-2 mt-2 mt-md-0">
            <button className="btn btn-primary w-100" type="submit">Add Animal(s)</button>
          </div>
        </form>
        <div className="table-responsive">
          <table className="table table-sm table-bordered">
            <thead>
              <tr><th>Vendor</th><th>Animal Types & Prices</th><th>Action</th></tr>
            </thead>
            <tbody>
              {vendors.map(v => (
                <tr key={v.name}>
                  <td>{v.name}</td>
                  <td>
                    {v.animals.length ? (
                      <ul className="mb-0">
                        {v.animals.map((a, i) => <li key={i}>{a.type}: ₹{a.price.toFixed(2)}</li>)}
                      </ul>
                    ) : 'No animals'}
                  </td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => removeVendor(v.name)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
