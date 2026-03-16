import { getFirestore, collection, addDoc, getDocs, query, where, orderBy, deleteDoc, doc, updateDoc } from "firebase/firestore";
import app from "./firebase";

export const db = getFirestore(app);

// Helper for adding a document
export const addDocument = async (collectionName, data) => {
  return await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: new Date(),
  });
};

// Helper for getting all documents
export const getDocuments = async (collectionName, orderField = "createdAt") => {
  const q = query(collection(db, collectionName), orderBy(orderField, "desc"));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Helper for deleting a document
export const deleteDocument = async (collectionName, id) => {
  await deleteDoc(doc(db, collectionName, id));
};

// Helper for updating a document
export const updateDocument = async (collectionName, id, data) => {
  await updateDoc(doc(db, collectionName, id), data);
};
