// UI 
const panel=document.getElementById('panel');
const ratingcontainer=document.querySelector(".rating-container");
const rating=document.querySelectorAll('.rating');
const sendbtn=document.querySelector('#send');

let selectedrating = 'sastified';

ratingcontainer.addEventListener('click',(e)=>{
    // console.log(e.target);

    // if(e.target.classList.contains('rating')){
    //     console.log(e.target);
    // }

    // for img , small ko click nate yin 
    if(e.target.parentNode.classList.contains('rating')){
        // console.log(e.target);

        removeactive();

        e.target.parentNode.classList.add('active');

        // selectedrating=e.target.nextElementSibling.textContent;
        selectedrating=e.target.parentNode.lastElementChild.textContent;
        // console.log(selectedrating);
    
    // div ratingcontainer ko click nate yin 
    }else if(e.target.classList.contains('rating')){
        removeactive();
        e.target.classList.add('active');
        selectedrating=e.target.lastElementChild.textContent;
    }
});

function removeactive(){
    for(let i=0; i < rating.length; i++){
        rating[i].classList.remove('active');
    };
}

sendbtn.addEventListener('click',()=>{
    // console.log('hey');

    panel.innerHTML=`
        <i class="fas fa-heart"></i>
        <strong>Thank You!</strong>
        <strong>Feedback : ${selectedrating}</strong>
        <p>We'll use your feedback to improve our customer support</p>
    `;
});