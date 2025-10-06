const timeEle = document.querySelector(".time");
const dateEle = document.querySelector(".date");
const themeToggleBtn = document.querySelector(".theme");
const clockContainer = document.querySelector(".container");

console.log(themeToggleBtn);

// function to update time
function updateClock() {
   const now = new Date();

   const time = now.toLocaleString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
   });
   const date = now.toLocaleString("en-US", {
      day: "2-digit",
      year: "numeric",
      month: "short",
      weekday: "long",
   });

   timeEle.innerText = time;
   dateEle.innerText = date;
}

// function to toogle theme
function toogleTheme() {
   document.body.classList.toggle("light-theme");
   clockContainer.classList.toggle("light-theme");
}

themeToggleBtn.addEventListener("click", () => {
   toogleTheme();
});

setInterval(updateClock);

updateClock();
