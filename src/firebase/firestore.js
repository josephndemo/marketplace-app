import {
  getFirestore,
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { app } from "./config";

const db = getFirestore(app);

// get user listings
export const getUserListings = async (userId) => {
  const q = query(collection(db, "listings"), where("userId", "==", userId));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// delete listing
export const deleteListing = async (id) => {
  await deleteDoc(doc(db, "listings", id));
};