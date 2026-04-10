// UI
const display=document.querySelector(".display");
const startbtn=document.querySelector(".start"),
      pausetbtn=document.querySelector(".pause"),
      resetbtn=document.querySelector(".reset");

// let milliseconds=0,
//     seconds=0,
//     minutes=0,
//     seconds=0;

let [milliseconds,seconds,minutes,hours]=[0,0,0,0];
// console.log(milliseconds);

// Event Listener
startbtn.addEventListener("click",starttimer);
pausetbtn.addEventListener("click",pausetimer);
resetbtn.addEventListener("click",resettimer);


var time;

// Start Timer
function starttimer(){
    // console.log("start timer");

    if(time !== null){
        clearInterval(time);
    }

   time =setInterval(displaytimer,10);
}

// Pause Time
function pausetimer(){
    // console.log("pause timer");
    clearInterval(time);
}

// Reset Timer
function resettimer(){
    // console.log('reset timer');
    clearInterval(time);

    // start button ko click yin 00 ka pyan sa chin lo
    [milliseconds,seconds,minutes,hours]=[0,0,0,0];

    display.textContent="00 : 00 : 00 : 000";
}

// Display Timer
function displaytimer(){
    // console.log("i am working");

    milliseconds += 10;
    // console.log(milliseconds);

    if(milliseconds === 1000){
        milliseconds=0;
        // console.log(milliseconds);

        seconds++;
        // console.log(seconds);

        if(seconds === 60){
            seconds=0;
            // console.log(seconds);

            minutes ++;
            // console.log(minutes);

            if(minutes === 60){
                minutes=0;
                // console.log(minutes);

                hours++;
                // console.log(hours);
            }
        }
    }

    let h=hours < 10 ? "0"+hours : hours ;
    let m=minutes < 10 ? "0"+minutes : minutes;
    let s=seconds < 10 ? "0"+seconds : seconds;
    let ms=milliseconds < 10 ?  "00"+milliseconds : milliseconds < 100 ? "0"+milliseconds : milliseconds;

    display.textContent=`${h} : ${m} : ${s} : ${ms}`;
}



