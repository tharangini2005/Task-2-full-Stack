/* ===========================================
   PASSWORD TOGGLE
=========================================== */

function togglePassword(inputId, buttonId){

const password=document.getElementById(inputId);

const button=document.getElementById(buttonId);

if(password && button){

button.addEventListener("click",function(){

if(password.type==="password"){

password.type="text";

button.innerHTML='<i class="bi bi-eye-slash-fill"></i>';

}

else{

password.type="password";

button.innerHTML='<i class="bi bi-eye-fill"></i>';

}

});

}

}

/* Register Page */

togglePassword("password","togglePassword");

/* Login Page */

togglePassword("loginPassword","loginToggle");

/* ===========================================
   HERO ANIMATION
=========================================== */

const cards=document.querySelectorAll(".feature-card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});

/* ===========================================
   NAVBAR SHADOW
=========================================== */

window.addEventListener("scroll",()=>{

const navbar=document.querySelector(".navbar");

if(window.scrollY>20){

navbar.style.boxShadow="0 10px 30px rgba(0,0,0,0.20)";

}

else{

navbar.style.boxShadow="";

}

});

/* ===========================================
   FADE IN
=========================================== */

window.addEventListener("load",()=>{

document.body.classList.add("fade-in");

});