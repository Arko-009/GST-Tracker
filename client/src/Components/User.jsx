import React, { useEffect, useState } from "react";
import "./User.css";
function User() {
  const [docs, setDocs] = useState([]);
  const [quarter, setQuarter] = useState("");
  const [quarters, setQuarters] = useState([]);
  const [remarkText, setRemarkText] = useState({});
  useEffect(() => {
    fetch("http://localhost:5000/up/notes")
      .then((res) => res.json())
      .then((data) => {
        if (!data.length) return;

        data.sort((a, b) => b.id - a.id);

        setDocs(data);
        
        const qs = [...new Set(data.map((d) => d.quater).filter(Boolean))];

        setQuarters(qs);
        setQuarter(qs[0]);
      });
  }, []);

  const filtered = docs.filter((d) => d.quater === quarter);

  return (
    <div>
      <h2>User Dashboard</h2>

      <div className="quarter-filter">
  <span>Show data</span>

  <select
    value={quarter}
    onChange={(e) => setQuarter(e.target.value)}
  >
    {quarters.map((q) => (
      <option key={q}>{q}</option>
    ))}
  </select>
</div>

      <br /><br />

      
      {filtered.length === 0 ? (
        <p>No documents</p>
      ) : (
        filtered.map((d) => (
  <div key={d.id} className="doc-card">
    
    <div
    key={d.id}
    className="doc-card"
    onClick={() => window.open(d.files, "_blank")}
  >
    <div className="doc-icon">📄</div>
      <div className="doc-right">
      <p className="doc-notes">Note - "{d.notes}"</p>
    </div>
      <p className="doc-date">Date - {new Date(d.dates).toDateString()}</p>
    </div>

   <div className="remark-box">
  {d.remarks ? (
    <p><b>Your Remark:</b> {d.remarks}</p>
  ) : (
    <>
      <input
        type="text"
        placeholder="Add remark..."
        value={remarkText[d.id] || ""}
        onChange={(e) =>
          setRemarkText({
            ...remarkText,
            [d.id]: e.target.value,
          })
        }
      />

      <button
        onClick={() => {
          fetch(`http://localhost:5000/up/add-remark/${d.id}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ remark: remarkText[d.id] }),
          })
            .then((res) => res.json())
            .then(() => {
              alert("Remark added");

              setDocs((prev) =>
                prev.map((doc) =>
                  doc.id === d.id
                    ? { ...doc, remarks: remarkText[d.id] }
                    : doc
                )
              );

              setRemarkText({ ...remarkText, [d.id]: "" });
            });
        }}
      >
        Post
      </button>
    </>
  )}
</div>
  <hr/>
    

  </div>
))
      )}
    </div>
  );
}

export default User;