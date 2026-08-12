/* ==========================================
   REGISTER FORM VALIDATION
========================================== */

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let fullName = document.getElementById("fullName").value.trim();
        let email = document.getElementById("email").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let username = document.getElementById("username").value.trim();
        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;
        let terms = document.getElementById("terms").checked;

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const phonePattern =
            /^[0-9]{10}$/;

        if(fullName===""){
            alert("Please enter your full name.");
            return;
        }

        if(!emailPattern.test(email)){
            alert("Enter a valid email.");
            return;
        }

        if(!phonePattern.test(phone)){
            alert("Phone number must contain exactly 10 digits.");
            return;
        }

        if(username.length<4){
            alert("Username should contain at least 4 characters.");
            return;
        }

        if(password.length<8){
            alert("Password should contain at least 8 characters.");
            return;
        }

        if(password!==confirmPassword){
            alert("Passwords do not match.");
            return;
        }

        if(!terms){
            alert("Please accept Terms & Conditions.");
            return;
        }

        alert("Registration Successful!");

        registerForm.reset();

        document.getElementById("usernameStatus").innerHTML="";

    });

}

/* ==========================================
   LOGIN VALIDATION
========================================== */

const loginForm = document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",function(e){

e.preventDefault();

const email=document.getElementById("loginEmail").value.trim();

const password=document.getElementById("loginPassword").value.trim();

if(email===""||password===""){

alert("Please fill all login fields.");

return;

}

alert("Login Successful!");

loginForm.reset();

});

}

/* ==========================================
   FORGOT PASSWORD
========================================== */

const forgotForm=document.getElementById("forgotForm");

if(forgotForm){

forgotForm.addEventListener("submit",function(e){

e.preventDefault();

const email=document.getElementById("forgotEmail").value.trim();

if(email===""){

alert("Please enter your email.");

return;

}

alert("Password Reset Link Sent!");

forgotForm.reset();

});

}