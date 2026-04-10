// UI 
const btnprimary=document.getElementById('btnprimary');
const btns=document.querySelector('.btns');


btnprimary.addEventListener('click',()=>{
    // console.log('hey');

    btns.classList.toggle('show');
});