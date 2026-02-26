let btn = document.querySelector("button");
let range = document.querySelector("#length");
let span = document.querySelector(".password-length span");
let passwordFrames = document.querySelectorAll(".password-frame");
let checkeds = document.querySelectorAll(".checked");
let input = document.querySelector(".password-input input");
let progress = document.querySelector(".progress")
let progressBar = document.querySelector(".progress span");
let statusText = document.querySelector(".status");

localStorage.setItem(
  "data",
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890"
);

range.addEventListener("input", function () {
  span.textContent = range.value;
});

checkeds.forEach(function (check) {
  check.addEventListener("click", function () {
    mainArr = [];

    check.classList.toggle("checked");

    document.querySelectorAll(".checked").forEach(function (item) {
      mainArr.push(item.getAttribute("data-id"));
    });

    localStorage.setItem("data", mainArr.join(""));
  });
});

btn.addEventListener("click", function () {
  let arr = [];
  let newArr = localStorage.getItem("data").split("");

  for (let i = 0; i < span.textContent; i++) {
    arr.push(newArr[Math.floor(Math.random() * newArr.length)]);
  }

  input.value = arr.join("");

  if (newArr.length == 0) {
    alert("Please select at least one char type.");
  }

  let checkedElements = document.querySelectorAll(".checked");
  let allElements = document.querySelectorAll(".container input")

  progressBar.style.width = `${((checkedElements.length + 1) / allElements.length) * 100}%`

  if (checkedElements.length == 1) {
    progress.className = "progress weak";
    statusText.textContent = "Weak"
  } else if (checkedElements.length == 2) {
    progress.className = "progress medium";
    statusText.textContent = "Medium";
  } else if (checkedElements.length > 2) {
    progress.className = "progress strong";
    statusText.textContent = "Strong";
  }
});

document.querySelector(".icon").addEventListener("click", function () {
  navigator.clipboard.writeText(input.value);
})

