// src/api/api.js
import {
  collection,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "../firebase/config";

const patientCollection = collection(db, "patients");

// 🟢 Real-time listener
export function listenToPatients(callback) {
  const q = query(patientCollection, orderBy("name", "asc"));
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const patients = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(patients);
  });
  return unsubscribe; // call this when unmounting to stop listening
}

// 🟡 One-time fetch (still useful for details)
export async function getPatientById(id) {
  const ref = doc(db, "patients", id);
  const snap = await getDoc(ref);
  if (!snap.exists()) throw new Error("Patient not found");
  return { id: snap.id, ...snap.data() };
}

export async function addPatient(patient) {
  const docRef = await addDoc(patientCollection, {
    ...patient,
    createdAt: new Date().toISOString(),
  });
  return { id: docRef.id, ...patient };
}

export async function updatePatient(id, patient) {
  const ref = doc(db, "patients", id);
  await updateDoc(ref, patient);
  return { id, ...patient };
}

export async function deletePatient(id) {
  const ref = doc(db, "patients", id);
  await deleteDoc(ref);
  return { message: "Patient deleted", id };
}
