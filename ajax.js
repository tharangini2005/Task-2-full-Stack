const usernameInput=document.getElementById("username");

if(usernameInput){

usernameInput.addEventListener("keyup",function(){

const username=this.value.trim();

const status=document.getElementById("usernameStatus");

if(username.length<4){

status.innerHTML="Minimum 4 characters";

status.style.color="red";

return;

}

fetch("php/users.json")

.then(response=>response.json())

.then(data=>{

const exists=data.some(user=>user.username.toLowerCase()===username.toLowerCase());

if(exists){

status.innerHTML="❌ Username already exists";

status.style.color="red";

}

else{

status.innerHTML="✅ Username Available";

status.style.color="green";

}

})

.catch(()=>{

status.innerHTML="Unable to check username";

status.style.color="orange";

});

});

}