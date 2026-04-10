// UI
const openbtn=document.querySelector('.open-btn');
const closebtn=document.querySelector(".close-btn");
const navs=document.querySelectorAll(".nav")

// Event Listener
openbtn.addEventListener("click",()=>{
    // console.log("open");

    navs.forEach((nav)=>{
        nav.classList.add("active");
    });
})

closebtn.addEventListener("click",()=>{
    // console.log('close');

    navs.forEach(nav => nav.classList.remove("active"));
})