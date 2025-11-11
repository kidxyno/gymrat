document.addEventListener('DOMContentLoaded', function(){ const form = document.getElementById('contactForm'); 
if(form){ form.addEventListener('submit', function(e)
{ e.preventDefault(); const name = document.getElementById('fullname').value.trim(); 
const email = document.getElementById('email').value.trim(); 
const msg = document.getElementById('message').value.trim(); 
if(!name || !email || !msg){ alert('Please fill all fields.'); 
return; } alert('Thanks '+name+'! Your message has been received.'); 
form.reset(); 
});
 } 
 });