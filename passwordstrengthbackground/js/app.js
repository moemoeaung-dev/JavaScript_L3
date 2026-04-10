//UI
const background=document.getElementById('background');
const passwoord=document.getElementById("password");
const eyeicon=document.getElementById("eye");

// Event Listener

passwoord.addEventListener('input',(e)=>{
    // console.log("hey");
    // console.log(e.target)
    // console.log(e.target.value);

    const input=e.target.value;
    const inlenght=input.length;
    // console.log(inlenght);

    const blurvalue=20 - inlenght * 2;

    background.style.filter=`blur(${blurvalue}px)`;
});

eyeicon.addEventListener("click",(e)=>{
        // console.log("hey");
        // console.log(e.target);

    if(eyeicon.classList.contains("fa-eye")){
        // console.log("show password");

        // Method 1
        // eyeicon.classList.remove("fa-eye");
        // eyeicon.classList.add("fa-eye-slash");

        // Method 2
        eyeicon.classList.replace("fa-eye","fa-eye-slash");

        passwoord.setAttribute("type","text");

    }else{
        // console.log("hide password");

        eyeicon.classList.replace("fa-eye-slash","fa-eye");

        passwoord.setAttribute("type","password");
    }
});
