// src/Store/Context.js

import { createContext, useState, useEffect } from 'react';
import firebase from '../firebase/config';

export const FirebaseContext = createContext({ firebase });
export const AuthContext = createContext();

export default function ContextProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = firebase.auth().onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe(); 
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
