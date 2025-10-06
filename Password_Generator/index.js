const passwordDisplay = document.querySelector(".password");
const copyBtn = document.querySelector(".copy-btn");
const sliderLength = document.querySelector(".slider-length");
const lengthValue = document.querySelector(".length-value");

const upperCaseCheckBox = document.querySelector(".uppercase");
const lowerCaseCheckBox = document.querySelector(".lowercase");
const numbersCheckBox = document.querySelector(".numbers");
const symbolsCheckBox = document.querySelector(".symbols");

const generatePasswordBtn = document.querySelector(".generate-btn");
const toast = document.querySelector(".toast");

sliderLength.addEventListener("input", function () {
   lengthValue.textContent = this.value;
   generatePassword();
});

const generatePassword = () => {
   const length = parseInt(sliderLength.value);
   const includeUppercase = upperCaseCheckBox.checked;
   const includeLowerCase = lowerCaseCheckBox.checked;
   const includeNumbers = numbersCheckBox.checked;
   const includeSymbols = symbolsCheckBox.checked;

   const uppercaseChars = "ABCDEFGHIJKLMNOPARSTUVWXYZ";
   const lowerChars = uppercaseChars.toLocaleLowerCase();
   const numberChars = "0123456789";
   const symbolChars = "!@#$%^&*()_+=-[]{}'|:?></'";

   let allowedChars = "";
   let generatePwd = "";

   if (includeUppercase) allowedChars += uppercaseChars;
   if (includeLowerCase) allowedChars += lowerChars;
   if (includeNumbers) allowedChars += numberChars;
   if (includeSymbols) allowedChars += symbolChars;

   console.log(allowedChars);
   console.log(allowedChars.length);

   if (allowedChars.length === 0) {
      passwordDisplay.value = "Please slect at least on option";
      return;
   }

   for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * allowedChars.length);
      console.log(randomIndex);
      generatePwd += allowedChars[randomIndex];
   }

   passwordDisplay.value = generatePwd;
};

generatePassword();
generatePasswordBtn.addEventListener("click", () => {
   generatePassword();
});

copyBtn.addEventListener("click", () => {
   const password = passwordDisplay.value;

   if (!password) {
      return;
   }
   navigator.clipboard.writeText(password).then(() => {
      toast.classList.add("show");
      setTimeout(() => {
         toast.classList.remove("show");
      }, 3000);
   });
});
