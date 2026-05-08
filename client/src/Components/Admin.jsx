import React, { useState } from "react";
import "./Admin.css";
function Admin() {
  const [rows, setRows] = useState([
    { title: "", quarter: "", date: "", file: null },
  ]);

  const getQuarterEndDate = (q) => {
    const year = new Date().getFullYear();

    if (q === "Q1") return `${year}-06-30`;
    if (q === "Q2") return `${year}-09-30`;
    if (q === "Q3") return `${year}-12-31`;
    if (q === "Q4") return `${year}-03-31`;
  };

  const handleChange = (index, field, value) => {
    const updated = [...rows];
    updated[index][field] = value;


    if (field === "quarter") {
      updated[index].date = getQuarterEndDate(value);
    }

    setRows(updated);
  };

  const addRow = () => {
    setRows([
      ...rows,
      { title: "", quarter: "", date: "", file: null },
    ]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    for (let row of rows) {
      const data = new FormData();
      data.append("notes", row.title);
      data.append("quater", row.quarter);
      data.append("dates", row.date);
      data.append("files", row.file);

      await fetch("http://localhost:5000/up/singleup", {
        method: "POST",
        body: data,
      });
    }

    alert("All uploaded");
  };

  return (
    <div className="admin-wrapper" >
      <h2>Admin Upload</h2>

      <form onSubmit={handleSubmit}>
        {rows.map((row, i) => (
          <div key={i} className="admin-row">
            <input
              type="text"
              placeholder="Notes Title"
              value={row.title}
              onChange={(e) =>
                handleChange(i, "title", e.target.value)
              }
            />

            <select
              value={row.quarter}
              onChange={(e) =>
                handleChange(i, "quarter", e.target.value)
              }
            >
              <option value="">Select Quarter</option>
              <option value="Q1">Q1</option>
              <option value="Q2">Q2</option>
              <option value="Q3">Q3</option>
              <option value="Q4">Q4</option>
            </select>

           <input
  type="date"
  value={row.date}
  onChange={(e) => handleChange(i, "date", e.target.value)}
/>

            <input
              type="file" className="date-input"
              onChange={(e) =>
                handleChange(i, "file", e.target.files[0])
                
              }
            />
            <button
    type="button"
    className="add-inline-btn"
    onClick={addRow}
  >
    +
  </button>
            
          </div>
        ))}

        

        <br /><br />

        <button type="submit" className="admin-btn upload-btn" >Upload</button>
      </form>
    </div>
  );
}

export default Admin;