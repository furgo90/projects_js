const questionTitle = document.querySelectorAll(".question-title");

const toogleQuestion = function () {
   this.classList.toggle("active");
};

questionTitle.forEach((title) => {
   title.addEventListener("click", toogleQuestion);
});
