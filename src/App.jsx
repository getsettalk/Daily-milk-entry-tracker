
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import MilkEntryForm from './components/MilkEntryForm';
import RecordsTable from './components/RecordsTable';
import ImportExport from './components/ImportExport';
import Reports from './components/Reports';
import VendorManager from './components/VendorManager';
import useLocalStorage from './hooks/useLocalStorage';
import useVendors from './hooks/useVendors';



function App() {
  // Import Bootstrap JS for navbar toggling
  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);

  const [records, setRecords] = useLocalStorage('milk_records', []);
  const [vendors, setVendors] = useVendors();
  // For form: keep last used date/vendor/animal/session
  const lastEntry = records.length ? records[records.length - 1] : null;

  function handleAdd(entry) {
    setRecords([...records, entry]);
  }

  function handleDelete(idx) {
    if (window.confirm('Delete this entry?')) {
      setRecords(records.filter((_, i) => i !== idx));
    }
  }

  function handleImport(data) {
    setRecords(data);
  }

  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm mb-4" style={{background: 'linear-gradient(90deg, #0a2240 60%, #1e3a5c 100%)'}}>
        <div className="container-fluid px-3 px-md-5">
          <Link className="navbar-brand fw-bold text-white" to="/">Milk Tracker</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link text-white" to="/">Add Entry</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white" to="/vendors">Vendors</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white" to="/records">Records</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white" to="/reports">Reports</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="container mb-5">
        <Routes>
          <Route path="/" element={
            <>
              <MilkEntryForm onAdd={handleAdd} lastEntry={lastEntry} vendors={vendors} />
              <ImportExport records={records} onImport={handleImport} />
              <RecordsTable records={records} onDelete={handleDelete} />
            </>
          } />
          <Route path="/vendors" element={<VendorManager vendors={vendors} setVendors={setVendors} />} />
          <Route path="/records" element={
            <>
              <ImportExport records={records} onImport={handleImport} />
              <RecordsTable records={records} onDelete={handleDelete} />
            </>
          } />
          <Route path="/reports" element={<Reports records={records} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
      <footer className="text-center text-muted small py-3">
        &copy; {new Date().getFullYear()} Milk Tracker
      </footer>
    </Router>
  );
}

export default App;
