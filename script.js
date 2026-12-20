let display = document.getElementById("stopwatch-display");
let start = document.getElementById("start-btn");
let pause = document.getElementById("pause-btn");
let reset = document.getElementById("reset-btn");
let lap = document.getElementById("lap-btn");
let [hour,min,sec,ms] = [0,0,0,0];
let timer = null;
let clear = document.getElementById("clear-laps");
let list = document.getElementById("laps");
let lapcount = 0;
function stopwatch() {
    ms += 10;

    if (ms == 1000) {
        ms = 0;
        sec++;
    }
    if (sec == 60) {
        sec = 0;
        min++;
    }
        if (min == 60) {
            min = 0;
            hour++;
        
    }

    let h = hour < 10 ? "0" + hour : hour;
    let m = min < 10 ? "0" + min : min;
    let s = sec < 10 ? "0" + sec : sec;
    let milli = ms.toString().padStart(3, "0");

    display.innerHTML = h + ":" + m + ":" + s + ":" + milli;
}
start.addEventListener("click", function (){
    if(timer === null){
        timer = setInterval(stopwatch, 10);

    }
});
pause.addEventListener("click", function () {
    clearInterval(timer);
    timer = null;
});
reset.addEventListener("click", function () {
    clearInterval(timer);
    timer = null;

    [hour, min, sec, ms] = [0, 0, 0, 0];

    display.innerHTML = "00:00:00.000";
});
lap.addEventListener("click", function () {
    // Sirf tabhi lap record ho jab timer chal raha ho
    if (timer !== null) {
        lapcount++;
        let li = document.createElement("li");
        li.innerText = "Lap " + lapcount + " : " + display.innerHTML;
        list.appendChild(li);
    }
});

clear.addEventListener("click", function () {
    list.innerHTML = "";
    lapcount = 0;
});
// ===== TIMER SECTION =====
let hoursInput = document.getElementById("hours-input");
let minutesInput = document.getElementById("minutes-input");
let secondsInput = document.getElementById("seconds-input");
let timerDisplay = document.getElementById("timer-display");
let startTimer = document.getElementById("start-btn1");
let pauseTimer = document.getElementById("pause-btn1");
let resetTimer = document.getElementById("reset-btn1");

let tHour = 0;
let tMin = 0;
let tSec = 0;
let countdown = null;

function updateTimerDisplay() {
    let h = tHour < 10 ? "0" + tHour : tHour;
    let m = tMin < 10 ? "0" + tMin : tMin;
    let s = tSec < 10 ? "0" + tSec : tSec;
    timerDisplay.innerHTML = h + ":" + m + ":" + s;
}
function runTimer() {
    if (tHour === 0 && tMin === 0 && tSec === 0) {
        clearInterval(countdown);
        countdown = null;
        alert("Time's up!");
        return;
    }

    if (tSec > 0) {
        tSec--;
    } else {
        if (tMin > 0) {
            tMin--;
            tSec = 59;
        } else if (tHour > 0) {
            tHour--;
            tMin = 59;
            tSec = 59;
        }
    }

    updateTimerDisplay();
}

startTimer.addEventListener("click", function () {
    if (countdown !== null) return;

    // Agar timer 00:00:00 par hai toh input box se values lo
    if (tHour === 0 && tMin === 0 && tSec === 0) {
        tHour = parseInt(hoursInput.value) || 0;
        tMin = parseInt(minutesInput.value) || 0;
        tSec = parseInt(secondsInput.value) || 0;

        if (tHour === 0 && tMin === 0 && tSec === 0) {
            alert("First Enter the time!");
            return;
        }

        updateTimerDisplay();
    }

    countdown = setInterval(runTimer, 1000);
});

pauseTimer.addEventListener("click", function () {
    clearInterval(countdown);
    countdown = null;
});

resetTimer.addEventListener("click", function () {
    clearInterval(countdown);
    countdown = null;
    tHour = 0;
    tMin = 0;
    tSec = 0;
    hoursInput.value = "";
    minutesInput.value = "";
    secondsInput.value = "";
    timerDisplay.innerHTML = "00:00:00";
});
// ===== TAB SWITCHING =====
let stopwatchTab = document.querySelector("nav .stopwatch");
let timerTab = document.querySelector("nav .timer");
let stopwatchMain = document.querySelectorAll("section")[0].querySelector("main");
let timerSection = document.querySelectorAll("section")[1];

function showStopwatch() {
    stopwatchMain.style.display = "flex";
    timerSection.style.display = "none";
    stopwatchTab.classList.add("active");
    timerTab.classList.remove("active");
}

function showTimer() {
    stopwatchMain.style.display = "none";
    timerSection.style.display = "flex";
    timerTab.classList.add("active");
    stopwatchTab.classList.remove("active");
}

stopwatchTab.addEventListener("click", showStopwatch);
timerTab.addEventListener("click", showTimer);

// Page load par Stopwatch default khulega
showStopwatch();
