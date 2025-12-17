import { useEffect, useState } from "react";

type TableResponse = {
  columns: string[];
  rows: string[][];
};

export default function TableView() {
  const [table, setTable] = useState<TableResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMockTable() {
      const res = await fetch("/mock-table.json");
      const data = await res.json();
      setTable(data);
      setLoading(false);
    }

    loadMockTable();
  }, []);

  function handleSubmit() {
    console.log("Submitted table data:", table);
    alert("Table data submitted successfully");
  }

  return (
    <>
      <div className="pane-header">Bank Statement</div>

      <div className="pane-body">
        {loading && <p>Loading table data…</p>}

        {!loading && table && (
          <>
            {/* TABLE */}
            <table className="data-table">
              <thead>
                <tr>
                  {table.columns.map((col, i) => (
                    <th key={i}>{col}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {table.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            {/* 🔴 STICKY SUBMIT FOOTER */}
            <div className="submit-container sticky-footer">
              <button className="submit-btn" onClick={handleSubmit}>
                Submit
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
