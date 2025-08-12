
# Milk Tracker

Milk Tracker is a responsive ReactJS web app for tracking daily milk purchases. It works fully offline using localStorage and allows importing/exporting data as JSON.

<img width="2878" height="1544" alt="image" src="https://github.com/user-attachments/assets/cfa7c3ee-16ff-4077-b401-cae9a26890b0" />


## Features
- Responsive UI with Bootstrap 5 (via CDN)
- All data stored in localStorage (no backend)
- Add Milk Entry Form: Date, Vendor, Animal, Price/Litre, Quantity, Session, auto-calculated total cost
- Records Table: View, delete, and manage all entries
- Import/Export: Download/upload all records as JSON
- Reports: Daily total, monthly totals per vendor, monthly grand total
- Navigation: Add Entry, Records, Reports (React Router)
- Mobile-first, clean UI

## Usage
1. Run `npm install` to install dependencies
2. Run `npm start` or `npm run dev` to start the app
3. Open in your browser (usually http://localhost:5173)
4. The app works offline after first load

## Project Structure
- `src/App.jsx` – Main app, navbar, routes
- `src/components/` – MilkEntryForm, RecordsTable, ImportExport, Reports
- `src/hooks/useLocalStorage.js` – LocalStorage hook
- `src/utils/calculations.js` – Report calculations

## Data Model
```
{
  date: "YYYY-MM-DD",
  vendor: "string",
  animal: "string",
  price: number,
  quantity: number,
  session: "morning" | "midday" | "evening",
  totalCost: number
}
```

## License
MIT

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
