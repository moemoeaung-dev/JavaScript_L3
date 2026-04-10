// UI

const formel=document.getElementById("form");
const inputel=document.getElementById("input");
const todoul=document.getElementById("todo");


const todos=JSON.parse(localStorage.getItem('todos'));
// console.log(todos);
// console.log(typeof todos);
if(todos){
    todos.forEach(todo => addtodo(todo));
}

// Event Listener
formel.addEventListener("submit",(e)=>{
    // console.log("hey");
    addtodo();
    e.preventDefault();
})


function addtodo(todo){
    // console.log("i am working");

    let todotext=inputel.value;
    // console.log(todotext);

    if(todo){
        todotext = todo.text;
        // console.log(todo.text);
    }

   
    const li=document.createElement('li');

     if(todotext){

            if(todo && todo.complete){
                li.classList.add("completed");
            }
    
        li.appendChild(document.createTextNode(todotext));
        todoul.appendChild(li);

        inputel.value = "";

        // add to localStorage
        updatelocalstorage();

        // add line-through by left click
        li.addEventListener("click",()=>{
            li.classList.toggle("completed");

            updatelocalstorage();
        });

        // remove li by right-click
        li.addEventListener("contextmenu",()=>{
            li.remove();

            updatelocalstorage();
        })


    }else{
        window.alert("Enter Your  Todo Task");
    }

}

function updatelocalstorage(){
    // console.log("localstorage is ready");

    const todolis=document.querySelectorAll('li');
    // console.log(todolis);

    let todos=[];

    todolis.forEach(todoli =>{
        // console.log(todoli);

        todos.push({
            text:todoli.innerText,
            complete:todoli.classList.contains("completed")
        });
    });

    // console.log(todos);

    localStorage.setItem('todos',JSON.stringify(todos));
}