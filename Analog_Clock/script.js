const hourEl = document.querySelector(".hour");
const minuteEl = document.querySelector(".minute");
const second = document.querySelector(".second");

// updating the clock
function updateClock() {
   // get the current time
   const now = new Date();

   //    calcul the degree of rotate for the hour minute and second
   const hourDeg = (now.getHours() / 12) * 360;
   const minuteDeg = (now.getMinutes() / 60) * 360;
   const secondDeg = (now.getSeconds() / 60) * 360;

   hourEl.style.transform = `rotate(${hourDeg}deg)`;
   minuteEl.style.transform = `rotate(${minuteDeg}deg)`;
   second.style.transform = `rotate(${secondDeg}deg)`;
}

setInterval(updateClock);
