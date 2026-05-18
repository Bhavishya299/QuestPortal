import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  query,
  where,
  onSnapshot,
  doc
} from "firebase/firestore";

import app from "../firebase/config";

const db = getFirestore(app);


// ADD GOAL

export const addGoal = async (goalData) => {

  try {

    await addDoc(collection(db, "goals"), goalData);

  } catch (error) {
    throw error;
  }
};


// GET GOALS

export const getGoals = async () => {

  try {

    const querySnapshot = await getDocs(collection(db, "goals"));

    const goals = [];

    querySnapshot.forEach((doc) => {

      goals.push({
        id: doc.id,
        ...doc.data()
      });

    });

    return goals;

  } catch (error) {
    throw error;
  }
};


// DELETE GOAL

export const deleteGoal = async (id) => {

  try {

    await deleteDoc(doc(db, "goals", id));

  } catch (error) {
    throw error;
  }
};

import { updateDoc } from "firebase/firestore";
export const updateGoal = async (id, updatedData) => {

  try {

    const goalRef = doc(db, "goals", id);

    await updateDoc(goalRef, updatedData);

  } catch (error) {
    throw error;
  }
};
export const syncSharedGoalProgress =
  async (

    sharedGoalId,
    updatedData

  ) => {

    try {

      const q = query(

        collection(db, "goals"),

        where(
          "sharedGoalId",
          "==",
          sharedGoalId
        )

      );





      const querySnapshot =
        await getDocs(q);





      const updatePromises =
        querySnapshot.docs.map(docSnap =>

          updateDoc(

            doc(
              db,
              "goals",
              docSnap.id
            ),

            updatedData

          )
        );





      await Promise.all(
        updatePromises
      );

    }

    catch (error) {

      throw error;

    }
  };
  export const subscribeGoals =
  (callback) => {

    return onSnapshot(

      collection(db, "goals"),

      (snapshot) => {

        const goals = [];





        snapshot.forEach((doc) => {

          goals.push({

            id: doc.id,

            ...doc.data()

          });

        });





        callback(goals);

      }

    );
  };