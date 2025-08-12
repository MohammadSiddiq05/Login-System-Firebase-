import { getAuth, onAuthStateChanged, signOut   } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import {app} from "./firebase.js";

const email = document.getElementById('email');
const userName = document.getElementById('name');
const image = document.getElementById('image');
const logoutBtn = document.getElementById('logout');

const auth = getAuth(app);
  onAuthStateChanged(auth, (user) => {
  if (user) {
    const uid = user.uid;
    image.src = user?.photoURL;
    email.innerText = user?.email;
    userName.innerText = user.displayName ? user.displayName : "Your Name";
  } else {
    window.location.replace('./login.html');
  }
});


logoutBtn.addEventListener('click', () => {
  signOut(auth).then(() => {
    window.location.replace('./login.html');
  }).catch((error) => {
    console.log(error)
  });
});