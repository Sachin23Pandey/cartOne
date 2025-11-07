// import {getAuth, GoogleAuthProvider} from "firebase/auth"
// import { initializeApp } from "firebase/app";
// const firebaseConfig = {
//   apiKey: import.meta.env.VITE_FIREBASE_APIKEY ,
//   authDomain: "loginonecart.firebaseapp.com",
//   projectId: "loginonecart",
//   storageBucket: "loginonecart.firebasestorage.app",
//   messagingSenderId: "242165258894",
//   appId: "1:242165258894:web:0155a2ced93e20073247df"
// };
// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app)
// const provider = new GoogleAuthProvider()


// export {auth , provider}




import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "loginseshop.firebaseapp.com",
  projectId: "loginseshop",
  storageBucket: "loginseshop.firebasestorage.app",
  messagingSenderId: "273921534333",
  appId: "1:273921534333:web:eedf43ef978a3538428414"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

