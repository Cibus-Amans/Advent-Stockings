const redStocking = document.getElementById("red");
const greenStocking = document.getElementById("green");
const blueStocking = document.getElementById("blue");
const msg = document.getElementById("msg");
const message = document.getElementById("message");
const close = document.querySelector("button");

redStocking.addEventListener('click', function() {
    msg.textContent = "I want to thank the creators of the advent event and it's other contributors for the fun project made along the way \n -Happy Holidays";
    message.hidden = false;
});
greenStocking.addEventListener('click', function() {
    message.hidden = false;
    audio.play();
});
blueStocking.addEventListener('click', function() {
    message.hidden = false;
    document.querySelector("img").hidden = false;
});
close.addEventListener('click', function() {
    message.hidden = true;
    document.querySelector("img").hidden = true;
    msg.textContent = "";
});
