import {
  getFirestore,
  collection,
  addDoc,
  getDocs
} from "firebase/firestore";

import app from "../firebase/config";

const db = getFirestore(app);




// ADD LOG

export const addAuditLog = async (logData) => {

  await addDoc(
    collection(db, "auditLogs"),
    logData
  );
};




// GET LOGS

export const getAuditLogs = async () => {

  const querySnapshot =
    await getDocs(collection(db, "auditLogs"));

  const logs = [];

  querySnapshot.forEach((doc) => {

    logs.push({
      id: doc.id,
      ...doc.data()
    });

  });

  return logs;
};