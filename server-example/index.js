// server-example/index.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// In-memory patient database
let patients = [];

app.get("/patients", (req, res) => {
  console.log("GET /patients - returning", patients.length, "patients");
  res.json(patients);
});

app.get("/patients/:id", (req, res) => {
  console.log("GET /patients/:id", req.params.id);
  const patient = patients.find((p) => p.id === parseInt(req.params.id));
  if (!patient) {
    console.log(" -> patient not found");
    return res.status(404).json({ message: "Patient not found" });
  }
  console.log(" -> found", patient);
  res.json(patient);
});

app.post("/patients", (req, res) => {
  console.log("POST /patients body:", req.body);
  const { name, age, gender } = req.body;
  if (!name || !age || !gender) {
    console.log(" -> missing fields");
    return res.status(400).json({ message: "All fields are required" });
  }

  const newPatient = { id: patients.length + 1, name, age, gender, notes: req.body.notes || "" };
  patients.push(newPatient);
  console.log(" -> created", newPatient);
  res.status(201).json(newPatient);
});

app.put("/patients/:id", (req, res) => {
  console.log("PUT /patients/:id", req.params.id, "body:", req.body);
  const id = parseInt(req.params.id);
  const { name, age, gender, notes } = req.body;

  const index = patients.findIndex((p) => p.id === id);
  if (index === -1) {
    console.log(" -> not found");
    return res.status(404).json({ message: "Patient not found" });
  }

  patients[index] = { ...patients[index], name, age, gender, notes: notes ?? patients[index].notes };
  console.log(" -> updated to", patients[index]);
  res.json(patients[index]);
});

app.delete("/patients/:id", (req, res) => {
  console.log("DELETE /patients/:id", req.params.id);
  const id = parseInt(req.params.id);
  const index = patients.findIndex((p) => p.id === id);
  if (index === -1) {
    console.log(" -> not found");
    return res.status(404).json({ message: "Patient not found" });
  }

  const removed = patients.splice(index, 1)[0];
  console.log(" -> removed", removed);
  res.json({ message: "Patient deleted", patient: removed });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
