// UI 
const testimonialel=document.querySelector('.testinomial');
const userimageel=document.querySelector('.user-img');
const usernameel=document.querySelector('.user-name');
const userroleel=document.querySelector('.user-role');

const testimonials=
[
    {
        name:'Mya Mya',
        role:'Marketin',
        photo:'https://randomuser.me/api/portraits/women/50.jpg',
        text:" Mya Mya Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
    },

    {
        name:'Su Su',
        role:'Accountant',
        photo:'https://randomuser.me/api/portraits/women/51.jpg',
        text:" Su Su Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
    },

    {
        name:'Kyaw Kyaw',
        role:'Scale',
        photo:'https://randomuser.me/api/portraits/men/52.jpg',
        text:"Kyaw Kyaw  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
    },

    {
        name:'Zu Zu',
        role:'Manager',
        photo:'https://randomuser.me/api/portraits/women/53.jpg',
        text:"Zu Zu  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
    },

    {
        name:'Aung Aung',
        role:'Warehouse mangaer',
        photo:'https://randomuser.me/api/portraits/men/54.jpg',
        text:"Aung Aung  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
    }
];

// console.log(testimonials[0].text);

let idx=0;
function updatetestimonial(){
    
    const {name,role,photo,text} = testimonials[idx];

    testimonialel.textContent= text;
    userimageel.src=photo;
    usernameel.textContent=name;
    userroleel.textContent=role;

    idx++;

    if(idx > testimonials.length - 1){
        idx = 0;
    }

}

setInterval(updatetestimonial,10000);

