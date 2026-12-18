import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
const style = document.createElement('style');
style.textContent = `
.sidebar .nav-item{color:#d3e8e3}
.sidebar .nav-item:hover{background:rgba(255,255,255,.08);color:#fff}
.sidebar .nav-item.active{color:#fff;background:linear-gradient(90deg,rgba(212,165,55,.30),rgba(16,185,129,.22))}
.sidebar .brand-text strong{color:#fff}
.sidebar .brand-text span{color:#a7d8cd}
.sidebar .user-box strong{color:#fff}
.sidebar .user-box small{color:#9fc9c0}
.urdu-brand{display:none !important}
.app-footer,.footer{display:none !important}
`;
document.head.appendChild(style);
const firebaseConfig = {
  apiKey: "AIzaSyBnLK1fRBtqU4dYHws5v67ieqGfuD1zz_8",
  authDomain: "dr-ghulam-murtaza-clinic-a9a19.firebaseapp.com",
  projectId: "dr-ghulam-murtaza-clinic-a9a19",
  storageBucket: "dr-ghulam-murtaza-clinic-a9a19.firebasestorage.app",
  messagingSenderId: "916570589265",
  appId: "1:916570589265:web:d3892dbf245ca888c2d070"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
let signedIn = null;

function applyView(){
  if(signedIn === null) return;
  const lv = document.getElementById('loginView');
  const av = document.getElementById('appView');
  const sp = document.getElementById('bootSplash');
  if(signedIn){
    if(lv) lv.classList.add('hidden');
    if(av) av.classList.remove('hidden');
  } else {
    if(av) av.classList.add('hidden');
    if(lv) lv.classList.remove('hidden');
  }
  if(sp) sp.classList.add('hidden');
}

onAuthStateChanged(auth, (user)=>{
  signedIn = !!user;
  applyView();
  if(signedIn) setTimeout(applyView, 400);
});

const iv = setInterval(applyView, 150);
setTimeout(()=>clearInterval(iv), 8000);
