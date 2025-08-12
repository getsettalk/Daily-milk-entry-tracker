
import React, { useRef } from 'react';

export default function ImportExport({ records, onImport, onExport }) {
  const fileInput = useRef();

  function handleImport(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = evt => {
      try {
        const data = JSON.parse(evt.target.result);
        if (!Array.isArray(data)) throw new Error('Invalid data');
        if (window.confirm('Importing will replace all existing records. Continue?')) {
          onImport(data);
        }
      } catch {
        alert('Invalid JSON file.');
      }
    };
    reader.readAsText(file);
  }

  function handleExport() {
    if (!window.confirm('Export all milk records as milk_data.json?')) return;
    const blob = new Blob([JSON.stringify(records, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'milk_data.json';
    a.click();
    URL.revokeObjectURL(url);
    if (fileInput.current) fileInput.current.value = '';
  }

  return (
    <div className="d-flex gap-2 mb-3">
      <button className="btn btn-success" onClick={handleExport} type="button">
        Export
      </button>
      <label className="btn btn-outline-secondary mb-0">
        Import
        <input
          type="file"
          accept="application/json"
          style={{ display: 'none' }}
          ref={fileInput}
          onChange={handleImport}
        />
      </label>
    </div>
  );
}
