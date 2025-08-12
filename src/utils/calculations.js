// src/utils/calculations.js
// Utility functions for Milk Tracker reports

// Calculate total cost for a given date
export function getDailyTotal(records, date) {
  return records
    .filter(r => r.date === date)
    .reduce((sum, r) => sum + (r.totalCost || 0), 0);
}

// Calculate monthly total per vendor
export function getMonthlyTotalsPerVendor(records, year, month) {
  const result = {};
  records.forEach(r => {
    const [y, m] = r.date.split('-');
    if (+y === +year && +m === +month) {
      result[r.vendor] = (result[r.vendor] || 0) + (r.totalCost || 0);
    }
  });
  return result;
}

// Calculate monthly grand total
export function getMonthlyGrandTotal(records, year, month) {
  return records
    .filter(r => {
      const [y, m] = r.date.split('-');
      return +y === +year && +m === +month;
    })
    .reduce((sum, r) => sum + (r.totalCost || 0), 0);
}
