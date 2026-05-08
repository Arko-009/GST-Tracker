const db = require("../database/dbconnect"); // mysql connection

const Singleupcontroller = async (req, res) => {
  try {

    const { notes, dates, quater } = req.body;
    const files = req.file ? req.file.filename : null;
    const sql = "INSERT INTO users (notes, dates, quater, files) VALUES (?, ?, ?, ?)";

    db.query(sql, [notes, dates, quater, files], (err, result) => {
      if (err) {
        console.error("Database Error:", err);
        return res.status(500).json({ msg: "DB error", error: err.message });
      }

      res.status(200).json({
        msg: "Data saved successfully",
        data: {
          id: result.insertId,
          notes,
          dates,
          quater,
          files
        }
      });
    });

  } catch (err) {
    console.error("Server Error:", err);
    res.status(500).json({ msg: "Internal server error" });
  }
};

module.exports = Singleupcontroller;