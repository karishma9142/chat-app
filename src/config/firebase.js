
import { initializeApp } from "firebase/app";
import {createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut} from "firebase/auth";
import {doc, getFirestore, setDoc} from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyD91SWwOpO7I7T989cbCOMlNKN33Y13BYg",
  authDomain: "chat-app-gs-2de80.firebaseapp.com",
  projectId: "chat-app-gs-2de80",
  storageBucket: "chat-app-gs-2de80.firebasestorage.app",
  messagingSenderId: "755049208418",
  appId: "1:755049208418:web:4f1940e47f30511b718f3b"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (username , email , password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth,email,password);
    const user = res.user;
    await setDoc(doc(db,"users",user.uid),{
      id:user.uid,
      username:username.toLowerCase(),
      email,
      name:"",
      avtar:"",
      bio:"hey, there  am using chat app",
      lastSeen:Date.now()
    })

    await setDoc(doc(db,"chats",user.uid),{
      chatData:[]
    })
  } catch (error) {
    console.log(error)
    toast.error(error.code.split('/')[1].split('-').join(" "))
  }
}

const login = async (email,password) => {
  try {
    await signInWithEmailAndPassword(auth,email,password);
  } catch (error) {
    console.log(error)
    toast.error(error.code.split('/')[1].split('-').join(" "))
  }
}

const logout =async () => {
  try {
    signOut(auth);
  } catch (error) {
    console.log(error)
    toast.error(error.code.split('/')[1].split('-').join(" "))
  }
 
}
export {signup , login ,logout ,auth,db}