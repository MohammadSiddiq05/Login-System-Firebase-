import { getAuth, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup  } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import {app} from "./firebase.js";

const email = document.getElementById('email');
const pass = document.getElementById('password');
const btn = document.getElementById('signup');
const googleBtn = document.getElementById('google');

const googleProvider = new GoogleAuthProvider();

btn.addEventListener('click', () => {
const auth = getAuth(app);

createUserWithEmailAndPassword(auth, email.value, pass.value)

  .then((userCredential) => {
    console.log(userCredential)
    const user = userCredential?.user;
    if(user){
      window.location.replace('./login.html');
    }
    })
  .catch((error) => {
    console.log(error, "error")
  });

});

googleBtn.addEventListener('click', () => {
  const auth = getAuth(app);
  signInWithPopup(auth, googleProvider)
  .then((result) => {
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if(credential){
      window.location.replace('./dashboard.html');
    }

  }).catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    const email = error.customData.email;
    const credential = GoogleAuthProvider.credentialFromError(error);
  });
})
