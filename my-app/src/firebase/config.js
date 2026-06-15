import app, { auth as firebaseAuth, db as firebaseDb, storage as firebaseStorage } from '../../firebase';

export const auth = firebaseAuth;
export const db = firebaseDb;
export const storage = firebaseStorage;

export default app;
