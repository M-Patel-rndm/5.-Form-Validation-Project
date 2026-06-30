const form=document.getElementById('form');
const nameF=document.getElementById('name');
const email=document.getElementById('email');
const pass=document.getElementById('password');

[nameF,email,pass].forEach(i=>{
 i.value=sessionStorage.getItem(i.id)||"";
 i.addEventListener('input',()=>sessionStorage.setItem(i.id,i.value));
 i.addEventListener('blur',()=>validateField(i));
});

function showError(input,msg,id){
 input.classList.add('error');
 document.getElementById(id).textContent=msg;
}
function clearError(input,id){
 input.classList.remove('error');
 document.getElementById(id).textContent="";
}
function validateField(input){
 if(input.id==='name'){
   if(input.value.trim()===""){showError(input,"Name required","nameError");return false;}
   clearError(input,"nameError");
 }
 if(input.id==='email'){
   let ok=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
   if(!ok){showError(input,"Invalid email","emailError");return false;}
   clearError(input,"emailError");
 }
 if(input.id==='password'){
   if(input.value.length<8){showError(input,"Min 8 characters","passError");return false;}
   clearError(input,"passError");
 }
 return true;
}

form.addEventListener('submit',e=>{
 e.preventDefault();
 let ok=validateField(nameF)&validateField(email)&validateField(pass);
 if(ok) alert("Form submitted successfully!");
 else alert("Please fix errors.");
});