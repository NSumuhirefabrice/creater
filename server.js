const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./Routes/authroutes"));
app.use("/api/contact", require("./Routes/contactroutes"))

app.listen(5000, () => console.log("Server running on 5000"));