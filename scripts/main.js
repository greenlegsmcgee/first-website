const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/wss2.webp") {
    myImage.setAttribute("src", "images/altamp.webp");
  } else {
    myImage.setAttribute("src", "images/wss2.webp");
  }
});
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");
function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Bass is cool, 
    ${myName}`;
  }
}
if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Bass is cool, ${storedName}`;
}
myButton.addEventListener("click", () => {
  setUserName();
});
