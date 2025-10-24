let timerElement = document.getElementById("timer");

let startButton = document.getElementById("start");
let stopButton = document.getElementById("stop")
let resetButton = document.getElementById("reset");


let second = 0
let minute = 0
let hours = 0
let intervalId;

function updateTimer(){
    second++;

    if(second == 59) {
        minute++;
        second = 0
    }
    if(minute == 59) {
        hours++;
        minute = 0
    }

    if(hours == 24) {
        hours = 0
    }
    timerElement.innerHTML = `${formatTime(hours)}:${formatTime(minute)}:${formatTime(second)}`
}

function startTimer () {
    intervalId = setInterval (updateTimer, 1000)
    startButton.disabled = true
}
function stopTimer () {
    clearInterval(intervalId)
    startButton.disabled = false
}
function resetTimer () {
    clearInterval(intervalId)
    second = 0
    minute = 0 
    hours = 0
    startButton.disabled = false

    timerElement.innerHTML = `${formatTime(hours)}:${formatTime(minute)}:${formatTime(second)}`
}
resetButton.addEventListener('click', resetTimer)
startButton.addEventListener('click', startTimer)
stopButton.addEventListener('click', stopTimer)

function formatTime(time) {
    return time < 10 ? "0" + time : time
}