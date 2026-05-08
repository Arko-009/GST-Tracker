const express = require('express');
const upload = require('../upload');
const route = express.Router(); 

const addRemarkController = require("../controller/addRemarkController");


const SC = require('../controller/Singleupcontroller');
const db = require("../database/dbconnect");
route.post("/add-remark/:id", addRemarkController);
route.get("/notes", (req, res) => {
  db.query("SELECT * FROM users ORDER BY id DESC", (err, result) => {
    if (err) {
      return res.status(500).json({ msg: "DB error" });
    }
    res.json(result);
  });
});

route.post('/singleup', upload.single('files'), SC);

module.exports = route;

// GET - http://localhost:5000/up/notes
// POST - POST http://localhost:5000/up/singleup