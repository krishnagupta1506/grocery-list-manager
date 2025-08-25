import { auth } from "./firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";



document.addEventListener('DOMContentLoaded', async () => {
    
    

    let login_btn = document.getElementById('login-btn');
    let signIn_btn = document.getElementById('signin-btn');
    let logout_btn = document.getElementById('logout-user');

    if (login_btn) {
        login_btn.addEventListener('click', async function (event) {
            event.preventDefault()
            let email = document.getElementById('login-username').value;
            let password = document.getElementById('login-password').value;


            await signInWithEmailAndPassword(auth, email, password)
                .then(() => {
                    alert('loginSuccessfully')
                    window.location.href = 'userDashboard.html'
                })
                .catch((error) => {
                    console.log(error.message)
                })

        })
    }


    if (signIn_btn) {

            signIn_btn.addEventListener('click', async (event) => {
                event.preventDefault()

            let email = document.getElementById('signin-email').value;
            let password = document.getElementById('signin-password').value;

            await createUserWithEmailAndPassword(auth, email, password)
                .then((userCred) => {
                    alert('register successfully')
                    window.location.href = 'index.html'
                })
                .catch((error) => {
                    console.log(error.message)
                })
        })

    }

    if(logout_btn){
        logout_btn.addEventListener('click', async ()=>{
            await signOut(auth)
            .then(()=>{
                alert('logged out successfully')
                window.location.href = 'dashboard.html'
            })
            .catch((error)=>{
                console.log(error.message)
            })
        })
    }

    
        await onAuthStateChanged(auth,(user)=>{
            let username = user.email.split('@')
            // console.log(username) 
                document.getElementById('username').innerText = `${username[0]}`
        })



    
    
    
})







const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");

sign_up_btn.addEventListener('click', () => {
    container.classList.add("sign-up-mode");
});

sign_in_btn.addEventListener('click', () => {
    container.classList.remove("sign-up-mode");
});





