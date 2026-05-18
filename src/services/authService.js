import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";

import {
  getFirestore,
  doc,
  setDoc,
  getDoc
} from "firebase/firestore";

import app from "../firebase/config";

const auth = getAuth(app);

const db = getFirestore(app);




// LOGIN

export const loginUser = async (
  email,
  password
) => {

  const userCredential =
    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

  const user = userCredential.user;





  const userRef = doc(
    db,
    "users",
    user.uid
  );

  const userSnap =
    await getDoc(userRef);




  if (!userSnap.exists()) {

    throw new Error(
      "User role not found"
    );

  }




  return {

    firebaseUser: user,

    role: userSnap.data().role

  };
};




// SIGNUP

export const signupUser = async (
  email,
  password,
  role,
  fullName
) => {

  const userCredential =
    await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

  const user = userCredential.user;





  // SAVE USER TO FIRESTORE

  await setDoc(

    doc(db, "users", user.uid),

    {
      fullName,
      email,
      role,
      createdAt: new Date()
    }

  );




  return {

    uid: user.uid,
    role

  };
};