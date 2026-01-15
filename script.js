document.addEventListener('DOMContentLoaded', function(){
    console.log("Sript loadded and ready.")
    const form= document.getElementById('registrationForm');
    const messageArea= document.getElementById('successMessage');
    if(form){
        form.addEventListener('submit',  function(event){
            event.preventDefault();
            console.log("Form submission caught!");
            const userName= document.querySelector('input[name="fullname"]').value;
            form.style.display ='none';
            messageArea.innerHTML=
            <div style="text-align:center; padding:40px;">
               <h2 style="color:#238636;">Registration Confirmed!</h2>
               <p>Thank you,<stong>${userName}</stong>.</p>
               <p> We have sent a confirmation email to your inbox.</p>
               <button onclick="location.reload()" style="background:#58a6ff; margin-top:20px;">Register Another Person</button>
            </div>
            
        })
    }
})