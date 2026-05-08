
const db = require("../database/dbconnect");

const addRemarkController = (req, res) => {
  const { id } = req.params;
  const { remark } = req.body;

  if (!remark) {
    return res.status(400).json({ msg: "Remark required" });
  }

  const sql = "UPDATE users SET remarks=? WHERE id=?";

  db.query(sql, [remark, id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ msg: "DB error" });
    }

    res.json({ msg: "Remark added successfully" });
  });
};

module.exports = addRemarkController;