let number = Math.floor(Math.random() * 99); // random number
let msg = document.querySelector("#msg");
let input = document.querySelector("form input");
let count = 0;
console.log(number);

document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();

  if (count < 5) {
    let userValue = Number(input.value); // convert to number

    if (userValue === number) {
      msg.innerText = "You won 🎉 Starting new round...";
      reset(); // reset game
    } else {
      count++;
      if (count < 5) {
        msg.innerText = "Wrong Guess, Try again";
      } else {
        msg.innerText = "Game Over!!!";
        input.disabled = true; // stop further input
      }
    }
  }

  input.value = ""; // clear input each time
});

function reset() {
  number = Math.floor(Math.random() * 99); // new number
  count = 0; // reset tries
  input.disabled = false; // enable input again
  input.value = ""; // clear input
}
