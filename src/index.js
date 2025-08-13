import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import { FirebaseContext } from './Store/Context';
import ContextProvider from './Store/Context';
import firebase from './firebase/config';
import PostContextProvider from './Store/PostContext';

ReactDOM.render(
  <FirebaseContext.Provider value={{ firebase }}>
    <ContextProvider>
    
      <PostContextProvider>
    <App />
  </PostContextProvider>
    </ContextProvider>
  </FirebaseContext.Provider>,
  document.getElementById('root')
);
