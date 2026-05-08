const multer = require('multer');
const path = require('path');
const fs = require('fs'); 
const db = require('./database/dbconnect');

const DIR = './public/';
const maxsize = 100000000;

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, DIR);
  },

  filename: function (req, file, cb) {

    const now = new Date();
    const y = now.getFullYear().toString().slice(-2);
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');

    const datePart = `${y}${m}${d}`;

    // 🔥 FIX: count existing files in folder (not DB)
    fs.readdir(DIR, (err, files) => {
      if (err) return cb(err);

      const todayFiles = files.filter(f => f.includes(`DocNo.${datePart}`));
      const count = todayFiles.length + 1;
      const seq = String(count).padStart(3, '0');

      const ext = path.extname(file.originalname);
      const filename = `DocNo.${datePart}-${seq}${ext}`;

      cb(null, filename);
    });
  }
});

const upload = multer({
  storage: storage,

  fileFilter: (req, file, cb) => {
    if (
      file.mimetype === "image/png" ||
      file.mimetype === "image/jpg" ||
      file.mimetype === "image/jpeg" ||
      file.mimetype === "application/pdf"
    ) {
      cb(null, true);
    } else {
      cb(new Error("Only images/PDF allowed"), false);
    }
  },

  limits: { fileSize: maxsize }
});

module.exports = upload;