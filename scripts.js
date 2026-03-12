// Задача 1
const regExp = /^[0-9]+$/;
const containsOnlyDigits = (str) => {
  return regExp.test(str);
};
console.log(containsOnlyDigits("12345")); // Выведет true
console.log(containsOnlyDigits("12a45")); // Выведет false

// Задача 2
const countEverySecond = () => {
  setInterval(() => {
    console.log("прошла секунда");
  }, 1000);
};
countEverySecond();
// Задача 3
const count = () => {
  let i = 1;
  const interval = setInterval(() => {
    console.log(i);
    if (i === 10) {
      clearInterval(interval);
    }
    i++;
  }, 1000);
};
count();
// Задача 4
const containerEl = document.querySelector(".container");

containerEl.addEventListener("click", () => {
  containerEl.classList.toggle("changed");
});
// Задача 5
const getData = () => {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "./example.json");
  xhr.onload = () => {
    if (xhr.status === 200) {
      const response = JSON.parse(xhr.response);
      console.log("данные", response);
    }
  };
  xhr.send();
};
getData();
