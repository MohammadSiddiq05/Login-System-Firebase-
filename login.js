import { getAuth, signInWithEmailAndPassword ,   } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import {app} from "./firebase.js";


const email = document.getElementById('email');
const pass = document.getElementById('password');
const btn = document.getElementById('login');


btn.addEventListener('click', () => {
const auth = getAuth(app);
signInWithEmailAndPassword(auth, email.value, pass.value)
  .then((userCredential) => {
    const user = userCredential.user;
    if(user){
      window.location.replace('./dashboard.html');
    }
    
  })
  .catch((error) => {
    console.log(error, "error")
  });
});
