const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/blood_management", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log(err));

// Donor Schema
const donorSchema = new mongoose.Schema({
  name: String,
  age: Number,
  blood_group: String,
  phone: String,
  city: String
});

// Recipient Schema
const recipientSchema = new mongoose.Schema({
  patient_name: String,
  hospital: String,
  blood_group: String,
  contact: String
});

const Donor = mongoose.model("Donor", donorSchema);
const Recipient = mongoose.model("Recipient", recipientSchema);

// Routes

// Register Donor
app.post("/donors", async (req, res) => {
  const donor = new Donor(req.body);
  await donor.save();
  res.send({ message: "Donor Registered Successfully" });
});

// Request Blood
app.post("/recipients", async (req, res) => {
  const recipient = new Recipient(req.body);
  await recipient.save();
  res.send({ message: "Blood Request Submitted" });
});

// Search Donors
app.get("/search", async (req, res) => {
  const { blood_group, city } = req.query;
  const donors = await Donor.find({ blood_group, city });
  res.json(donors);
});

// Start Server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
