// UI 
const picdiv=document.querySelector('.fill');
const empties=document.querySelectorAll('.empty');
// console.log(empties);

picdiv.addEventListener('dragstart',dragstart);
picdiv.addEventListener('dragend',dragend);

// DRAG START 
function dragstart(){
    console.log('drag start is working');

    // this. is for picdiv 
    // this.classList.add('hold');
    this.className += " hold";

    setTimeout(()=>{
        this.className="invisible";
    },0);
}

// DRAG END 
function dragend(){
    // console.log('drag end is working');

    //  this is for picdiv 
    this.className ="fill";
}

empties.forEach((empty) =>{
    // console.log(empty);

    empty.addEventListener('dragover',dragover);
    empty.addEventListener('dragenter',dragenter);
    empty.addEventListener('dragleave',dragleave);
    empty.addEventListener('drop',dragdrop);
});



// DRAG OVER 
function dragover(e){
    // console.log('drag over');

    e.preventDefault();
}

// DRAG ENTER 
function dragenter(e){
    // console.log('drag enter');
    
    e.preventDefault();

     // this. is for empties 
    this.className +=" hovered";

}

// DRAG leave
function dragleave(e){
    // console.log('drag leave');
    e.preventDefault();

    // this. is for empties 
    this.className="empty";
}

// DRAG DROP
function dragdrop(e){
    // console.log('drag drop');

    // hovered class ko mashijin lot yan 
    this.className="empty";

    this.appendChild(picdiv);
}