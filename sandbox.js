const message = document.getElementById("message");
const button = document.getElementById("btn");

let count = 0;

button.addEventListener("click", () => {
  count++;
  message.textContent = "You clicked " + count + " times";
  console.log("Clicked!", count);
});