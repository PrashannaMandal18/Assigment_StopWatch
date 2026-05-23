let min = 0;
let sec = 0;
let ms = 0;

let timer = null;
let running = false;
let lapNumber = 1;

const time = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const lapBtn = document.getElementById("lapBtn");
const laps = document.getElementById("laps");

function stopwatch(){

    ms++;

    if(ms == 100){
        ms = 0;
        sec++;
    }

    if(sec == 60){
        sec = 0;
        min++;
    }

    let m = min < 10 ? "0"+min : min;
    let s = sec < 10 ? "0"+sec : sec;
    let milli = ms < 10 ? "0"+ms : ms;

    time.innerText = `${m}:${s}:${milli}`;
}

startBtn.onclick = function(){

    if(!running){

        timer = setInterval(stopwatch,10);
        running = true;

        startBtn.innerText = "Stop";
        startBtn.classList.add("stopStyle");

        lapBtn.innerText = "Lap";

    }
    else{

        clearInterval(timer);
        running = false;

        startBtn.innerText = "Start";
        startBtn.classList.remove("stopStyle");

        lapBtn.innerText = "Reset";
    }
}

lapBtn.onclick = function(){

    if(running){

        const li = document.createElement("li");

        li.innerHTML = `
        <span>Lap ${lapNumber}</span>
        <span>${time.innerText}</span>
        `;

        laps.prepend(li);

        lapNumber++;

    }
    else{

        min = 0;
        sec = 0;
        ms = 0;

        time.innerText = "00:00:00";

        laps.innerHTML = "";

        lapNumber = 1;
    }
}