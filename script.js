
let button = document.querySelector("#myButton");
let heading = document.querySelector("h1");

button.addEventListener("click", function() {
  heading.textContent = "You clicked the button!";
  heading.style.color = "orange";
});