const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


app.use('/public', express.static('public'));

const fileupload=require("./route/uproute");
app.use("/up",fileupload);

app.get("/", (req, res) => {
  res.send("Backend running");
});

app.listen(5000, () => console.log("Server running on port 5000"));