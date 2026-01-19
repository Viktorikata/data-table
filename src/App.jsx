import React, { useMemo, useState } from "react";
import DataTable from "./components/DataTable.jsx";
import Drawer from "./components/Drawer.jsx";
import { rows as initialRows } from "./data/mock.js";

export default function App() {
  const [rows, setRows] = useState(() =>
    [...initialRows].sort((a, b) => b.id.localeCompare(a.id))
  );
  const [selectedId, setSelectedId] = useState(null);

  const selectedRow = useMemo(
    () => rows.find((r) => r.id === selectedId) || null,
    [rows, selectedId]
  );

  const requestReport = async (id) => {
    const today = new Date().toISOString().slice(0, 10);
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, reportRequestedAt: today } : r))
    );
  };

  return (
    <div className="page">
      <DataTable rows={rows} onOpenRow={(r) => setSelectedId(r.id)} />
      <Drawer
        open={!!selectedRow}
        row={selectedRow}
        onClose={() => setSelectedId(null)}
        onRequestReport={requestReport}
      />
    </div>
  );
}
