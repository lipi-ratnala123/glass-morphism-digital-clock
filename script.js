const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const ampmElement = document.getElementById("ampm");
const dateElement = document.getElementById("date");

const format12Button = document.getElementById("format12");
const format24Button = document.getElementById("format24");
let is24Hour = false;
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = hours >= 12 ? "PM" : "AM";
    if (!is24Hour) {
        hours = hours % 12 || 12;
        ampmElement.textContent = ampm;
    } 
    else {
        ampmElement.textContent = "";
    }
    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    hoursElement.textContent = hours;
    minutesElement.textContent = minutes;
    secondsElement.textContent = seconds;
    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };
    dateElement.textContent =
        now.toLocaleDateString("en-US", options);
        format12Button.classList.toggle("active", !is24Hour);
        format24Button.classList.toggle("active", is24Hour);
      }
format12Button.addEventListener("click", function() {
    is24Hour = false;
    updateClock();
});
format24Button.addEventListener("click", function() {
    is24Hour = true;
    updateClock();
});
setInterval(updateClock, 1000);
updateClock();
const hourHand = document.getElementById("hour-hand");
const minuteHand = document.getElementById("minute-hand");
const secondHand = document.getElementById("second-hand");
function updateAnalogClock() {
    const now = new Date();
    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const hourRotation = (hours * 30) + (minutes * 0.5);
    const minuteRotation = (minutes * 6) + (seconds * 0.1);
    const secondRotation = seconds * 6;
    hourHand.style.transform =
        `translateX(-50%) rotate(${hourRotation}deg)`;
    minuteHand.style.transform =
        `translateX(-50%) rotate(${minuteRotation}deg)`;
    secondHand.style.transform =
        `translateX(-50%) rotate(${secondRotation}deg)`;
}
setInterval(updateAnalogClock, 1000);
updateAnalogClock();
